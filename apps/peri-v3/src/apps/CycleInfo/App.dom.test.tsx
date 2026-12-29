// @vitest-environment jsdom
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { Temporal } from "temporal-polyfill";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

import { AppContext } from "@/sdk/shared/AppContext";
import { service as cycles } from "@/services/cycles/service";
import { startTranslations } from "@/translations/i18n";

import { CycleInfoApp } from "./App";

const iso = (date: Temporal.PlainDate) => {
  return new Date(`${date.toString()}T12:00:00`).toISOString();
};

function view() {
  return render(
    <AppContext.Provider
      value={{ id: "test", source: "internal", permissions: [] }}
    >
      <CycleInfoApp />
    </AppContext.Provider>,
  );
}

async function log(...daysAgo: number[]) {
  const today = Temporal.Now.plainDateISO();
  await act(async () => {
    await cycles.update(() => {
      return daysAgo.map((days) => {
        return { start_date: iso(today.subtract({ days })), period_length: 5 };
      });
    });
  });
}

beforeAll(startTranslations);

afterEach(async () => {
  cleanup();
  await cycles.update(() => {
    return [];
  });
});

describe("Statistics", () => {
  it("is hidden while there is only the current cycle", async () => {
    await log(2);

    expect(view().queryByText("Statistics")).toBeNull();
  });

  it("opens the previous cycles, without the current one", async () => {
    await log(30, 2);
    const screen = view();

    fireEvent.click(screen.getByRole("button", { name: "Statistics" }));

    expect(await screen.findByText("Cycle lasted 28 days")).toBeTruthy();
    expect(screen.getAllByText("Cycle lasted 28 days")).toHaveLength(1);
  });
});
