import { ChevronsDown, ChevronsUp, type LucideIcon } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useTranslation } from "@/translations/i18n";
import { Loader } from "@/ui/Loader";
import { cn } from "@/utils/cn";

import { OutsideProviderError } from "./errors";
import { usePagerContext } from "./Pager";

type LoaderEntry = {
  id: string;
  message: string;
};

type FooterContextProps = {
  loaderMessage: string | null;
  showLoader: (id: string, message: string) => void;
  hideLoader: (id: string) => void;
};

const FooterContext = createContext<FooterContextProps | null>(null);

export function useFooterContext() {
  const context = useContext(FooterContext);

  if (!context) {
    throw new OutsideProviderError("useFooterContext", "FooterProvider");
  }

  return context;
}

type FooterProviderProps = {
  children: React.ReactNode;
};

export const FooterProvider = ({ children }: FooterProviderProps) => {
  const [loaderEntries, setLoaderEntries] = useState<LoaderEntry[]>([]);

  const showLoader = useCallback((id: string, message: string) => {
    setLoaderEntries((prev) => [
      ...prev.filter((entry) => entry.id !== id),
      { id, message },
    ]);
  }, []);

  const hideLoader = useCallback((id: string) => {
    setLoaderEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const loaderMessage =
    loaderEntries.length > 0
      ? loaderEntries[loaderEntries.length - 1].message
      : null;

  const value = useMemo(
    () => ({ loaderMessage, showLoader, hideLoader }),
    [loaderMessage, showLoader, hideLoader],
  );

  return <FooterContext value={value}>{children}</FooterContext>;
};

// How long the hint stays bright before it calms down
const HINT_CALM_MS = 2 * 1000;

type HintLineProps = {
  shown: boolean;
  Icon: LucideIcon;
  text: string;
};

/** A hint that is bright when it appears, then fades to a quiet color */
const HintLine = ({ shown, Icon, text }: HintLineProps) => {
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    if (!shown) {
      return;
    }

    const timeout = setTimeout(() => {
      setCalm(true);
    }, HINT_CALM_MS);
    return () => {
      clearTimeout(timeout);
      setCalm(false);
    };
  }, [shown]);

  return (
    <div
      aria-hidden={!shown}
      className={cn(
        "flex items-center gap-1 transition-[opacity,height] duration-300",
        shown ? "h-4 opacity-100 md:h-5" : "h-0 opacity-0",
      )}
    >
      <div
        className={cn(
          "lg:text-md flex items-center gap-1 text-sm transition-colors duration-1000 md:text-base",
          calm ? "text-base-disabled" : "text-base-primary",
        )}
      >
        <Icon className="size-3.5 md:size-4 lg:size-5" />
        {text}
      </div>
    </div>
  );
};

/**
 * Tells where to swipe: to continue while there is a next page, to return
 * only on the last one. Nothing is shown while a page blocks the swipe forward
 */
const SwipeHint = () => {
  const { t } = useTranslation();
  const { canGoNext, canGoPrev, nextBlocked } = usePagerContext();

  return (
    <div className="flex flex-col items-center text-xs md:text-sm">
      <HintLine
        shown={canGoPrev && !canGoNext && !nextBlocked}
        Icon={ChevronsDown}
        text={t("footer.swipeToReturn")}
      />
      <HintLine
        shown={canGoNext && !nextBlocked}
        Icon={ChevronsUp}
        text={t("footer.swipeToContinue")}
      />
    </div>
  );
};

export const Footer = () => {
  const { loaderMessage } = useFooterContext();
  // NOTE: The message that is drawn stays until the fade-out ends
  const [drawn, setDrawn] = useState<string | null>(null);
  const visible = Boolean(loaderMessage);

  if (loaderMessage && loaderMessage !== drawn) {
    setDrawn(loaderMessage);
  }

  return (
    <div className="pointer-events-none absolute bottom-0 z-20 flex min-h-10 w-full items-center justify-center md:min-h-14">
      {/* Blurs the page under the bar, the blur fades out upwards */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 mask-t-from-60% backdrop-blur-[1px]"
      />
      {/* The loader and the hint share the place, the loader wins */}
      <div className="grid size-full place-items-center">
        <div
          aria-hidden={!visible}
          className={cn(
            "col-start-1 row-start-1 transition-opacity duration-500 ease-in-out",
            visible ? "opacity-100" : "opacity-0",
          )}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && !visible) {
              setDrawn(null);
            }
          }}
        >
          {drawn && <Loader message={drawn} />}
        </div>
        <div
          aria-hidden={visible}
          className={cn(
            "col-start-1 row-start-1 transition-opacity duration-500 ease-in-out",
            visible ? "opacity-0" : "opacity-100",
          )}
        >
          <SwipeHint />
        </div>
      </div>
    </div>
  );
};
