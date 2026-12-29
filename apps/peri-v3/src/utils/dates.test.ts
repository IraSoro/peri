import { Temporal } from "temporal-polyfill";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { localDateToTimestamp, toLocalDate, toUtcDate } from "./dates";

describe("toUtcDate and toLocalDate", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("give the date in UTC and in the time zone of the device", () => {
    vi.stubEnv("TZ", "Asia/Dubai");
    const iso = "2025-01-01T22:00:00.000Z";

    expect(toUtcDate(iso).toString()).toBe("2025-01-01");
    expect(toLocalDate(iso).toString()).toBe("2025-01-02");
  });
});

describe("localDateToTimestamp", () => {
  const day = (iso: string) => {
    return Temporal.PlainDate.from(iso);
  };

  beforeEach(() => {
    vi.stubEnv("TZ", "Europe/Berlin");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("is the current moment for today", () => {
    const before = Date.now();

    const saved = new Date(
      localDateToTimestamp(Temporal.Now.plainDateISO()),
    ).getTime();

    expect(saved).toBeGreaterThanOrEqual(before);
    expect(saved).toBeLessThanOrEqual(Date.now());
  });

  it("is local noon for another day, in summer and in winter", () => {
    expect(localDateToTimestamp(day("2025-10-01"))).toBe(
      "2025-10-01T10:00:00.000Z",
    );
    expect(localDateToTimestamp(day("2025-11-01"))).toBe(
      "2025-11-01T11:00:00.000Z",
    );
  });
});

describe("toLocalDate", () => {
  it("takes a JS Date as the same moment as its ISO string", () => {
    const date = new Date("2025-06-15T12:00:00.000Z");
    expect(toLocalDate(date).equals(toLocalDate(date.toISOString()))).toBe(
      true,
    );
  });
});
