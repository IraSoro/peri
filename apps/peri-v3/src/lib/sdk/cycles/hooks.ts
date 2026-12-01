import { useMemo } from "react";
import { useStoreSelector } from "@/lib/sdk/shared/useStoreSelector";
import { toLocalDate, localDateToTimestamp } from "@/lib/utils/dates";
import { service as cycles } from "@/services/cycles/service";
import type { CycleInput } from "@/services/cycles/types";
import { InternalOnlyError } from "../apps/errors";
import { useAccess } from "../shared/useAccess";
import type { Cycle, Period } from "./types";

const toLocalPeriod = (cycle: CycleInput): Period => {
  return {
    start: toLocalDate(cycle.start_date),
    length: cycle.period_length,
  };
};

const toLocalCycles = (stored: CycleInput[]): Cycle[] => {
  const periods = stored.map(toLocalPeriod);
  return periods.map(({ start, length }, index): Cycle => {
    const next = periods[index + 1]?.start;
    return {
      start,
      periodLength: length,
      end: next ? next.subtract({ days: 1 }) : null,
      length: next ? start.until(next, { largestUnit: "days" }).days : null,
    };
  });
};

type UpdateCycles = (
  change: (periods: Period[]) => Period[],
) => ReturnType<typeof cycles.update>;

/**
 * The logged cycles in local dates, oldest first, and their update. The
 * update gets the logged periods and returns the new ones
 */
export function useCycles(): [Cycle[], UpdateCycles] {
  const access = useAccess("cycles:read");
  const stored = useStoreSelector((config) => {
    return config.cycles;
  });
  const logged = useMemo(() => {
    return toLocalCycles(stored);
  }, [stored]);

  const update: UpdateCycles = (change) => {
    if (access.source !== "internal") {
      throw new InternalOnlyError("edit cycles");
    }
    return cycles.update((inputs) => {
      return change(inputs.map(toLocalPeriod)).map((period) => {
        // A period on the same date keeps its stored timestamp
        const logged = inputs.find((input) => {
          return toLocalPeriod(input).start.equals(period.start);
        });
        return {
          start_date: logged?.start_date ?? localDateToTimestamp(period.start),
          period_length: period.length,
        };
      });
    });
  };

  return [logged, update];
}
