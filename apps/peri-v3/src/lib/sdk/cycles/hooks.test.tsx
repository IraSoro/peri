import { renderToStaticMarkup } from "react-dom/server";
import { Temporal } from "temporal-polyfill";
import { beforeAll, describe, expect, it } from "vitest";
import { service as store } from "@/services/store/service";
import {
  InternalOnlyError,
  OutsideAppError,
  PermissionError,
} from "../apps/errors";
import { useCycles } from "./hooks";
import { AppContext } from "../shared/AppContext";
import type { AppContextValue } from "../shared/AppContext";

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
const internal: AppContextValue = {
  id: "test",
  source: "internal",
  permissions: [],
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

describe("useCycles", () => {
  it("returns the cycles to a community app with cycles:read", () => {
    expect(render(Cycles, community("cycles:read"))).toBe("<p>1</p>");
  });

  it("returns the cycles to an internal app without permissions", () => {
    expect(render(Cycles, internal)).toBe("<p>1</p>");
  });

  it("follows the store", async () => {
    await store.update((config) => {
      return { ...config, cycles: [] };
    });

    expect(render(Cycles, internal)).toBe("<p>0</p>");
  });
});

describe("permission checks", () => {
  it("throws PermissionError for a community app without the scope", () => {
    expect(() => {
      render(Cycles, community("predictions:read"));
    }).toThrow(new PermissionError("cycles:read"));
  });

  it("throws OutsideAppError outside of a app", () => {
    expect(() => {
      renderToStaticMarkup(<Cycles />);
    }).toThrow(OutsideAppError);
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

  it("writes through for an internal app", async () => {
    render(Grab, internal);

    const res = await update(() => {
      return [period()];
    });

    expect(res).toEqual({ ok: true });
    expect(store.get().cycles[0]?.period_length).toBe(4);
  });

  it("throws InternalOnlyError when a community app calls it", () => {
    render(Grab, community("cycles:read"));

    expect(() => {
      void update(() => {
        return [period()];
      });
    }).toThrow(new InternalOnlyError("edit cycles"));
  });
});
