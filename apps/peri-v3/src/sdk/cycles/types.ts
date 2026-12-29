import type { Temporal } from "temporal-polyfill";

/**
 * A logged cycle as apps see it, in local dates. A cycle is the whole time
 * from the first day of one period to the day before the next period.
 */
export type Cycle = {
  /** The first day of the cycle and of its period */
  start: Temporal.PlainDate;
  /** The day before the next cycle starts, null for the current cycle */
  end: Temporal.PlainDate | null;
  /** How many days the period lasts */
  periodLength: number;
  /** How many days the whole cycle lasts, null for the current cycle */
  length: number | null;
};

/**
 * A period in local dates: its first day and how many days it lasts. A period
 * is only the days of bleeding, the first days of a cycle
 */
export type Period = { start: Temporal.PlainDate; length: number };
