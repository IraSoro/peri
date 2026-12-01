import { mean } from "es-toolkit/math";
import type { Temporal } from "temporal-polyfill";
import type { Cycle } from "@/lib/sdk/cycles/types";

export type CycleStats = {
  /** Average cycle length in days and the largest deviation from it */
  cycleLength: { average: number; deviation: number } | undefined;
  /** Average period length in days */
  periodLength: number | undefined;
};

/**
 * Average lengths of the logged cycles. The current cycle has no length yet,
 * so only finished cycles count for the cycle length
 */
export const cycleStats = (cycles: Cycle[]): CycleStats => {
  const lengths = cycles.flatMap((cycle) => {
    return cycle.length === null ? [] : [cycle.length];
  });
  const periods = cycles.map((cycle) => {
    return cycle.periodLength;
  });
  const center = mean(lengths);
  return {
    cycleLength:
      lengths.length > 0
        ? {
            average: Math.round(center),
            deviation: Math.round(
              Math.max(
                ...lengths.map((length) => {
                  return Math.abs(length - center);
                }),
              ),
            ),
          }
        : undefined,
    periodLength: periods.length > 0 ? Math.round(mean(periods)) : undefined,
  };
};

/** Which day of the cycle today is, the day it starts on is day 1 */
export const dayOfCycle = (cycle: Cycle, today: Temporal.PlainDate): number => {
  return cycle.start.until(today, { largestUnit: "days" }).days + 1;
};
