import { useEffect, useId } from "react";
import { useFooterContext } from "@/components/layouts/Footer";
import { useHeaderContext } from "@/components/layouts/Header";
import { usePagerContext } from "@/components/layouts/PagerProvider";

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
