import { useMemo } from "react";

import { useAppInitialized } from "@/host/hooks";

import { HeaderContext, useHeaderContext } from "./headerContext";
import { Settings } from "./Settings";

type HeaderProviderProps = {
  children: React.ReactNode;
};

export const HeaderProvider = ({ children }: HeaderProviderProps) => {
  const [showMenuButton] = useAppInitialized();

  const value = useMemo(() => ({ showMenuButton }), [showMenuButton]);

  return <HeaderContext value={value}>{children}</HeaderContext>;
};

export const Header = () => {
  const { showMenuButton } = useHeaderContext();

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
