import type { ConfigV2 } from "@repo/config-schema/config-v2.schema";
import { validateConfigV2 } from "@repo/config-schema/validate-config-v2";

import { createEmptyConfig } from "./defaults";
import { initEmptyConfig, v1ToV2 } from "./migrate";
import type {
  MigrateOperation,
  MigrateOperationResult,
  StoreBackend,
  StoreListener,
  StoreOperationResult,
} from "./types";

/**
 * Emitted as `migrate` after the built-in migrations, for every config that
 * comes in. A listener changes the config by replacing `data`
 */
export class MigrateEvent extends Event {
  data: unknown;

  constructor(data: unknown) {
    super("migrate");
    this.data = data;
  }
}

/** The events of the store, a new one is a line here */
interface StoreEvents {
  migrate: MigrateEvent;
}

/** The single place the config is kept. Every saved config is valid */
export class Service extends EventTarget {
  #backend: StoreBackend;
  #config: ConfigV2;
  #queue: Promise<StoreOperationResult | undefined>;
  #listeners: Set<StoreListener>;
  #migrations: MigrateOperation[];

  constructor(
    backend: StoreBackend,
    migrations: MigrateOperation[] = [initEmptyConfig, v1ToV2],
  ) {
    super();
    this.#backend = backend;
    this.#config = createEmptyConfig();
    this.#queue = Promise.resolve(undefined);
    this.#listeners = new Set();
    this.#migrations = migrations;
  }

  // NOTE: The first signature suggests the events of the store, the second one
  // keeps the class a valid `EventTarget`
  override addEventListener<K extends keyof StoreEvents>(
    type: K,
    listener: (event: StoreEvents[K]) => void,
  ): void;
  override addEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject | null,
  ): void;
  override addEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject | null,
  ): void {
    super.addEventListener(type, listener);
  }

  /** A copy of the config, changing it does not change the store */
  get(): ConfigV2 {
    return structuredClone(this.#config);
  }

  /** Reads the config from the backend, migrates and validates it */
  async load(): Promise<StoreOperationResult> {
    let result: StoreOperationResult;
    try {
      const migrated = this.#migrate(await this.#backend.read());
      result = migrated.ok ? await this.#commit(migrated.data) : migrated;
    } catch (err) {
      result = {
        ok: false,
        error: { code: "invalid_data", message: (err as Error).message },
      };
    }
    if (result.ok) {
      return result;
    }

    const saved = await this.#backend.read({ raw: true });
    return { ...result, data: typeof saved === "string" ? saved : null };
  }

  /**
   * Replaces the config with data from outside, for example an imported file.
   * The data goes through the same migrations and validation as `load()`.
   */
  replace(data: unknown) {
    const run = this.#queue.then(() => {
      const migrated = this.#migrate(data);
      if (!migrated.ok) {
        return migrated;
      }

      return this.#commit({
        ...(migrated.data as object),
        revision: this.#config.revision + 1,
      });
    });
    this.#queue = run.catch(() => undefined);
    return run;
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

  /** Runs the migrations one after another, then emits `migrate` */
  #migrate(data: unknown): MigrateOperationResult {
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
    const event = new MigrateEvent(data);
    this.dispatchEvent(event);
    return { ok: true, data: event.data };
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
