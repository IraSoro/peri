import { Temporal } from "temporal-polyfill";
import { describe, expect, it } from "vitest";

import { cycleStats } from "./cycles";

const cycle = (periodLength: number, length: number | null) => {
  const start = Temporal.PlainDate.from("2025-01-01");
  return { start, end: null, periodLength, length };
};

describe("cycleStats", () => {
  it("has no cycle length while only the current cycle exists", () => {
    expect(cycleStats([cycle(5, null)])).toEqual({
      cycleLength: undefined,
      periodLength: 5,
    });
  });

  it("averages finished cycles and reports the largest deviation", () => {
    const stats = cycleStats([cycle(5, 26), cycle(7, 30), cycle(6, null)]);

    expect(stats.cycleLength).toEqual({ average: 28, deviation: 2 });
    expect(stats.periodLength).toBe(6);
  });
});
