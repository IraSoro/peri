import { initHostData } from "./migrate";

export const bootstrap = async (): Promise<void> => {
  const start = performance.now();

  console.info(
    `[bootstrap] ${import.meta.env.VITE_APP_NAME} v${import.meta.env.VITE_APP_VERSION} starting (${import.meta.env.MODE})`,
  );

  const { service: store } = await import("@/services/store/service");
  store.addEventListener("migrate", (event) => {
    event.data = initHostData(event.data);
  });
  // NOTE: The store has loaded already, this runs the migrations on its
  // config again
  const replaced = await store.replace(store.get());
  if (!replaced.ok) {
    console.error(`[bootstrap] host data failed: ${replaced.error.message}`);
  }

  await import("@/services/apps/service");
  await import("@/services/algorithms/service");
  await import("@/services/cycles/service");
  await import("@/services/core/service");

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

  console.info(
    `[bootstrap] ready in ${(performance.now() - start).toFixed(1)}ms`,
  );
};
