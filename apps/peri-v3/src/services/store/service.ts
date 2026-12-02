import type { ConfigV2 } from "@repo/config-schema/config-v2.schema";
import { validateConfigV2 } from "@repo/config-schema/validate-config-v2";

import { Stub } from "./backends/stub";
import { createEmptyConfig } from "./defaults";
import { initDefaults, initEmptyConfig, v1ToV2 } from "./migrate";
import type {
  MigrateOperation,
  StoreBackend,
  StoreListener,
  StoreOperationResult,
} from "./types";

/** The single place the config is kept. Every saved config is valid */
export class Service {
  #backend: StoreBackend;
  #config: ConfigV2;
  #queue: Promise<StoreOperationResult | undefined>;
  #listeners: Set<StoreListener>;
  #migrations: MigrateOperation[];

  constructor(
    backend: StoreBackend,
    migrations: MigrateOperation[] = [initEmptyConfig, v1ToV2, initDefaults],
  ) {
    this.#backend = backend;
    this.#config = createEmptyConfig();
    this.#queue = Promise.resolve(undefined);
    this.#listeners = new Set();
    this.#migrations = migrations;
  }

  /** A copy of the config, changing it does not change the store */
  get(): ConfigV2 {
    return structuredClone(this.#config);
  }

  /** Reads the config from the backend, migrates and validates it */
  async load(): Promise<StoreOperationResult> {
    let data = await this.#backend.read();
    for (const m of this.#migrations) {
      const res = m(data);
      if (!res.ok) {
        return {
          ok: false,
          error: {
            code: "invalid_migration",
            message: `${res.error.code}: ${res.error.message}`,
          },
        };
      }
      data = res.data;
    }

    const validated = validateConfigV2(data);
    if (!validated.ok) {
      return {
        ok: false,
        error: {
          code: "invalid_config",
          message: validated.errors
            .map((err) => `${err.path}: ${err.message}`)
            .join("; "),
        },
      };
    }

    await this.#backend.write(validated.config);
    this.#config = validated.config;

    for (const l of this.#listeners) {
      try {
        l();
      } catch (err) {
        console.error(`store listener failed: ${(err as Error).message}`);
      }
    }

    return { ok: true };
  }

  /** Calls the listener after every save, returns the function that stops it */
  subscribe(l: StoreListener) {
    this.#listeners.add(l);
    return () => {
      this.#listeners.delete(l);
    };
  }

  /**
   * Changes the config and saves it when it is still valid. Updates run one
   * after another
   */
  update(change: (config: ConfigV2) => ConfigV2) {
    const run = this.#queue.then(() =>
      this.#commit({
        ...change(structuredClone(this.#config)),
        revision: this.#config.revision + 1,
      }),
    );
    this.#queue = run.catch(() => undefined);
    return run;
  }

  /** Validates, saves and tells the listeners */
  async #commit(next: unknown): Promise<StoreOperationResult> {
    const validated = validateConfigV2(next);
    if (!validated.ok) {
      return {
        ok: false,
        error: {
          code: "invalid_config",
          message: validated.errors
            .map((err) => `${err.path}: ${err.message}`)
            .join("; "),
        },
      };
    }

    await this.#backend.write(validated.config);
    this.#config = validated.config;

    for (const l of this.#listeners) {
      try {
        l();
      } catch (err) {
        console.error(`store listener failed: ${(err as Error).message}`);
      }
    }

    return { ok: true };
  }
}

const start = performance.now();
console.info("[store] starting");

export const service = new Service(new Stub());
await service.load();

console.info(`[store] ready in ${(performance.now() - start).toFixed(1)}ms`);
