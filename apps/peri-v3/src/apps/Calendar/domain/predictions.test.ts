import { Temporal } from "temporal-polyfill";
import { describe, expect, it } from "vitest";

import { adjustForDelay } from "./predictions";

const day = (date: string) => {
  return Temporal.PlainDate.from(date);
};

const predictions = {
  menstruation: [day("2025-03-01"), day("2025-03-02"), day("2025-03-29")],
  ovulation: [day("2025-03-15")],
};

describe("adjustForDelay", () => {
  it("keeps the predictions when the period is not late", () => {
    expect(
      adjustForDelay(predictions, day("2025-03-01"), day("2025-03-01")),
    ).toBe(predictions);
    expect(
      adjustForDelay(predictions, day("2025-03-05"), day("2025-03-01")),
    ).toBe(predictions);
    expect(adjustForDelay(predictions, undefined, day("2025-03-01"))).toBe(
      predictions,
    );
  });

  it("moves the periods by the delay and drops the ovulation", () => {
    const shown = adjustForDelay(
      predictions,
      day("2025-03-01"),
      day("2025-03-10"),
    );

    expect(shown.menstruation.map(String)).toEqual([
      "2025-03-10",
      "2025-03-11",
      "2025-04-07",
    ]);
    expect(shown.ovulation).toEqual([]);
  });

  it("keeps the predicted days before the expected period", () => {
    const shown = adjustForDelay(
      { menstruation: [day("2025-02-28"), day("2025-03-01")], ovulation: [] },
      day("2025-03-01"),
      day("2025-03-03"),
    );

    expect(shown.menstruation.map(String)).toEqual([
      "2025-02-28",
      "2025-03-03",
    ]);
  });
});
