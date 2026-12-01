// @vitest-environment jsdom
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { service as store } from "@/services/store/service";
import { useAppData } from "./hooks";
import { AppContext } from "../shared/AppContext";
import type { AppContextValue } from "../shared/AppContext";

const internal: AppContextValue = {
  id: "test",
  source: "internal",
  permissions: [],
};

afterEach(() => {
  cleanup();
});

describe("useAppData", () => {
  const manifest = {
    manifest_version: 1 as const,
    id: "test",
    name: "test",
    version: "1.0.0",
    source: "internal" as const,
    permissions: [],
  };

  const setData = async (data: Record<string, unknown>) => {
    await store.update((config) => {
      return { ...config, apps: [{ manifest, data }] };
    });
  };

  afterEach(async () => {
    await store.update((config) => {
      return { ...config, apps: [] };
    });
  });

  function mountData(access: AppContextValue) {
    const handle: { update?: ReturnType<typeof useAppData>[1] } = {};
    const App = () => {
      const [data, update] = useAppData();
      handle.update = update;
      return <p data-testid="out">{JSON.stringify(data)}</p>;
    };
    const view = render(
      <AppContext.Provider value={access}>
        <App />
      </AppContext.Provider>,
    );
    return { view, handle };
  }

  it("gives the data of the app itself", async () => {
    await setData({ color: "red" });
    const { view } = mountData(internal);
    expect(view.getByTestId("out").textContent).toBe('{"color":"red"}');
  });

  it("gives an empty object for an app that is not stored", () => {
    const { view } = mountData({ ...internal, id: "unknown" });
    expect(view.getByTestId("out").textContent).toBe("{}");
  });

  it("writes the data of the app and re-renders", async () => {
    await setData({});
    const { view, handle } = mountData(internal);
    await act(async () => {
      await handle.update?.((data) => {
        return { ...data, color: "blue" };
      });
    });
    expect(view.getByTestId("out").textContent).toBe('{"color":"blue"}');
  });
});
