import { useId } from "react";

import { cn } from "@/utils/cn";

const BORDER_BACK_MS = 250;

type EditBorderProps = {
  drawn: boolean;
  drawMs: number;
};

export const EditBorder = ({ drawn, drawMs }: EditBorderProps) => {
  const gradientId = useId();
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)]"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop
            offset="0"
            style={{ stopColor: "var(--color-gradient-step-2)" }}
          />
          <stop
            offset="1"
            style={{ stopColor: "var(--color-gradient-step-8)" }}
          />
        </linearGradient>
      </defs>
      <rect
        className={cn(
          "fill-none stroke-1 transition-opacity [rx:11.5px] md:[rx:15.5px]",
          drawn ? "ease-in" : "ease-out",
        )}
        style={{
          stroke: `url(#${gradientId})`,
          opacity: drawn ? 1 : 0,
          transitionDuration: `${drawn ? drawMs : BORDER_BACK_MS}ms`,
          x: 0.5,
          y: 0.5,
          width: "calc(100% - 1px)",
          height: "calc(100% - 1px)",
        }}
      />
    </svg>
  );
};
