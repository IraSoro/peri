import { Temporal } from "temporal-polyfill";
import { describe, expect, it } from "vitest";

import type { Period } from "@/sdk/cycles/types";

import { dropFuturePeriods, isMarked, markDay, unmarkDay } from "./periods";

const day = (iso: string) => {
  return Temporal.PlainDate.from(iso);
};

const period = (start: string, length: number): Period => {
  return { start: day(start), length };
};

const text = (periods: Period[]) => {
  return periods
    .map((p) => {
      return `${p.start.toString()}+${p.length}`;
    })
    .sort();
};

describe("isMarked", () => {
  it("includes the days of a period and excludes the days around it", () => {
    const periods = [period("2025-03-10", 3)];
    expect(isMarked(periods, day("2025-03-09"))).toBe(false);
    expect(isMarked(periods, day("2025-03-10"))).toBe(true);
    expect(isMarked(periods, day("2025-03-12"))).toBe(true);
    expect(isMarked(periods, day("2025-03-13"))).toBe(false);
  });
});

describe("unmarkDay", () => {
  it("splits a period in two when a middle day is taken out", () => {
    const next = unmarkDay([period("2025-03-27", 5)], day("2025-03-29"));
    expect(text(next)).toEqual(["2025-03-27+2", "2025-03-30+2"]);
  });

  it("shortens a period at either end", () => {
    expect(
      text(unmarkDay([period("2025-03-10", 3)], day("2025-03-10"))),
    ).toEqual(["2025-03-11+2"]);
    expect(
      text(unmarkDay([period("2025-03-10", 3)], day("2025-03-12"))),
    ).toEqual(["2025-03-10+2"]);
  });

  it("removes a period of one day", () => {
    expect(unmarkDay([period("2025-03-10", 1)], day("2025-03-10"))).toEqual([]);
  });

  it("changes nothing outside the periods", () => {
    const periods = [period("2025-03-10", 3)];
    expect(unmarkDay(periods, day("2025-03-20"))).toBe(periods);
  });
});

describe("markDay", () => {
  it("makes a period of one day", () => {
    expect(text(markDay([], day("2025-03-10")))).toEqual(["2025-03-10+1"]);
  });

  it("extends the period that ends the day before", () => {
    expect(text(markDay([period("2025-03-10", 3)], day("2025-03-13")))).toEqual(
      ["2025-03-10+4"],
    );
  });

  it("extends the period that starts the day after", () => {
    expect(text(markDay([period("2025-03-10", 3)], day("2025-03-09")))).toEqual(
      ["2025-03-09+4"],
    );
  });

  it("joins two periods that the day sits between", () => {
    const periods = [period("2025-03-10", 2), period("2025-03-13", 2)];
    expect(text(markDay(periods, day("2025-03-12")))).toEqual(["2025-03-10+5"]);
  });

  it("changes nothing for a day that is marked", () => {
    const periods = [period("2025-03-10", 3)];
    expect(markDay(periods, day("2025-03-11"))).toBe(periods);
  });
});

describe("dropFuturePeriods", () => {
  const today = day("2025-03-10");

  it("keeps a period that covers today and drops one that starts later", () => {
    const periods = [period("2025-03-01", 3), period("2025-03-08", 5)];
    expect(text(dropFuturePeriods(periods, today))).toEqual(text(periods));
    expect(
      text(dropFuturePeriods([...periods, period("2025-03-11", 2)], today)),
    ).toEqual(text(periods));
  });

  it("erases the days after today when today is taken out", () => {
    const cleared = unmarkDay([period("2025-03-08", 5)], today);
    expect(text(dropFuturePeriods(cleared, today))).toEqual(["2025-03-08+2"]);
  });

  it("ignores a day marked after today that does not follow it", () => {
    const marked = markDay([period("2025-03-08", 3)], day("2025-03-14"));
    expect(text(dropFuturePeriods(marked, today))).toEqual(["2025-03-08+3"]);
  });
});
