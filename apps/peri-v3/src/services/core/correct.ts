import { Temporal } from "temporal-polyfill";
import type { PredictionCorrector } from "./types";

const dayOf = (date: string): Temporal.PlainDate => {
  return Temporal.Instant.from(date).toZonedDateTimeISO("UTC").toPlainDate();
};

/**
 * The algorithm predicts the last logged period too, with a typical length
 * of 5 days, for example. If the user logged 3 days, the 2 predicted days
 * after them are wrong and are removed
 */
export const trimToLoggedPeriod: PredictionCorrector = (
  predictions,
  cycles,
) => {
  const { menstruation } = predictions;
  const last = cycles.at(-1);
  if (!menstruation || !last) {
    return predictions;
  }
  const predicted = new Set(
    menstruation.days.map((item) => {
      return dayOf(item.date).toString();
    }),
  );
  // The predicted days that follow the logged ones without a gap
  const extra = new Set<string>();
  let day = dayOf(last.start_date).add({ days: last.period_length });
  while (predicted.has(day.toString())) {
    extra.add(day.toString());
    day = day.add({ days: 1 });
  }
  const days = menstruation.days.filter((item) => {
    return !extra.has(dayOf(item.date).toString());
  });
  return { ...predictions, menstruation: { ...menstruation, days } };
};

/**
 * Ovulation is not predicted on a day of a predicted period, the period wins
 */
export const removeOvulationOnPeriodDays: PredictionCorrector = (
  predictions,
) => {
  const { menstruation, ovulation } = predictions;
  if (!ovulation) {
    return predictions;
  }
  const period = new Set(
    (menstruation?.days ?? []).map((item) => {
      return dayOf(item.date).toString();
    }),
  );
  const days = ovulation.days.filter((item) => {
    return !period.has(dayOf(item.date).toString());
  });
  return { ...predictions, ovulation: { ...ovulation, days } };
};
