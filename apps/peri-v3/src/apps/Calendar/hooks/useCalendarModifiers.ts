import { useMemo } from "react";
import { Temporal } from "temporal-polyfill";

import type { Period } from "@/sdk/cycles/types";
import { toLocalDate } from "@/utils/dates";

import { useCalendarPredictions } from "./useCalendarPredictions";

export const useCalendarModifiers = (periods: Period[], editing: boolean) => {
  const predictions = useCalendarPredictions();

  return useMemo(() => {
    const logged = new Set(
      periods.flatMap((period) => {
        return Array.from({ length: period.length }, (_, index) => {
          return period.start.add({ days: index }).toString();
        });
      }),
    );
    const today = Temporal.Now.plainDateISO();
    // NOTE: A predicted period day that has passed without being logged is not
    // shown, it only keeps the old cycles on the screen after a wrong mark
    const upcoming = (day: Temporal.PlainDate) => {
      return Temporal.PlainDate.compare(day, today) >= 0;
    };

    const menstrual = new Set([
      ...logged,
      // NOTE: Predictions are hidden in edit mode, a predicted period would
      // stay on the days the user just removed from a logged one
      ...(editing ? [] : predictions.menstruation)
        .filter(upcoming)
        .map((day) => {
          return day.toString();
        }),
    ]);

    // NOTE: Ovulation of the current cycle stays after it has passed, it is
    // never logged. The stored predictions reach no further back than that
    const ovulation = new Set(
      (editing ? [] : predictions.ovulation).map((day) => {
        return day.toString();
      }),
    );

    return {
      predicted: (date: Date) => {
        // NOTE: In edit mode every period is hollow, like a predicted one,
        // because the draft is not saved yet
        if (editing) {
          return true;
        }
        // NOTE: Only a predicted day is hollow, a logged one is filled even
        // when it is still to come, the user has marked it
        return !logged.has(toLocalDate(date).toString());
      },
      menstrual: (date: Date) => {
        return menstrual.has(toLocalDate(date).toString());
      },
      ovulation: (date: Date) => {
        return ovulation.has(toLocalDate(date).toString());
      },
    };
  }, [periods, predictions, editing]);
};
