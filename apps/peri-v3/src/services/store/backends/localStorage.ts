import type { StoreBackend } from "../types";

const KEY = "peri.config";

export class LocalStorage implements StoreBackend {
  read({ raw = false } = {}): Promise<unknown> {
    const text = localStorage.getItem(KEY);
    if (raw || text === null) {
      return Promise.resolve(text);
    }
    return Promise.resolve(JSON.parse(text));
  }

  write(data: unknown): Promise<void> {
    localStorage.setItem(KEY, JSON.stringify(data));
    return Promise.resolve();
  }
}
