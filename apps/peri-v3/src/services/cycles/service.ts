import { service as store } from "@/services/store/service";

import { Service } from "./impl";

const start = performance.now();
console.info("[cycles] starting");

export const service = new Service(store);

console.info(`[cycles] ready in ${(performance.now() - start).toFixed(1)}ms`);
