import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { Loader } from "@/ui/Loader";
import { cn } from "@/utils/cn";

import { OutsideProviderError } from "./errors";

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

export const Footer = () => {
  const { loaderMessage } = useFooterContext();
  // NOTE: The message that is drawn stays until the fade-out ends
  const [drawn, setDrawn] = useState<string | null>(null);
  const visible = Boolean(loaderMessage);

  if (loaderMessage && loaderMessage !== drawn) {
    setDrawn(loaderMessage);
  }

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "bg-base-bg absolute bottom-0 z-20 flex min-h-10 w-full items-center justify-center transition-opacity duration-500 ease-in-out md:min-h-14",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && !visible) {
          setDrawn(null);
        }
      }}
    >
      {/* Left block */}
      <div className="flex h-full items-center justify-center gap-x-2 ps-3" />
      {/* Center block */}
      <div className="flex size-full items-center justify-center gap-x-2">
        {drawn && <Loader message={drawn} />}
      </div>
      {/* Right block */}
      <div className="flex h-full items-center justify-center gap-x-2 pe-3" />
    </div>
  );
};
