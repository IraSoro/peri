import { describe, expect, it } from "vitest";

import type { ConfigV2 } from "@repo/config-schema/config-v2.schema";

import { createEmptyConfig } from "@/services/store/defaults";

import { initHostData } from "./migrate";

const run = (config: ConfigV2): ConfigV2 => {
  return initHostData(config) as ConfigV2;
};

describe("initHostData", () => {
  it("keeps what a config already has", () => {
    const config = run(createEmptyConfig());
    config.apps = config.apps.slice(0, 1);
    config.algorithms = config.algorithms.slice(0, 1);
    config.core = { active_algorithms: {} };
    config.host.data = {
      pages: [],
      initialized: false,
    };

    expect(run(config)).toEqual(config);
  });

  it("treats a config that already has cycles as initialized", () => {
    const config = createEmptyConfig();
    config.cycles = [
      {
        start_date: "2025-01-01T00:00:00.000Z",
        end_date: null,
        period_length: 5,
        cycle_length: null,
      },
    ];

    expect(run(config).host.data).toMatchObject({ initialized: true });
  });
});
