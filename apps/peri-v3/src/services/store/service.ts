import { Stub } from "./backends/stub";
import { Service } from "./impl";

const start = performance.now();
console.info("[store] starting");

export const service = new Service(new Stub());
await service.load();

console.info(`[store] ready in ${(performance.now() - start).toFixed(1)}ms`);
