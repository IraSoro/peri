import { Temporal } from "temporal-polyfill";
import type { PredictedDays } from "@/lib/sdk/predictions/types";

/**
 * The predictions as the calendar shows them while the expected period is
 * late. Every predicted period day from `expected` on moves forward by the
 * delay, so the first predicted period starts today. The predicted ovulation
 * is dropped, it is not known until the period starts. Without a delay the
 * predictions stay as they are
 */
export const adjustForDelay = (
  predictions: PredictedDays,
  expected: Temporal.PlainDate | undefined,
  today: Temporal.PlainDate,
): PredictedDays => {
  const delay = expected?.until(today, { largestUnit: "days" }).days ?? 0;
  if (!expected || delay <= 0) {
    return predictions;
  }
  return {
    menstruation: predictions.menstruation.map((day) => {
      return Temporal.PlainDate.compare(day, expected) >= 0
        ? day.add({ days: delay })
        : day;
    }),
    ovulation: [],
  };
};
