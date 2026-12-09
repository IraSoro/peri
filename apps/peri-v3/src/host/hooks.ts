import { useCallback, useEffect, useId } from "react";

import type { AlertInput } from "@/host/layouts/Alerts";
import { useAlertsContext } from "@/host/layouts/Alerts";
import { useFooterContext } from "@/host/layouts/Footer";
import { useHeaderContext } from "@/host/layouts/Header";
import { usePagerContext } from "@/host/layouts/PagerProvider";
import { useStoreSelector } from "@/sdk/shared/useStoreSelector";
import { service as core } from "@/services/core/service";
import type { CoreData, PageConfig } from "@/services/store/types";

/** The list of pages from the config */
export const usePages = (): PageConfig[] => {
  return useStoreSelector((config) => {
    const data: CoreData = config.core.data;
    return data.pages ?? [];
  });
};

/** Tells whether the user has finished the first setup of the app */
export const useAppConfigured = (): boolean => {
  return useStoreSelector((config) => {
    return config.cycles.length > 0;
  });
};

/** Tells whether the first run is finished, and finishes it */
export const useAppInitialized = (): [boolean, () => void] => {
  const initialized = useStoreSelector((config) => {
    const data: CoreData = config.core.data;
    return data.initialized === true;
  });
  const setInitialized = useCallback(() => {
    void core.setInitialized();
  }, []);

  return [initialized, setInitialized];
};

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

/** Blocks the swipe to the next page while `blocked` is true */
export function useBlockNextPage(blocked: boolean) {
  const { setBlockNext } = usePagerContext();

  useEffect(() => {
    if (!blocked) {
      return;
    }

    setBlockNext(true);
    return () => setBlockNext(false);
  }, [blocked, setBlockNext]);
}
