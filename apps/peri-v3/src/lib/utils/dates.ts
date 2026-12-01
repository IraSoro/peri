import { Temporal } from "temporal-polyfill";

/**
 * An instant is one exact moment, the same for everyone. This writes it as a
 * timestamp, the text the data holds: "2025-01-01T22:00:00.000Z", where Z means
 * UTC. It always has milliseconds, so equal moments give equal text
 */
export function instantToTimestamp(instant: Temporal.Instant): string {
  return instant.toString({ fractionalSecondDigits: 3 });
}

/**
 * The UTC date of a timestamp, its calendar day in UTC. Services count in
 * these: "2025-01-01T22:00:00.000Z" is 2025-01-01
 */
export function toUtcDate(timestamp: string): Temporal.PlainDate {
  return Temporal.Instant.from(timestamp)
    .toZonedDateTimeISO("UTC")
    .toPlainDate();
}

/**
 * The local date of a timestamp or a JS Date, its calendar day on the device of
 * the user. The UI shows these: 22:00 UTC on Jan 1 is Jan 1 in London and Jan 2
 * in Dubai (UTC+4)
 */
export function toLocalDate(value: string | Date): Temporal.PlainDate {
  const timestamp = typeof value === "string" ? value : value.toISOString();
  return Temporal.Instant.from(timestamp)
    .toZonedDateTimeISO(Temporal.Now.timeZoneId())
    .toPlainDate();
}

/**
 * The timestamp to save for a day the user marked: the current moment for
 * today, local noon for any other day. In Dubai (UTC+4) Jan 2 becomes
 * "2025-01-02T08:00:00.000Z"
 */
export function localDateToTimestamp(date: Temporal.PlainDate): string {
  if (date.equals(Temporal.Now.plainDateISO())) {
    return instantToTimestamp(Temporal.Now.instant());
  }
  const noon = date.toZonedDateTime({
    timeZone: Temporal.Now.timeZoneId(),
    plainTime: "12:00",
  });
  return instantToTimestamp(noon.toInstant());
}

/**
 * The days between the UTC dates of two timestamps, the times of day don't
 * count: June 1 20:00 to June 29 08:00 is 28 days
 */
export function utcDaysBetween(from: string, to: string): number {
  return toUtcDate(from).until(toUtcDate(to), { largestUnit: "days" }).days;
}

/**
 * A timestamp or a plain date (as midnight UTC) written as a timestamp, null
 * when the value is not a date: "2025-01-01" becomes
 * "2025-01-01T00:00:00.000Z"
 */
export function normalizeTimestamp(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  try {
    return instantToTimestamp(Temporal.Instant.from(value));
  } catch {
    try {
      // "reject" fails on a day like 2025-02-30 instead of moving it to 02-28
      const date = Temporal.PlainDate.from(value, { overflow: "reject" });
      return instantToTimestamp(date.toZonedDateTime("UTC").toInstant());
    } catch {
      return null;
    }
  }
}
