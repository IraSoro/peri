// @vitest-environment jsdom
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { AlertInput } from "./Alerts";
import { AlertProvider, AlertStack, useAlertsContext } from "./Alerts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

type Handle = ReturnType<typeof useAlertsContext>;

function mount() {
  const handle = {} as { current: Handle };
  const Grab = () => {
    handle.current = useAlertsContext();
    return null;
  };
  const view = render(
    <AlertProvider>
      <Grab />
      <AlertStack />
    </AlertProvider>,
  );
  const show = (alert: AlertInput) => {
    let id = -1;
    act(() => {
      id = handle.current.showAlert(alert);
    });
    return id;
  };
  return { view, handle, show };
}

const base = { type: "info", title: "Hello", message: "Some message" } as const;

describe("AlertStack", () => {
  it("closes an alert after a few seconds", () => {
    vi.useFakeTimers();
    const { view, show } = mount();
    show(base);

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    // The fade-out
    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(view.queryByText("Hello")).toBeNull();
  });
});
