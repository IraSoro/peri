import { renderToStaticMarkup } from "react-dom/server";
import { Temporal } from "temporal-polyfill";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

import { NoDataError } from "@/sdk/apps/errors";
import { AppContext } from "@/sdk/shared/AppContext";
import { service as algorithms } from "@/services/algorithms/service";
import { service as cycles } from "@/services/cycles/service";
import { service as store } from "@/services/store/service";
import { startTranslations } from "@/translations/i18n";

import { PhaseInfoApp } from "./App";

const render = () => {
  return renderToStaticMarkup(
    <AppContext.Provider
      value={{ id: "test", source: "internal", permissions: [] }}
    >
      <PhaseInfoApp />
    </AppContext.Provider>,
  );
};

const iso = (date: Temporal.PlainDate) => {
  return new Date(`${date.toString()}T12:00:00`).toISOString();
};

beforeAll(async () => {
  await startTranslations();
  await algorithms.register(
    {
      manifest_version: 1,
      id: "a",
      name: "a",
      version: "1.0.0",
      source: "internal",
      permissions: [],
      type: "menstruation",
    },
    { run: () => ({ days: [] }) },
  );
});

afterEach(async () => {
  await cycles.update(() => {
    return [];
  });
  await store.update((config) => {
    return { ...config, predictions: {} };
  });
});

describe("PhaseInfoApp", () => {
  it("has no data before the first period is logged", () => {
    expect(render).toThrow(NoDataError);
  });

  it("shows the phase of a logged cycle", async () => {
    await cycles.update(() => {
      return [
        {
          start_date: new Date("2020-01-01T12:00:00").toISOString(),
          period_length: 5,
        },
      ];
    });

    const html = render();

    expect(html).toContain("Follicular phase");
  });

  it("says the phases end and start any time soon when the period is due today", async () => {
    const today = Temporal.Now.plainDateISO();
    await cycles.update(() => {
      return [
        { start_date: iso(today.subtract({ days: 28 })), period_length: 5 },
      ];
    });
    await store.update((config) => {
      return {
        ...config,
        predictions: {
          menstruation: { algorithm_id: "a", days: [{ date: iso(today) }] },
        },
      };
    });

    const html = render();

    expect(html).toContain("Luteal phase");
    expect(html).toContain("ends any time soon");
    expect(html).not.toContain("in 0 days");
    expect(html).toContain(">any time soon<");
  });

  it("counts only the menstrual phase when the period is late", async () => {
    const today = Temporal.Now.plainDateISO();
    await cycles.update(() => {
      return [
        { start_date: iso(today.subtract({ days: 29 })), period_length: 5 },
      ];
    });
    await store.update((config) => {
      return {
        ...config,
        predictions: {
          menstruation: {
            algorithm_id: "a",
            days: [{ date: iso(today.subtract({ days: 1 })) }],
          },
        },
      };
    });

    const html = render();

    expect(html).toContain("delay 1 day");
    expect(html).toContain(">any time soon<");
    expect(html).toContain(">will be estimated<");
    expect(html).not.toMatch(/>in \d+ days?</);
  });
});
