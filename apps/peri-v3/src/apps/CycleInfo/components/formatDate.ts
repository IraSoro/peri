import type { Temporal } from "temporal-polyfill";

export const formatDate = (date: Temporal.PlainDate): string => {
  return date.toLocaleString("en-US", {
    month: "long",
    day: "numeric",
  });
};
