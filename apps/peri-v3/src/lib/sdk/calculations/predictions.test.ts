import { afterEach, describe, expect, it, vi } from "vitest";
import { Temporal } from "temporal-polyfill";
import {
  daysLeftInPhase,
  daysUntilPhase,
  periodStatus,
  phasesByDay,
} from "./predictions";

const TODAY = Temporal.PlainDate.from("2025-01-10");

const at = (...dates: string[]) => {
  return dates.map((date) => {
    return { date: new Date(`${date}T12:00:00`).toISOString() };
  });
};

const predictions = (menstruation: string[], ovulation: string[] = []) => {
  return {
    menstruation: { algorithm_id: "a", days: at(...menstruation) },
    ovulation: { algorithm_id: "b", days: at(...ovulation) },
  };
};

const logged = (start: string) => {
  return {
    start_date: new Date(`${start}T12:00:00`).toISOString(),
    end_date: null,
    period_length: 5,
    cycle_length: null,
  };
};

/** The status for a logged cycle start and predicted days, today is Jan 10 */
const status = (
  start: string | undefined,
  menstruation: string[],
  ovulation: string[] = [],
) => {
  return periodStatus(
    predictions(menstruation, ovulation),
    start ? [logged(start)] : [],
    TODAY,
  );
};

describe("periodStatus daysUntilPeriod", () => {
  it("is undefined without days", () => {
    expect(periodStatus({}, [], TODAY).daysUntilPeriod).toBeUndefined();
    expect(status("2024-12-10", []).daysUntilPeriod).toBeUndefined();
  });

  it("ignores past days and picks the nearest upcoming one", () => {
    const out = status("2025-01-01", [
      "2025-01-05",
      "2025-01-25",
      "2025-01-22",
    ]);

    expect(out.daysUntilPeriod).toBe(12);
  });

  it("is 0 when a day is today", () => {
    expect(status("2025-01-01", ["2025-01-10"]).daysUntilPeriod).toBe(0);
  });
});

describe("periodStatus dayOfPeriod", () => {
  it("is undefined when today is not a predicted day", () => {
    expect(status("2025-01-01", ["2025-01-11"]).dayOfPeriod).toBeUndefined();
    expect(periodStatus({}, [], TODAY).dayOfPeriod).toBeUndefined();
  });

  it("counts the consecutive days up to today", () => {
    const days = ["2025-01-08", "2025-01-09", "2025-01-10", "2025-01-11"];

    expect(status("2025-01-08", days).dayOfPeriod).toBe(3);
  });

  it("starts again after a gap", () => {
    expect(status("2025-01-01", ["2025-01-08", "2025-01-10"]).dayOfPeriod).toBe(
      1,
    );
  });
});

describe("periodStatus late", () => {
  it("counts the days since the predicted start", () => {
    const days = ["2025-01-08", "2025-01-09", "2025-02-05"];

    expect(status("2024-12-10", days).late).toBe(2);
  });

  it("is undefined while the predicted start is not past", () => {
    expect(status("2024-12-10", ["2025-01-10"]).late).toBeUndefined();
    expect(status("2024-12-10", ["2025-01-12"]).late).toBeUndefined();
  });

  it("ignores the period of the logged cycle itself", () => {
    expect(status("2025-01-08", ["2025-01-08"]).late).toBeUndefined();
  });

  it("is undefined without cycles or predictions", () => {
    expect(status(undefined, ["2025-01-08"]).late).toBeUndefined();
    expect(
      periodStatus({}, [logged("2024-12-10")], TODAY).late,
    ).toBeUndefined();
  });
});

describe("periodStatus phase", () => {
  it("is luteal while the period is late", () => {
    const days = ["2025-01-08", "2025-01-09", "2025-01-10"];

    expect(status("2024-12-10", days).phase).toBe("luteal");
  });

  it("is menstrual on a predicted period day", () => {
    const out = status(
      "2025-01-09",
      ["2025-01-09", "2025-01-10"],
      ["2025-01-24"],
    );

    expect(out.phase).toBe("menstrual");
  });

  it("is ovulation on a predicted ovulation day", () => {
    expect(status("2025-01-01", ["2025-02-01"], ["2025-01-10"]).phase).toBe(
      "ovulation",
    );
  });

  it("is follicular while the ovulation is still ahead", () => {
    expect(status("2025-01-01", ["2025-02-01"], ["2025-01-20"]).phase).toBe(
      "follicular",
    );
  });

  it("is luteal once the ovulation has passed", () => {
    expect(status("2025-01-01", ["2025-02-01"], ["2025-01-05"]).phase).toBe(
      "luteal",
    );
  });

  it("is follicular without ovulation predictions", () => {
    expect(periodStatus({}, [], TODAY).phase).toBe("follicular");
  });
});

describe("phasesByDay", () => {
  const logged = [
    {
      start_date: new Date("2025-01-01T12:00:00").toISOString(),
      end_date: null,
      period_length: 3,
      cycle_length: null,
    },
  ];

  it("is empty without cycles or a next period", () => {
    expect(phasesByDay({}, [])).toEqual([]);
    expect(phasesByDay({}, logged)).toEqual([]);
  });

  it("gives a phase to every day up to the next period", () => {
    const phases = phasesByDay(
      {
        menstruation: {
          algorithm_id: "a",
          days: at("2025-01-01", "2025-01-09"),
        },
        ovulation: { algorithm_id: "b", days: at("2025-01-05", "2025-01-06") },
      },
      logged,
    );

    expect(phases).toEqual([
      "menstrual",
      "menstrual",
      "menstrual",
      "follicular",
      "ovulation",
      "ovulation",
      "luteal",
      "luteal",
    ]);
  });

  it("is follicular after the period when there is no ovulation", () => {
    const phases = phasesByDay(
      {
        menstruation: {
          algorithm_id: "a",
          days: at("2025-01-01", "2025-01-06"),
        },
      },
      logged,
    );

    expect(phases).toEqual([
      "menstrual",
      "menstrual",
      "menstrual",
      "follicular",
      "follicular",
    ]);
  });
});

describe("daysLeftInPhase", () => {
  const cycle = [
    {
      start_date: new Date("2025-01-01T12:00:00").toISOString(),
      end_date: null,
      period_length: 3,
      cycle_length: null,
    },
  ];
  const days = {
    menstruation: { algorithm_id: "a", days: at("2025-01-01", "2025-01-09") },
    ovulation: { algorithm_id: "b", days: at("2025-01-05", "2025-01-06") },
  };
  const left = (date: string) => {
    return daysLeftInPhase(days, cycle, Temporal.PlainDate.from(date));
  };

  it("counts today, so the last day of a phase has 1 left", () => {
    expect(left("2025-01-01")).toBe(3);
    expect(left("2025-01-03")).toBe(1);
    expect(left("2025-01-05")).toBe(2);
    expect(left("2025-01-07")).toBe(2);
  });

  it("is undefined outside of the current cycle or without cycles", () => {
    expect(left("2025-01-09")).toBeUndefined();
    expect(daysLeftInPhase(days, [], TODAY)).toBeUndefined();
  });
});

describe("daysUntilPhase", () => {
  const cycle = [
    {
      start_date: new Date("2025-01-01T12:00:00").toISOString(),
      end_date: null,
      period_length: 3,
      cycle_length: null,
    },
  ];
  const days = {
    menstruation: {
      algorithm_id: "a",
      days: at("2025-01-01", "2025-01-09", "2025-01-17"),
    },
    ovulation: {
      algorithm_id: "b",
      days: at("2025-01-05", "2025-01-06", "2025-01-13", "2025-01-14"),
    },
  };
  const until = (date: string, phase: Parameters<typeof daysUntilPhase>[2]) => {
    return daysUntilPhase(days, cycle, phase, Temporal.PlainDate.from(date));
  };

  it("counts the days to the start of a later phase", () => {
    expect(until("2025-01-02", "follicular")).toBe(2);
    expect(until("2025-01-02", "ovulation")).toBe(3);
    expect(until("2025-01-02", "luteal")).toBe(5);
    expect(until("2025-01-04", "ovulation")).toBe(1);
  });

  it("counts to the next cycle for a phase that is not ahead", () => {
    // The cycle has 8 days, so the next period starts on Jan 9
    expect(until("2025-01-05", "menstrual")).toBe(4);
    expect(until("2025-01-05", "follicular")).toBe(7);
    expect(until("2025-01-07", "ovulation")).toBe(6);
  });

  it("adds the delay to the predicted dates when the period is late", () => {
    // The next cycle is predicted for Jan 9, today it is 3 days late. The
    // cycle after it starts on Jan 17 and has 8 days like the first
    expect(until("2025-01-12", "menstrual")).toBe(0);
    expect(until("2025-01-12", "follicular")).toBe(3);
    expect(until("2025-01-12", "ovulation")).toBe(4);
    expect(until("2025-01-12", "luteal")).toBe(6);
  });

  it("is undefined outside of the cycle, without cycles or the phase", () => {
    expect(daysUntilPhase(days, [], "luteal", TODAY)).toBeUndefined();
    expect(
      daysUntilPhase(
        { menstruation: days.menstruation },
        cycle,
        "ovulation",
        Temporal.PlainDate.from("2025-01-02"),
      ),
    ).toBeUndefined();
  });
});

describe("dates near midnight", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  // One of the two is on another date than UTC at any time of the day
  it.each(["Pacific/Kiritimati", "Pacific/Pago_Pago"])(
    "counts from the local today in %s",
    (zone) => {
      vi.stubEnv("TZ", zone);
      const tomorrow = Temporal.Now.plainDateISO().add({ days: 1 });
      const noon = new Date(`${tomorrow.toString()}T12:00:00`).toISOString();

      const result = periodStatus(
        { menstruation: { algorithm_id: "a", days: [{ date: noon }] } },
        [],
      );

      expect(result.daysUntilPeriod).toBe(1);
    },
  );

  it("reads a start saved after local midnight as the local date", () => {
    vi.stubEnv("TZ", "Asia/Dubai");
    // Jan 10 00:30 in UTC+4, still Jan 9 in UTC
    const saved = "2025-01-09T20:30:00.000Z";

    const result = periodStatus(
      { menstruation: { algorithm_id: "a", days: [{ date: saved }] } },
      [],
      TODAY,
    );

    expect(result.daysUntilPeriod).toBe(0);
  });
});
