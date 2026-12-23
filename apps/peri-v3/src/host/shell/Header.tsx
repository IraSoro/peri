import { useCallback, useMemo, useState } from "react";

import { HeaderContext, useHeaderContext } from "./headerContext";
import { Settings } from "./Settings";

type MenuButtonEntry = {
  id: string;
  visible: boolean;
};

type HeaderProviderProps = {
  children: React.ReactNode;
};

export const HeaderProvider = ({ children }: HeaderProviderProps) => {
  const [menuButtonEntries, setMenuButtonEntries] = useState<MenuButtonEntry[]>(
    [],
  );

  const setMenuButtonVisible = useCallback((id: string, visible: boolean) => {
    setMenuButtonEntries((prev) => [
      ...prev.filter((entry) => entry.id !== id),
      { id, visible },
    ]);
  }, []);

  const clearMenuButtonVisible = useCallback((id: string) => {
    setMenuButtonEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const showMenuButton =
    menuButtonEntries.length > 0
      ? menuButtonEntries[menuButtonEntries.length - 1].visible
      : true;

  const value = useMemo(
    () => ({ showMenuButton, setMenuButtonVisible, clearMenuButtonVisible }),
    [showMenuButton, setMenuButtonVisible, clearMenuButtonVisible],
  );

  return <HeaderContext value={value}>{children}</HeaderContext>;
};

export const Header = () => {
  const { showMenuButton } = useHeaderContext();

  if (!showMenuButton) {
    return null;
  }

  return (
    <div className="absolute top-0 z-20 flex min-h-10 w-full items-center justify-center md:min-h-14">
      {/* Blurs the page under the bar, the blur fades out downwards */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 mask-b-from-60% backdrop-blur-[1px]"
      />
      {/* Left block */}
      <div className="flex h-full items-center justify-center gap-x-2 ps-3">
        {showMenuButton && <Settings />}
      </div>
      {/* Center block */}
      <div className="flex size-full items-center justify-center gap-x-2" />
      {/* Right block */}
      <div className="flex h-full items-center justify-center gap-x-2 pe-3" />
    </div>
  );
};
