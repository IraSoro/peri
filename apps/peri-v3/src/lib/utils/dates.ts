import { Temporal } from "temporal-polyfill";

// The data holds UTC timestamps. Services count in UTC dates, the UI shows
// local ones

/**
 * `fractionalSecondDigits: 3` always prints milliseconds. By default
 * Temporal drops trailing zeros ("2025-01-01T00:00:00Z"), so the same
 * instant could be stored as two different strings. Fixed width matches the
 * schema fixtures: "2025-01-01T00:00:00.000Z"
 */
export function formatInstant(instant: Temporal.Instant): string {
  return instant.toString({ fractionalSecondDigits: 3 });
}

/** The UTC date of a timestamp */
export function toUtcDate(iso: string): Temporal.PlainDate {
  return Temporal.Instant.from(iso).toZonedDateTimeISO("UTC").toPlainDate();
}

/**
 * The date in the time zone of the device, which is what the user sees: 22:00
 * UTC on Jan 1 is Jan 2 in UTC+2. Takes a timestamp of the data, or a JS Date
 * like a day of a date picker
 */
export function toLocalDate(value: string | Date): Temporal.PlainDate {
  const iso = typeof value === "string" ? value : value.toISOString();
  return Temporal.Instant.from(iso)
    .toZonedDateTimeISO(Temporal.Now.timeZoneId())
    .toPlainDate();
}

/**
 * The timestamp to save for a day the user marked. Today is the current
 * moment. For any other day the time is unknown, so it is local noon, which a
 * clock change or a short trip can't move to another date
 */
export function toTimestamp(date: Temporal.PlainDate): string {
  if (date.equals(Temporal.Now.plainDateISO())) {
    return formatInstant(Temporal.Now.instant());
  }
  const noon = date.toZonedDateTime({
    timeZone: Temporal.Now.timeZoneId(),
    plainTime: "12:00",
  });
  return formatInstant(noon.toInstant());
}

/**
 * The number of days from the UTC date of one timestamp to the UTC date of
 * another. The times of day don't count: June 1 20:00 to June 29 08:00 is 28
 * days, though only 27 and a half have passed
 */
export function daysBetween(from: string, to: string): number {
  return toUtcDate(from).until(toUtcDate(to), { largestUnit: "days" }).days;
}

/**
 * Accepts an instant or a plain date (taken as midnight UTC) and returns it
 * as an ISO instant with exactly 3 fractional digits, so equal dates always
 * give equal strings, e.g. "2025-01-01" -> "2025-01-01T00:00:00.000Z".
 * Returns null when the value is not a date
 *
 * `overflow: "reject"` makes a plain date with out-of-range fields, like
 * "2025-02-30", throw instead of being silently clamped to "2025-02-28".
 * An instant string is already strict, so it needs no such option
 */
export function toIsoDate(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  try {
    return formatInstant(Temporal.Instant.from(value));
  } catch {
    try {
      const date = Temporal.PlainDate.from(value, { overflow: "reject" });
      return formatInstant(date.toZonedDateTime("UTC").toInstant());
    } catch {
      return null;
    }
  }
}
