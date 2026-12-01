import type { Temporal } from "temporal-polyfill";
import type { Cycle } from "@/lib/sdk/cycles/types";

export const periodStatus = (
  current: Cycle,
  next: Temporal.PlainDate | undefined,
  today: Temporal.PlainDate,
) => {
  return {
    /** The day the cycle starts on is day 1 */
    dayOfCycle: current.start.until(today, { largestUnit: "days" }).days + 1,
    /** Negative when the period is late, undefined without a prediction */
    daysUntilPeriod: next && today.until(next, { largestUnit: "days" }).days,
  };
};
