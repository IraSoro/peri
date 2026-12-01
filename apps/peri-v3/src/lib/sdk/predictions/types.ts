import type { Temporal } from "temporal-polyfill";

export type Phase = "menstrual" | "follicular" | "ovulation" | "luteal";

/** The predicted days in local dates, none when a type has no prediction */
export type PredictedDays = {
  menstruation: Temporal.PlainDate[];
  ovulation: Temporal.PlainDate[];
};
