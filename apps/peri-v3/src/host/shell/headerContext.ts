// NOTE: Apart from the header: `host/hooks.ts` reads this context, and the
// header leads back to those hooks through the settings. That loop breaks hot
// reload
import { createContext, useContext } from "react";

import { OutsideProviderError } from "./errors";

type HeaderContextProps = {
  showMenuButton: boolean;
  setMenuButtonVisible: (id: string, visible: boolean) => void;
  clearMenuButtonVisible: (id: string) => void;
};

export const HeaderContext = createContext<HeaderContextProps | null>(null);

export function useHeaderContext() {
  const context = useContext(HeaderContext);

  if (!context) {
    throw new OutsideProviderError("useHeaderContext", "HeaderProvider");
  }

  return context;
}
