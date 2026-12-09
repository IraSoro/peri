import { describe, expect, it } from "vitest";

import type { ConfigV2 } from "@repo/config-schema/config-v2.schema";

import type { CoreData } from "@/services/store/types";

import { createDefaultConfig } from "./defaults";
import { initDefaults, v1ToV2 } from "./migrate";

const v1 = (cycles: unknown[]) => ({
  version: 1,
  cycles,
  language: "en",
  theme: "dark",
  isNotificationEnabled: false,
  lastNotificationId: 0,
  maxNumberOfDisplayedCycles: 6,
});

// v1 stored dates as `Date.prototype.toString()` output
const v1Date = (iso: string) => new Date(iso).toString();

describe("v1ToV2", () => {
  it.each([[[]], ["str"], [1], [undefined], [null]])(
    "rejects non-object data %j",
    (data) => {
      expect(v1ToV2(data)).toMatchObject({
        ok: false,
        error: { code: "invalid_migration" },
      });
    },
  );

  it("rejects a v1 config that fails v1 validation", () => {
    expect(v1ToV2(v1([{ nope: true }]))).toMatchObject({
      ok: false,
      error: { code: "invalid_migration" },
    });
  });

  it("rejects an unparsable start date", () => {
    const res = v1ToV2(
      v1([
        {
          cycleLength: 0,
          periodLength: 5,
          startDate: "Foo Bar 99 2025 00:00:00 GMT+0100 (X)",
        },
      ]),
    );
    expect(res).toMatchObject({
      ok: false,
      error: { code: "invalid_migration" },
    });
  });

  it("maps the open cycle and a closed cycle, oldest first", () => {
    const res = v1ToV2(
      v1([
        {
          cycleLength: 0,
          periodLength: 5,
          startDate: v1Date("2025-06-28T00:00:00.000Z"),
        },
        {
          cycleLength: 31,
          periodLength: 4,
          startDate: v1Date("2025-05-28T00:00:00.000Z"),
        },
      ]),
    );

    expect(res.ok && (res.data as ConfigV2).cycles).toEqual([
      {
        start_date: "2025-05-28T00:00:00.000Z",
        end_date: "2025-06-27T00:00:00.000Z",
        period_length: 4,
        cycle_length: 31,
      },
      {
        start_date: "2025-06-28T00:00:00.000Z",
        end_date: null,
        period_length: 5,
        cycle_length: null,
      },
    ]);
  });

  it("uses the UTC calendar day of the parsed date", () => {
    const res = v1ToV2(
      v1([
        {
          cycleLength: 0,
          periodLength: 5,
          startDate:
            "Sat Jun 28 2025 00:00:00 GMT+0100 (Central European Standard Time)",
        },
      ]),
    );

    expect(res.ok && (res.data as ConfigV2).cycles[0]?.start_date).toBe(
      "2025-06-27T00:00:00.000Z",
    );
  });
});

describe("initDefaults", () => {
  it("keeps the apps and the algorithms that are already set", () => {
    const config = createDefaultConfig();
    config.apps = config.apps.slice(0, 1);
    config.algorithms = config.algorithms.slice(0, 1);
    config.core.data = { active_algorithms: {}, pages: [], initialized: false };

    const res = initDefaults(config);

    expect(res).toEqual({ ok: true, data: config });
  });

  it("gives the default pages to a config saved before pages existed", () => {
    const config = createDefaultConfig();
    config.core.data = { active_algorithms: {} };

    const res = initDefaults(config);

    const data = res.ok
      ? ((res.data as ConfigV2).core.data as CoreData)
      : undefined;
    expect(data?.pages).toEqual(
      (createDefaultConfig().core.data as CoreData).pages,
    );
  });

  it("treats a config that already has cycles as initialized", () => {
    const config = createDefaultConfig();
    config.core.data = { active_algorithms: {}, pages: [] };
    config.cycles = [
      {
        start_date: "2025-01-01T00:00:00.000Z",
        end_date: null,
        period_length: 5,
        cycle_length: null,
      },
    ];

    const res = initDefaults(config);

    const data = res.ok
      ? ((res.data as ConfigV2).core.data as CoreData)
      : undefined;
    expect(data?.initialized).toBe(true);
  });
});
