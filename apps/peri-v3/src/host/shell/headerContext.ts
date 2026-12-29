// NOTE: Apart from the header, so `host/hooks` can read this context: the
// header leads back to those hooks through the settings, and such a loop breaks
// hot reload
import { createContext, useContext } from "react";

import { OutsideProviderError } from "./errors";

type HeaderContextProps = {
  showMenuButton: boolean;
};

export const HeaderContext = createContext<HeaderContextProps | null>(null);

export function useHeaderContext() {
  const context = useContext(HeaderContext);

  if (!context) {
    throw new OutsideProviderError("useHeaderContext", "HeaderProvider");
  }

  return context;
}
