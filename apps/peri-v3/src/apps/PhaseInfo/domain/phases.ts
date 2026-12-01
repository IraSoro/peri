import type { Temporal } from "temporal-polyfill";
import type { Cycle } from "@/lib/sdk/cycles/types";
import type { Phase } from "@/lib/sdk/predictions/types";

const daysBetween = (from: Temporal.PlainDate, to: Temporal.PlainDate) => {
  return from.until(to, { largestUnit: "days" }).days;
};

/**
 * How many days the predicted start has passed without a logged period,
 * undefined when the period is not late
 */
export const daysLate = (
  next: Temporal.PlainDate | undefined,
  today: Temporal.PlainDate,
): number | undefined => {
  const passed = next ? daysBetween(next, today) : 0;
  return passed > 0 ? passed : undefined;
};

/**
 * How many days the phase of today lasts, today included, so 1 on its last
 * day. Undefined when today is outside of the current cycle, for example when
 * the period is late
 */
export const daysLeftInPhase = (
  cycles: Cycle[],
  phases: Phase[],
  today: Temporal.PlainDate,
): number | undefined => {
  const last = cycles.at(-1);
  if (!last) {
    return undefined;
  }
  const index = daysBetween(last.start, today);
  const phase = phases[index];
  if (phase === undefined) {
    return undefined;
  }
  let end = index;
  while (phases[end + 1] === phase) {
    end += 1;
  }
  return end - index + 1;
};

/**
 * How many days until the phase starts, 1 for tomorrow. A phase that is not
 * ahead in the current cycle starts in the next one, which is taken to have
 * the same phases. When the period is late the next cycle is moved to start
 * today. Undefined when there is nothing to count from or the cycle has no
 * such phase
 */
// TODO: rethink in the UI what this screen shows for a late period, the next
// cycle is only guessed from the current one
export const daysUntilPhase = (
  cycles: Cycle[],
  phases: Phase[],
  phase: Phase,
  today: Temporal.PlainDate,
): number | undefined => {
  const last = cycles.at(-1);
  if (!last) {
    return undefined;
  }
  const index = daysBetween(last.start, today);
  const first = phases.indexOf(phase);
  if (index < 0 || first === -1) {
    return undefined;
  }
  // The predicted period has not been logged, the next cycle starts today
  if (index >= phases.length) {
    return first;
  }
  const ahead = phases.indexOf(phase, index + 1);
  return ahead !== -1 ? ahead - index : phases.length + first - index;
};
