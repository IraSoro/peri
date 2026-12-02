import { useEffect, useId } from "react";

import type { AlertInput } from "@/host/layouts/Alerts";
import { useAlertsContext } from "@/host/layouts/Alerts";
import { useFooterContext } from "@/host/layouts/Footer";
import { useHeaderContext } from "@/host/layouts/Header";
import { usePagerContext } from "@/host/layouts/PagerProvider";

/**
 * Shows an alert at the bottom of the app, `show` returns an id for `dismiss`.
 * An alert without actions closes by itself after a few seconds
 */
export function useAlert(): {
  show: (alert: AlertInput) => number;
  dismiss: (id: number) => void;
} {
  const { showAlert, dismissAlert } = useAlertsContext();
  return { show: showAlert, dismiss: dismissAlert };
}

/** Shows the footer loader with `message` while `show` is true and the component is mounted */
export function useShowFooterLoader(show: boolean, message: string) {
  const { showLoader, hideLoader } = useFooterContext();
  const id = useId();

  useEffect(() => {
    if (!show) {
      hideLoader(id);
      return;
    }

    showLoader(id, message);
    return () => hideLoader(id);
  }, [show, message, id, showLoader, hideLoader]);
}

/** Hides the header menu button while `hidden` is true and the component is mounted */
export function useHideHeaderMenuButton(hidden: boolean) {
  const { setMenuButtonVisible, clearMenuButtonVisible } = useHeaderContext();
  const id = useId();

  useEffect(() => {
    if (!hidden) {
      clearMenuButtonVisible(id);
      return;
    }

    setMenuButtonVisible(id, false);
    return () => clearMenuButtonVisible(id);
  }, [hidden, id, setMenuButtonVisible, clearMenuButtonVisible]);
}

/** Id of the page the pager shows now */
export const useActivePageId = (): string => {
  return usePagerContext().activePageId;
};
