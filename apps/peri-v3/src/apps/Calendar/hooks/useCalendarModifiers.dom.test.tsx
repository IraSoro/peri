// @vitest-environment jsdom
import { Temporal } from "temporal-polyfill";
import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useCalendarModifiers } from "./useCalendarModifiers";

const predictions = vi.hoisted(() => {
  return {
    current: { menstruation: [] as unknown[], ovulation: [] as unknown[] },
  };
});

vi.mock("@/lib/sdk/predictions/hooks", () => {
  return {
    usePredictions: () => {
      return predictions.current;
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
});

describe("useCalendarModifiers", () => {
  it("does not show predicted days that have passed", () => {
    // A wrong mark 40 days ago left predictions for 12 days ago and for next
    // month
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
    expect(result.current.ovulation(at(-20))).toBe(false);
    expect(result.current.ovulation(at(5))).toBe(true);
  });
});
