import { service as store } from "@/services/store/service";

import { Service } from "./impl";

const start = performance.now();
console.info("[algorithms] starting");

export const service = new Service(store);

console.info(
  `[algorithms] ready in ${(performance.now() - start).toFixed(1)}ms`,
);
