import { renderToStaticMarkup } from "react-dom/server";
import { Temporal } from "temporal-polyfill";
import { beforeAll, describe, expect, it } from "vitest";

import { service as store } from "@/services/store/service";

import { InternalOnlyError, PermissionError } from "../apps/errors";
import type { AppContextValue } from "../shared/AppContext";
import { AppContext } from "../shared/AppContext";

import { useCycles } from "./hooks";

function Cycles() {
  const [cycles] = useCycles();
  return <p>{cycles.length}</p>;
}

function render(
  component: () => React.JSX.Element,
  access: AppContextValue,
): string {
  const Component = component;
  return renderToStaticMarkup(
    <AppContext.Provider value={access}>
      <Component />
    </AppContext.Provider>,
  );
}

const community = (...permissions: string[]): AppContextValue => {
  return { id: "test", source: "community", permissions };
};

beforeAll(async () => {
  await store.update((config) => {
    return {
      ...config,
      cycles: [
        {
          start_date: "2025-01-01T00:00:00.000Z",
          end_date: null,
          period_length: 5,
          cycle_length: null,
        },
      ],
    };
  });
});

describe("permission checks", () => {
  it("gives the cycles only to a community app with cycles:read", () => {
    expect(render(Cycles, community("cycles:read"))).toBe("<p>1</p>");
    expect(() => {
      render(Cycles, community("predictions:read"));
    }).toThrow(new PermissionError("cycles:read"));
  });
});

describe("useCycles update", () => {
  let update: ReturnType<typeof useCycles>[1];

  function Grab() {
    [, update] = useCycles();
    return <p />;
  }

  const period = () => {
    return { start: Temporal.PlainDate.from("2025-02-01"), length: 4 };
  };

  it("throws InternalOnlyError when a community app calls it", () => {
    render(Grab, community("cycles:read"));

    expect(() => {
      void update(() => {
        return [period()];
      });
    }).toThrow(new InternalOnlyError("edit cycles"));
  });
});
