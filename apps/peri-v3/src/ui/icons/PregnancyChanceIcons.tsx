import { type ComponentProps, useId } from "react";

import { cn } from "@/utils/cn";

/** A circle with a wavy fill at the bottom, for a low chance. Colored with `fill-*` and `stroke-*` classes */
export const ChanceLowIcon = ({
  className,
  ...props
}: ComponentProps<"svg">) => {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-4 md:size-5", className)}
      {...props}
    >
      <clipPath id={clipId}>
        <circle cx="12" cy="12" r="9" />
      </clipPath>
      <path
        stroke="none"
        clipPath={`url(#${clipId})`}
        d="M0,18 Q6,16 12,18 T24,18 T36,18 T48,18 V30 H0 Z"
      />
      <circle cx="12" cy="12" r="10" fill="none" strokeWidth="2" />
    </svg>
  );
};

/** A circle with a wavy fill up to the top, for a high chance. Colored with `fill-*` and `stroke-*` classes */
export const ChanceHighIcon = ({
  className,
  ...props
}: ComponentProps<"svg">) => {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-4 md:size-5", className)}
      {...props}
    >
      <clipPath id={clipId}>
        <circle cx="12" cy="12" r="9" />
      </clipPath>
      <path
        stroke="none"
        clipPath={`url(#${clipId})`}
        d="M0,6 Q6,4 12,6 T24,6 T36,6 T48,6 V30 H0 Z"
      />
      <circle cx="12" cy="12" r="10" fill="none" strokeWidth="2" />
    </svg>
  );
};
