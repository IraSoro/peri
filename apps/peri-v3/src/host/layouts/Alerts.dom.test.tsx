// @vitest-environment jsdom
import { act, cleanup, fireEvent, render } from "@testing-library/react";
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
  it("closes an alert without actions after a few seconds", () => {
    vi.useFakeTimers();
    const { view, show } = mount();
    show(base);

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(view.queryByText("Hello")).toBeNull();
  });

  it("keeps an alert with actions until one is pressed, then closes it", () => {
    vi.useFakeTimers();
    const onClick = vi.fn();
    const { view, show } = mount();
    show({ ...base, actions: [{ label: "Skip", onClick }] });

    act(() => {
      vi.advanceTimersByTime(60000);
    });
    expect(view.getByText("Hello")).toBeTruthy();

    fireEvent.click(view.getByText("Skip"));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(view.queryByText("Hello")).toBeNull();
  });
});
