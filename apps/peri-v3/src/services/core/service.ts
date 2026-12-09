import type {
  AlgorithmManifest,
  AppManifest,
  ConfigV2,
} from "@repo/config-schema/config-v2.schema";

import type { Service as AlgorithmsService } from "@/services/algorithms/service";
import { service as algorithms } from "@/services/algorithms/service";
import type { AlgorithmEntry } from "@/services/algorithms/types";
import type { Service as AppsService } from "@/services/apps/service";
import { service as apps } from "@/services/apps/service";
import type { AppEntry } from "@/services/apps/types";
import type { Service as StoreService } from "@/services/store/service";
import { service as store } from "@/services/store/service";
import type { CoreData, PredictionType } from "@/services/store/types";

import { removeOvulationOnPeriodDays, trimToLoggedPeriod } from "./correct";
import type { CoreOperationResult, PredictionCorrector } from "./types";

/**
 * Ties the other services together: registers algorithms and apps, keeps
 * the chosen algorithms and recalculates the predictions
 */
export class Service {
  #store: StoreService;
  #algorithms: AlgorithmsService;
  #apps: AppsService;
  #queue: Promise<unknown>;
  #cyclesSnapshot: string;
  #unsubscribe: (() => void) | undefined;
  #predictionCorrectors: PredictionCorrector[];

  constructor(
    store: StoreService,
    algorithms: AlgorithmsService,
    apps: AppsService,
  ) {
    this.#store = store;
    this.#algorithms = algorithms;
    this.#apps = apps;
    this.#queue = Promise.resolve();
    this.#cyclesSnapshot = "";
    this.#unsubscribe = undefined;
    this.#predictionCorrectors = [
      trimToLoggedPeriod,
      removeOvulationOnPeriodDays,
    ];
  }

  /**
   * Calculates the predictions, then again on every change of the cycles.
   * Does nothing when already started
   */
  async start(): Promise<CoreOperationResult> {
    if (this.#unsubscribe) {
      return { ok: true };
    }
    this.#cyclesSnapshot = JSON.stringify(this.#store.get().cycles);
    this.#unsubscribe = this.#store.subscribe(() => {
      const next = JSON.stringify(this.#store.get().cycles);
      if (next === this.#cyclesSnapshot) {
        return;
      }
      this.#cyclesSnapshot = next;
      this.#recompute().catch((err: unknown) => {
        console.error(`[core] recompute failed: ${(err as Error).message}`);
      });
    });
    return this.#recompute();
  }

  /** Stops watching the cycles */
  stop() {
    this.#unsubscribe?.();
    this.#unsubscribe = undefined;
  }

  /**
   * Attaches the code of an algorithm and stores its manifest. The
   * predictions are recalculated when the algorithm is an active one
   */
  async registerAlgorithm(
    manifest: AlgorithmManifest,
    entry: AlgorithmEntry,
    options: { replace?: boolean } = {},
  ): Promise<CoreOperationResult> {
    const res = await this.#algorithms.register(manifest, entry, options);
    if (!res.ok) {
      return {
        ok: false,
        error: { code: "registration_failed", message: res.error.message },
      };
    }
    // A changed prediction type leaves the algorithm chosen for its old type.
    // Only the stale entry is dropped, the algorithm isn't made active for
    // the new type
    const stale = await this.#store.update((config) => {
      const data: CoreData = config.core.data;
      const active = Object.fromEntries(
        Object.entries(data.active_algorithms ?? {}).filter(
          ([type, activeId]) => {
            return activeId !== manifest.id || type === manifest.type;
          },
        ),
      );
      return {
        ...config,
        core: { ...config.core, data: { ...data, active_algorithms: active } },
      };
    });
    if (!stale.ok) {
      return {
        ok: false,
        error: { code: "invalid_data", message: stale.error.message },
      };
    }
    const data: CoreData = this.#store.get().core.data;
    const active = Object.values(data.active_algorithms ?? {}).includes(
      manifest.id,
    );
    return active ? this.#recompute() : { ok: true };
  }

  /** Removes an algorithm with its predictions, it is no longer active */
  async unregisterAlgorithm(id: string): Promise<CoreOperationResult> {
    const res = await this.#algorithms.unregister(id);
    if (!res.ok) {
      return {
        ok: false,
        error: { code: "registration_failed", message: res.error.message },
      };
    }
    const dropped = await this.#store.update((config) => {
      const data: CoreData = config.core.data;
      const active = Object.fromEntries(
        Object.entries(data.active_algorithms ?? {}).filter(([, activeId]) => {
          return activeId !== id;
        }),
      );
      return {
        ...config,
        core: { ...config.core, data: { ...data, active_algorithms: active } },
      };
    });
    if (!dropped.ok) {
      return {
        ok: false,
        error: { code: "invalid_data", message: dropped.error.message },
      };
    }
    return { ok: true };
  }

  /** Attaches the component of an app and stores its manifest */
  async registerApp(
    manifest: AppManifest,
    entry: AppEntry,
    options: { replace?: boolean } = {},
  ): Promise<CoreOperationResult> {
    const res = await this.#apps.register(manifest, entry, options);
    if (!res.ok) {
      return {
        ok: false,
        error: { code: "registration_failed", message: res.error.message },
      };
    }
    return { ok: true };
  }

  /** Removes an app with its data */
  async unregisterApp(id: string): Promise<CoreOperationResult> {
    const res = await this.#apps.unregister(id);
    if (!res.ok) {
      return {
        ok: false,
        error: { code: "registration_failed", message: res.error.message },
      };
    }
    return { ok: true };
  }

  /** The id of the algorithm chosen for a prediction type */
  getActiveAlgorithm(type: PredictionType): string | undefined {
    const data: CoreData = this.#store.get().core.data;
    return data.active_algorithms?.[type];
  }

  /** Chooses the algorithm for a prediction type and recalculates */
  async setActiveAlgorithm(
    type: PredictionType,
    algorithmId: string,
  ): Promise<CoreOperationResult> {
    const algorithm = this.#store.get().algorithms.find((a) => {
      return a.manifest.id === algorithmId;
    });
    if (!algorithm) {
      return {
        ok: false,
        error: {
          code: "unknown_algorithm",
          message: `algorithm "${algorithmId}" is not registered`,
        },
      };
    }
    if (algorithm.manifest.type !== type) {
      return {
        ok: false,
        error: {
          code: "type_mismatch",
          message: `algorithm "${algorithmId}" predicts "${algorithm.manifest.type}", not "${type}"`,
        },
      };
    }

    const res = await this.#store.update((config) => {
      const data: CoreData = config.core.data;
      return {
        ...config,
        core: {
          ...config.core,
          data: {
            ...data,
            active_algorithms: {
              ...data.active_algorithms,
              [type]: algorithmId,
            },
          },
        },
      };
    });
    if (!res.ok) {
      return {
        ok: false,
        error: { code: "invalid_data", message: res.error.message },
      };
    }

    return this.#recompute();
  }

  /** Marks the first run of the app as finished */
  async setInitialized(): Promise<CoreOperationResult> {
    const res = await this.#store.update((config) => {
      const data: CoreData = config.core.data;
      return {
        ...config,
        core: { ...config.core, data: { ...data, initialized: true } },
      };
    });
    if (!res.ok) {
      return {
        ok: false,
        error: { code: "invalid_data", message: res.error.message },
      };
    }

    return { ok: true };
  }

  /** Recalculates and saves the predictions. The result is the first failure */
  #recompute(): Promise<CoreOperationResult> {
    // Waits for its turn, runs never overlap
    const run = this.#queue.then(async (): Promise<CoreOperationResult> => {
      const snapshot = this.#store.get();
      const draft = await this.#runAlgorithms(snapshot);
      const predictions = this.#correctPredictions(
        snapshot.cycles,
        draft.predictions,
      );
      const saved = await this.#save(predictions);
      return draft.result.ok ? saved : draft.result;
    });
    this.#queue = run.catch(() => {
      return undefined;
    });
    return run;
  }

  /**
   * New predictions of the active algorithms, nothing is saved. A failed
   * algorithm keeps its old ones
   */
  async #runAlgorithms(snapshot: ConfigV2): Promise<{
    predictions: ConfigV2["predictions"];
    result: CoreOperationResult;
  }> {
    const data: CoreData = snapshot.core.data;
    let predictions = snapshot.predictions;
    let result: CoreOperationResult = { ok: true };
    for (const id of new Set(Object.values(data.active_algorithms ?? {}))) {
      // The default config stores the manifest before the code registers.
      // Registering recomputes predictions
      if (!this.#algorithms.isRegistered(id)) {
        continue;
      }
      const output = await this.#algorithms.run(id, snapshot.cycles);
      if (output.ok) {
        predictions = {
          ...predictions,
          [output.type]: { algorithm_id: id, days: output.days },
        };
      } else if (result.ok) {
        result = {
          ok: false,
          error: { code: "algorithm_failed", message: output.error.message },
        };
      }
    }
    return { predictions, result };
  }

  /** Makes the predictions agree with each other and with the logged cycles */
  #correctPredictions(
    cycles: ConfigV2["cycles"],
    predictions: ConfigV2["predictions"],
  ): ConfigV2["predictions"] {
    let corrected = predictions;
    for (const correct of this.#predictionCorrectors) {
      corrected = correct(corrected, cycles);
    }
    return corrected;
  }

  /** Stores the predictions */
  async #save(
    predictions: ConfigV2["predictions"],
  ): Promise<CoreOperationResult> {
    const res = await this.#store.update((config) => {
      return { ...config, predictions };
    });
    if (!res.ok) {
      return {
        ok: false,
        error: { code: "invalid_data", message: res.error.message },
      };
    }
    return { ok: true };
  }
}

const start = performance.now();
console.info("[core] starting");

export const service = new Service(store, algorithms, apps);
const started = await service.start();
if (!started.ok) {
  console.error(`[core] first recompute failed: ${started.error.message}`);
}

// Hot reload creates a new service on every edit, the old one must stop
// listening or each cycles change would run the algorithms twice
import.meta.hot?.dispose(() => {
  service.stop();
});

console.info(`[core] ready in ${(performance.now() - start).toFixed(1)}ms`);
