import type { ConfigV2 } from "@repo/config-schema/config-v2.schema";

import { manifest as medianMenstruationManifest } from "@/algorithms/median-menstruation/manifest";
import { manifest as medianOvulationManifest } from "@/algorithms/median-ovulation/manifest";
import { manifest as calendarAppManifest } from "@/apps/Calendar/manifest";
import { manifest as cycleInfoAppManifest } from "@/apps/CycleInfo/manifest";
import { manifest as periodStatusAppManifest } from "@/apps/PeriodStatus/manifest";
import { manifest as phaseInfoAppManifest } from "@/apps/PhaseInfo/manifest";
import type { HostData, PageConfig } from "@/host/types";
import { toLanguageCode } from "@/translations/i18n";

const ALGORITHMS = [medianMenstruationManifest, medianOvulationManifest];

const APPS = [
  periodStatusAppManifest,
  calendarAppManifest,
  phaseInfoAppManifest,
  cycleInfoAppManifest,
];

const PAGES: PageConfig[] = [
  { apps: [periodStatusAppManifest.id, calendarAppManifest.id] },
  { apps: [phaseInfoAppManifest.id, cycleInfoAppManifest.id] },
];

/**
 * Sets the name and version of the app, and fills what it ships with where a
 * config does not have it yet: the built-in algorithms and apps, the pages. A
 * config that already has cycles does not go through the first run again
 */
export const initHostData = (data: unknown): unknown => {
  const config = data as Partial<ConfigV2> | null;
  // Not a config, the validation of the store rejects it
  if (config?.version !== 2 || !config.host) {
    return data;
  }

  const hostData: HostData = config.host.data;

  const settings = hostData.settings;
  // A file can hold any language, the app keeps only the ones it has
  if (settings?.language !== undefined) {
    settings.language = toLanguageCode(String(settings.language));
  }

  return {
    ...config,
    host: {
      ...config.host,
      // Always the running app, also after an upgrade or an import
      id: import.meta.env.VITE_APP_NAME,
      version: import.meta.env.VITE_APP_VERSION,
      data: {
        ...hostData,
        pages: hostData.pages ?? PAGES,
        initialized: hostData.initialized ?? (config.cycles?.length ?? 0) > 0,
      },
    },
    core: {
      ...config.core,
      active_algorithms:
        config.core?.active_algorithms ??
        Object.fromEntries(
          ALGORITHMS.map((manifest) => {
            return [manifest.type, manifest.id];
          }),
        ),
    },
    algorithms: config.algorithms?.length
      ? config.algorithms
      : ALGORITHMS.map((manifest) => {
          return {
            manifest: { ...manifest, source: "internal", permissions: [] },
          };
        }),
    apps: config.apps?.length
      ? config.apps
      : APPS.map((manifest) => {
          return {
            manifest: { ...manifest, source: "internal", permissions: [] },
            data: {},
          };
        }),
  };
};
