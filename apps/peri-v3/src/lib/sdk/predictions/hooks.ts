import { useEffect, useMemo, useState } from "react";
import { Temporal } from "temporal-polyfill";
import type {
  Cycle as StoredCycle,
  PredictionDay,
} from "@repo/config-schema/config-v2.schema";
import { useCycles } from "@/lib/sdk/cycles/hooks";
import type { Cycle } from "@/lib/sdk/cycles/types";
import { useStoreSelector } from "@/lib/sdk/shared/useStoreSelector";
import { toLocalDate } from "@/lib/utils/dates";
import { service as algorithms } from "@/services/algorithms/service";
import type { CoreData, PredictionType } from "@/services/core/types";
import { useAccess } from "../shared/useAccess";
import type { Phase, PredictedDays } from "./types";

/**
 * One phase for each day of a cycle that lasts `length` days. The logged
 * period is menstrual, then the days before the first ovulation day are
 * follicular and the days after it luteal. Ovulation days of other cycles are
 * ignored
 */
const phasePerDay = (
  cycle: Pick<Cycle, "start" | "periodLength">,
  length: number,
  ovulation: Temporal.PlainDate[],
): Phase[] => {
  // Which days of the cycle are ovulation days, 0 is the first day
  const offsets = new Set(
    ovulation
      .map((date) => {
        return cycle.start.until(date, { largestUnit: "days" }).days;
      })
      .filter((offset) => {
        return offset >= 0 && offset < length;
      }),
  );
  const first = Math.min(...offsets);
  return Array.from({ length }, (_, index): Phase => {
    if (index < cycle.periodLength) {
      return "menstrual";
    }
    if (offsets.has(index)) {
      return "ovulation";
    }
    return index > first ? "luteal" : "follicular";
  });
};

/**
 * The start of the first predicted period after the date, which may be in the
 * past: the first predicted day after
 * it that does not follow another one
 */
const periodStartAfter = (
  menstruation: Temporal.PlainDate[],
  date: Temporal.PlainDate,
): Temporal.PlainDate | undefined => {
  const predicted = new Set(
    menstruation.map((date) => {
      return date.toString();
    }),
  );
  return menstruation
    .filter((day) => {
      return (
        Temporal.PlainDate.compare(day, date) > 0 &&
        !predicted.has(day.subtract({ days: 1 }).toString())
      );
    })
    .sort((a, b) => {
      return Temporal.PlainDate.compare(a, b);
    })[0];
};

/**
 * The predicted days of the current cycle and the next ones, in local dates.
 * A type without predictions has no days
 */
export function usePredictions(): PredictedDays {
  useAccess("predictions:read");
  const stored = useStoreSelector((config) => {
    return config.predictions;
  });
  return useMemo(() => {
    const dates = (days: PredictionDay[] = []) => {
      return days.map((day) => {
        return toLocalDate(day.date);
      });
    };
    return {
      menstruation: dates(stored.menstruation?.days),
      ovulation: dates(stored.ovulation?.days),
    };
  }, [stored]);
}

/**
 * The days the active algorithm of the type predicts for the cycle, as it
 * would have predicted them back then. The stored
 * predictions cover only the current cycle and the next ones, so this asks the
 * algorithm again. Undefined until the answer is ready, no days when the
 * algorithm fails or none is chosen. Without a cycle nothing is asked
 */
function useCyclePredictions(
  type: PredictionType,
  cycle: Cycle | undefined,
): Temporal.PlainDate[] | undefined {
  useAccess("cycles:read");
  useAccess("predictions:read");
  const config = useStoreSelector((config) => {
    return config;
  });
  const [days, setDays] = useState<Temporal.PlainDate[]>();

  const stored = config.cycles;
  const predictedBy = config.predictions[type]?.algorithm_id;
  const data: CoreData = config.core.data;
  const activeId = data.active_algorithms?.[type];
  const index = stored.findIndex((input) => {
    return cycle?.start.equals(toLocalDate(input.start_date));
  });
  const asked = index !== -1;
  const history = JSON.stringify(
    stored.slice(0, index + 1).map((input, position) => {
      return position === index
        ? { ...input, end_date: null, cycle_length: null }
        : input;
    }),
  );

  useEffect(() => {
    if (!asked) {
      return;
    }
    if (activeId === undefined || !algorithms.isRegistered(activeId)) {
      setDays([]);
      return;
    }
    let stale = false;
    void algorithms
      .run(activeId, JSON.parse(history) as StoredCycle[])
      .then((res) => {
        if (!stale) {
          const predicted = res.ok ? res.days : [];
          setDays(
            predicted.map((day) => {
              return toLocalDate(day.date);
            }),
          );
        }
      });
    return () => {
      stale = true;
    };
  }, [asked, activeId, predictedBy, history]);
  return days;
}

/**
 * One phase for each day of the cycle, without a cycle it is the current one.
 * The current cycle ends with the next predicted period. Empty without a
 * logged cycle or a predicted period, and while the answer for a finished cycle
 * is not ready
 */
export function useCyclePhases(cycle?: Cycle): Phase[] {
  const [cycles] = useCycles();
  const predictions = usePredictions();
  const next = useExpectedPeriodStart();
  const current = cycles.at(-1);
  // Only a finished cycle has a length
  const finished = cycle?.length ? cycle : undefined;
  // The stored predictions don't cover finished cycles
  const pastOvulation = useCyclePredictions("ovulation", finished);
  if (finished?.length) {
    return pastOvulation
      ? phasePerDay(finished, finished.length, pastOvulation)
      : [];
  }
  if (!current || !next) {
    return [];
  }
  const length = current.start.until(next, { largestUnit: "days" }).days;
  return phasePerDay(current, length, predictions.ovulation);
}

/** The phase of today, undefined without a logged cycle */
export function useCurrentPhase(): Phase | undefined {
  const [cycles] = useCycles();
  const phases = useCyclePhases();
  const current = cycles.at(-1);
  if (!current) {
    return undefined;
  }
  const today = Temporal.Now.plainDateISO();
  const index = current.start.until(today, { largestUnit: "days" }).days;
  if (index >= 0 && index < current.periodLength) {
    return "menstrual";
  }
  if (phases.length > 0 && index >= phases.length) {
    return "luteal";
  }
  return phases[index] ?? "follicular";
}

/**
 * The first day of the period expected after the current cycle's start, it is
 * in the past when the period is late. Undefined without a logged cycle or a
 * predicted period
 */
export function useExpectedPeriodStart(): Temporal.PlainDate | undefined {
  const [cycles] = useCycles();
  const predictions = usePredictions();
  const current = cycles.at(-1);
  return current && periodStartAfter(predictions.menstruation, current.start);
}
