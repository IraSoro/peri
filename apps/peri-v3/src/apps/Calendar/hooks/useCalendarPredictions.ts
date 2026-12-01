import { Temporal } from "temporal-polyfill";
import {
  useNextPeriodStart,
  usePredictions,
} from "@/lib/sdk/predictions/hooks";
import type { PredictedDays } from "@/lib/sdk/predictions/types";
import { adjustForDelay } from "../domain/predictions";

/** The predictions to show in the calendar, they follow a late period */
export const useCalendarPredictions = (): PredictedDays => {
  const predictions = usePredictions();
  const expected = useNextPeriodStart();
  return adjustForDelay(predictions, expected, Temporal.Now.plainDateISO());
};
