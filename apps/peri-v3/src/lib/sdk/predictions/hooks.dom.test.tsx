// @vitest-environment jsdom
import type { ReactNode } from "react";
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { service as core } from "@/services/core/service";
import { service as cycles } from "@/services/cycles/service";
import { useCycles } from "@/lib/sdk/cycles/hooks";
import { useCyclePhases } from "./hooks";
import { AppContext } from "../shared/AppContext";
import type { AppContextValue } from "../shared/AppContext";

const internal: AppContextValue = {
  id: "test",
  source: "internal",
  permissions: [],
};

const asInternal = ({ children }: { children: ReactNode }) => {
  return <AppContext.Provider value={internal}>{children}</AppContext.Provider>;
};

afterEach(async () => {
  cleanup();
  await cycles.update(() => {
    return [];
  });
});

describe("useCyclePhases", () => {
  it("asks the algorithm about a finished cycle with its history", async () => {
    let seen: number | undefined;
    await core.registerAlgorithm(
      {
        manifest_version: 1,
        id: "test.ovulation",
        name: "test",
        version: "1.0.0",
        source: "internal",
        permissions: [],
        type: "ovulation",
      },
      {
        run: ({ cycles: history }) => {
          seen = history.length;
          return {
            days: [{ date: new Date("2025-01-15T12:00:00").toISOString() }],
          };
        },
      },
    );
    await core.setActiveAlgorithm("ovulation", "test.ovulation");
    await cycles.update(() => {
      return [
        {
          start_date: new Date("2025-01-01T12:00:00").toISOString(),
          period_length: 5,
        },
        {
          start_date: new Date("2025-02-01T12:00:00").toISOString(),
          period_length: 5,
        },
      ];
    });

    const { result } = renderHook(
      () => {
        const [logged] = useCycles();
        return useCyclePhases(logged[0]);
      },
      { wrapper: asInternal },
    );
    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current).toHaveLength(31);
    expect(result.current[14]).toBe("ovulation");
    expect(seen).toBe(1);
    await core.unregisterAlgorithm("test.ovulation");
  });
});
