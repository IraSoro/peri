import { useCallback, useEffect, useId, useMemo, useRef } from "react";

import type { AlertInput } from "@/host/shell/Alerts";
import { useAlertsContext } from "@/host/shell/Alerts";
import { useFooterContext } from "@/host/shell/Footer";
import { useHeaderContext } from "@/host/shell/headerContext";
import { usePagerContext } from "@/host/shell/Pager";
import type { HostData, PageConfig, Settings } from "@/host/types";
import { useStoreSelector } from "@/sdk/shared/useStoreSelector";
import { service as store } from "@/services/store/service";
import { toLanguageCode } from "@/translations/i18n";

/** The data of the host and the function that changes a part of it */
const useHostData = (): [
  HostData,
  (change: (data: HostData) => HostData) => void,
] => {
  const data = useStoreSelector((config): HostData => {
    return config.host.data;
  });
  const save = useCallback((change: (data: HostData) => HostData) => {
    void store.update((config) => {
      const current: HostData = config.host.data;
      return {
        ...config,
        host: { ...config.host, data: { ...current, ...change(current) } },
      };
    });
  }, []);

  return [data, save];
};

/** The list of pages from the config */
export const usePages = (): PageConfig[] => {
  const [data] = useHostData();
  return data.pages ?? [];
};

/** Tells whether the user has finished the first setup of the app */
export const useAppConfigured = (): boolean => {
  return useStoreSelector((config) => {
    return config.cycles.length > 0;
  });
};

/** Tells whether the first run is finished, and finishes it */
export const useAppInitialized = (): [boolean, () => void] => {
  const [data, save] = useHostData();
  const setInitialized = useCallback(() => {
    save(() => {
      return { initialized: true };
    });
  }, [save]);

  return [data.initialized === true, setInitialized];
};

/** The settings of the app, with the defaults, and the function that changes them */
export const useSettings = (): [
  Settings,
  (patch: Partial<Settings>) => void,
] => {
  const [data, save] = useHostData();
  const setSettings = useCallback(
    (patch: Partial<Settings>) => {
      save((current) => {
        return { settings: { ...current.settings, ...patch } };
      });
    },
    [save],
  );

  const language =
    data.settings?.language ?? toLanguageCode(navigator.language);

  return [{ ...data.settings, language }, setSettings];
};

/**
 * Shows an alert at the bottom of the app, `show` returns an id for `dismiss`.
 * The alert closes by itself after a few seconds
 */
export function useAlert(): {
  show: (alert: AlertInput) => number;
  dismiss: (id: number) => void;
} {
  const { showAlert, dismissAlert } = useAlertsContext();
  return { show: showAlert, dismiss: dismissAlert };
}

// Resolves after the browser has painted what React just rendered
const nextPaint = () => {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      setTimeout(resolve, 0);
    });
  });
};

/**
 * Shows and hides the footer loader of the component, it is hidden when the
 * component unmounts. `show` resolves once the message is painted, so work
 * that blocks the thread can start after it
 * without hiding the message
 */
export function useLoader() {
  const { showLoader, hideLoader } = useFooterContext();
  const id = useId();

  const show = useCallback(
    async (message: string) => {
      showLoader(id, message);
      await nextPaint();
    },
    [id, showLoader],
  );
  const hide = useCallback(() => {
    hideLoader(id);
  }, [id, hideLoader]);

  useEffect(() => {
    return hide;
  }, [hide]);

  return useMemo(() => {
    return { show, hide };
  }, [show, hide]);
}

/**
 * Returns a function that shows the loader with a message for `ms` after it is
 * painted. It resolves when the message is
 * on the screen
 */
export function useTimedLoader(ms = 0.5 * 1000) {
  const loader = useLoader();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    return () => {
      clearTimeout(timer.current);
    };
  }, []);

  return useCallback(
    async (message: string) => {
      clearTimeout(timer.current);
      await loader.show(message);
      timer.current = setTimeout(loader.hide, ms);
    },
    [loader, ms],
  );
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

/** Blocks the swipe to the previous page while `blocked` is true */
export function useBlockPrevPage(blocked: boolean) {
  const { setBlockPrev } = usePagerContext();

  useEffect(() => {
    if (!blocked) {
      return;
    }

    setBlockPrev(true);
    return () => setBlockPrev(false);
  }, [blocked, setBlockPrev]);
}
