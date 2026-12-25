import type { StoreBackend } from "../types";

const KEY = "peri.config";

export class LocalStorage implements StoreBackend {
  read(): Promise<unknown> {
    const text = localStorage.getItem(KEY);
    return Promise.resolve(text === null ? null : JSON.parse(text));
  }

  write(data: unknown): Promise<void> {
    localStorage.setItem(KEY, JSON.stringify(data));
    return Promise.resolve();
  }
}
