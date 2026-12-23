import type { ConfigV2 } from "@repo/config-schema/config-v2.schema";

/** A valid config with nothing in it, the app adds its data with a migration */
export function createEmptyConfig(): ConfigV2 {
  return {
    version: 2,
    revision: 0,
    host: {
      // NOTE: The schema needs both, the host app sets its own with a migration
      id: "unknown",
      version: "0.0.0",
      data: {},
    },
    core: {},
    cycles: [],
    predictions: {},
    algorithms: [],
    apps: [],
  };
}
