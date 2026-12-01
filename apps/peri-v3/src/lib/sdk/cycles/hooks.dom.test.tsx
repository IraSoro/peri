// @vitest-environment jsdom
import type { ReactNode } from "react";
import { Temporal } from "temporal-polyfill";
import { act, cleanup, render, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { service as cycles } from "@/services/cycles/service";
import { useCycles } from "./hooks";
import { AppContext } from "../shared/AppContext";
import type { AppContextValue } from "../shared/AppContext";

const JAN = { start_date: "2025-01-01T00:00:00.000Z", period_length: 5 };

const community = (...permissions: string[]): AppContextValue => {
  return { id: "test", source: "community", permissions };
};

const internal: AppContextValue = {
  id: "test",
  source: "internal",
  permissions: [],
};

function mount(access: AppContextValue) {
  const App = () => {
    return <p data-testid="out">{useCycles()[0].length}</p>;
  };
  return render(
    <AppContext.Provider value={access}>
      <App />
    </AppContext.Provider>,
  );
}

const asInternal = ({ children }: { children: ReactNode }) => {
  return <AppContext.Provider value={internal}>{children}</AppContext.Provider>;
};

afterEach(async () => {
  cleanup();
  vi.unstubAllEnvs();
  await cycles.update(() => {
    return [];
  });
});

describe("useCycles in a mounted app", () => {
  it("re-renders when the cycles change", async () => {
    const view = mount(community("cycles:read"));
    expect(view.getByTestId("out").textContent).toBe("0");

    await act(async () => {
      await cycles.update(() => {
        return [JAN];
      });
    });

    expect(view.getByTestId("out").textContent).toBe("1");
  });
});

describe("cycle hooks", () => {
  it("read local dates and keep the timestamp of an unchanged period", async () => {
    vi.stubEnv("TZ", "Asia/Dubai");
    // Jan 2 00:30 in UTC+4
    const saved = "2025-01-01T20:30:00.000Z";
    await cycles.update(() => {
      return [{ start_date: saved, period_length: 5 }];
    });
    const { result } = renderHook(
      () => {
        const [list, update] = useCycles();
        return { cycles: list, update };
      },
      { wrapper: asInternal },
    );
    expect(result.current.cycles[0]?.start.toString()).toBe("2025-01-02");

    await act(async () => {
      await result.current.update((periods) => {
        const start = Temporal.PlainDate.from("2025-01-30");
        return [...periods, { start, length: 4 }];
      });
    });

    expect(cycles.get()[0]?.start_date).toBe(saved);
    expect(result.current.cycles[0]?.length).toBe(28);
    expect(result.current.cycles[1]?.start.toString()).toBe("2025-01-30");
  });
});
