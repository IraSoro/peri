import { service as algorithms } from "@/services/algorithms/service";
import { service as apps } from "@/services/apps/service";
import { service as store } from "@/services/store/service";

import { Service } from "./impl";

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
