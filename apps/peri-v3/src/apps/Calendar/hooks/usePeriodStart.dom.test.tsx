// @vitest-environment jsdom
import { Temporal } from "temporal-polyfill";
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { usePeriodStart } from "./usePeriodStart";

const today = Temporal.Now.plainDateISO();

vi.mock("@/lib/sdk/predictions/hooks", () => {
  return {
    // The period was expected 12 days ago and lasts 5 days
    usePredictions: () => {
      return {
        menstruation: Array.from({ length: 5 }, (_, index) => {
          return today.subtract({ days: 12 - index });
        }),
        ovulation: [],
      };
    },
    useExpectedPeriodStart: () => {
      return today.subtract({ days: 12 });
    },
  };
});

describe("usePeriodStart", () => {
  it("lets the user log a period that is late for longer than it lasts", () => {
    const { result } = renderHook(() => {
      return usePeriodStart([], false);
    });

    expect(result.current.canMarkToday).toBe(true);
    expect(result.current.predictedLength).toBe(5);
  });
});
