import { startTranslations } from "@/translations/i18n";

import { BootstrapError } from "./errors";
import { initHostData } from "./migrate";

export const bootstrap = async (): Promise<void> => {
  const start = performance.now();

  console.info(
    `[bootstrap] ${import.meta.env.VITE_APP_NAME} v${import.meta.env.VITE_APP_VERSION} starting (${import.meta.env.MODE})`,
  );

  const { service: store } = await import("@/services/store/service");
  // NOTE: We extend built-in store service migrations with our host-level migrations
  // to initialize and migrate host app data.
  store.addEventListener("migrate", (event) => {
    event.data = initHostData(event.data);
  });
  const loaded = await store.load();
  if (!loaded.ok) {
    throw new BootstrapError(
      `load failed: ${loaded.error.message}`,
      loaded.data ?? null,
    );
  }

  await import("@/services/apps/service");
  await import("@/services/algorithms/service");
  await import("@/services/cycles/service");
  const { service: core } = await import("@/services/core/service");
  const started = await core.start();
  if (!started.ok) {
    console.error(`[core] first recompute failed: ${started.error.message}`);
  }

  await import("@/algorithms/median-menstruation/algorithm");
  await import("@/algorithms/median-ovulation/algorithm");

  if (import.meta.env.DEV) {
    const dev = await import("@/host/dev/service");
    await dev.start();
  }

  await import("@/apps/Calendar/App");
  await import("@/apps/CycleInfo/App");
  await import("@/apps/PeriodStatus/App");
  await import("@/apps/PhaseInfo/App");

  await startTranslations();

  console.info(
    `[bootstrap] ready in ${(performance.now() - start).toFixed(1)}ms`,
  );
};
