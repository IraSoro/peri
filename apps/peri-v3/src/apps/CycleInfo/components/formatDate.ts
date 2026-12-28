import type { Temporal } from "temporal-polyfill";

export const formatDate = (
  date: Temporal.PlainDate,
  language: string,
): string => {
  // The calendar of the app is Gregorian, some languages default to another one
  return date.toLocaleString(`${language}-u-ca-gregory`, {
    month: "long",
    day: "numeric",
  });
};
