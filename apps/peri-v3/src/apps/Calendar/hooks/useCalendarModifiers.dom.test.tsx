// @vitest-environment jsdom
import { renderHook } from "@testing-library/react";
import { Temporal } from "temporal-polyfill";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useCalendarModifiers } from "./useCalendarModifiers";

const predictions = vi.hoisted(() => {
  return {
    current: { menstruation: [] as unknown[], ovulation: [] as unknown[] },
  };
});

const expected = vi.hoisted(() => {
  return { current: undefined as Temporal.PlainDate | undefined };
});

vi.mock("@/sdk/predictions/hooks", () => {
  return {
    usePredictions: () => {
      return predictions.current;
    },
    useExpectedPeriodStart: () => {
      return expected.current;
    },
  };
});

const today = Temporal.Now.plainDateISO();

/** `length` predicted days from `offset` days after today */
const run = (offset: number, length: number) => {
  return Array.from({ length }, (_, index) => {
    return today.add({ days: offset + index });
  });
};

const at = (offset: number) => {
  const day = today.add({ days: offset });
  return new Date(`${day.toString()}T12:00:00`);
};

afterEach(() => {
  predictions.current = { menstruation: [], ovulation: [] };
  expected.current = undefined;
});

describe("useCalendarModifiers", () => {
  it("does not show predicted period days that have passed, ovulation stays", () => {
    // A wrong mark 40 days ago left predictions for 12 days ago and for next
    // month. The ovulation 20 days ago is of the current cycle, so it stays
    predictions.current = {
      menstruation: [...run(-40, 5), ...run(-12, 5), ...run(16, 5)],
      ovulation: [...run(-20, 3), ...run(5, 3)],
    };
    const { result } = renderHook(() => {
      return useCalendarModifiers(
        [{ start: today.subtract({ days: 40 }), length: 5 }],
        false,
      );
    });

    expect(result.current.menstrual(at(-40))).toBe(true);
    expect(result.current.menstrual(at(-12))).toBe(false);
    expect(result.current.menstrual(at(16))).toBe(true);
    expect(result.current.ovulation(at(-20))).toBe(true);
    expect(result.current.ovulation(at(5))).toBe(true);
  });

  it("moves the predictions by the delay of a late period", () => {
    predictions.current = {
      menstruation: [...run(-12, 5), ...run(16, 5)],
      ovulation: [...run(-2, 3)],
    };
    expected.current = today.subtract({ days: 12 });
    const { result } = renderHook(() => {
      return useCalendarModifiers(
        [{ start: today.subtract({ days: 40 }), length: 5 }],
        false,
      );
    });

    expect(result.current.menstrual(at(0))).toBe(true);
    expect(result.current.menstrual(at(4))).toBe(true);
    expect(result.current.menstrual(at(5))).toBe(false);
    expect(result.current.menstrual(at(28))).toBe(true);
    expect(result.current.ovulation(at(0))).toBe(false);
  });
});
