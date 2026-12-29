import { LocalStorage } from "./backends/localStorage";
import { Stub } from "./backends/stub";
import { Service } from "./impl";

const start = performance.now();
console.info("[store] starting");

export const service = new Service(
  import.meta.env.MODE === "test" ? new Stub() : new LocalStorage(),
);

console.info(`[store] ready in ${(performance.now() - start).toFixed(1)}ms`);
