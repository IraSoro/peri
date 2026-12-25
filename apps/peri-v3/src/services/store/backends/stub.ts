import type { StoreBackend } from "../types";

export class Stub implements StoreBackend {
  #data: unknown;

  constructor() {
    this.#data = null;
  }

  read({ raw = false } = {}): Promise<unknown> {
    if (raw && this.#data !== null) {
      return Promise.resolve(JSON.stringify(this.#data));
    }
    return Promise.resolve(structuredClone(this.#data));
  }

  write(data: unknown): Promise<void> {
    this.#data = data;
    return Promise.resolve();
  }
}
