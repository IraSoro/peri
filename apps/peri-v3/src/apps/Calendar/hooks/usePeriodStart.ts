import { Temporal } from "temporal-polyfill";
import type { Period } from "@/lib/sdk/cycles/types";
import { isMarked } from "../domain/periods";
import { useCalendarPredictions } from "./useCalendarPredictions";

// How many days before a predicted period it can already be marked as started
const EARLY_DAYS = 2;

/**
 * The length of the predicted period that can be logged as started today,
 * undefined when none is near. A period may start a little before it is
 * predicted, so one up to EARLY_DAYS ahead counts
 */
const periodLengthToLog = (
  menstruation: Temporal.PlainDate[],
  today: Temporal.PlainDate,
): number | undefined => {
  const predicted = new Set(
    menstruation.map((day) => {
      return day.toString();
    }),
  );
  const has = (day: Temporal.PlainDate) => {
    return predicted.has(day.toString());
  };
  let first: Temporal.PlainDate | undefined;
  for (let ahead = EARLY_DAYS; ahead >= 0; ahead--) {
    const day = today.add({ days: ahead });
    first = has(day) ? day : first;
  }
  if (!first) {
    return undefined;
  }
  while (has(first.subtract({ days: 1 }))) {
    first = first.subtract({ days: 1 });
  }
  let length = 0;
  while (has(first.add({ days: length }))) {
    length++;
  }
  return length;
};

/**
 * Whether today can be logged as the start of a period, and how many days
 * that period has in the prediction
 */
export const usePeriodStart = (periods: Period[], editing: boolean) => {
  const { menstruation } = useCalendarPredictions();
  const today = Temporal.Now.plainDateISO();
  const length = periodLengthToLog(menstruation, today);
  const canMarkToday =
    !editing && !isMarked(periods, today) && length !== undefined;

  return { canMarkToday, predictedLength: length ?? 0 };
};
