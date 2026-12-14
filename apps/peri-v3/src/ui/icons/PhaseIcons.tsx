import { type ComponentProps, useId } from "react";

import { cn } from "@/utils/cn";

// The inside of the circle is cut into four diagonal bands like the logo, one
// for each phase in the order of the cycle. The circle is filled from the first
// band up to the band of the current phase. It is drawn like the chance icons
const BAND_HEIGHT = 4.5;

const BandIcon = ({
  band,
  className,
  ...props
}: { band: number } & ComponentProps<"svg">) => {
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
      <g clipPath={`url(#${clipId})`}>
        <rect
          stroke="none"
          transform="rotate(-45 12 12)"
          x="0"
          y="3"
          width="24"
          height={(band + 1) * BAND_HEIGHT}
        />
      </g>
      <circle cx="12" cy="12" r="10" fill="none" strokeWidth="2" />
    </svg>
  );
};

/** A circle filled up to the first diagonal band. Colored with `fill-*` and `stroke-*` classes */
export const PhaseMenstrualIcon = (props: ComponentProps<"svg">) => {
  return <BandIcon band={0} {...props} />;
};

/** A circle filled up to the second diagonal band. Colored with `fill-*` and `stroke-*` classes */
export const PhaseFollicularIcon = (props: ComponentProps<"svg">) => {
  return <BandIcon band={1} {...props} />;
};

/** A circle filled up to the third diagonal band. Colored with `fill-*` and `stroke-*` classes */
export const PhaseOvulationIcon = (props: ComponentProps<"svg">) => {
  return <BandIcon band={2} {...props} />;
};

/** A circle filled up to the fourth diagonal band, so all of it. Colored with `fill-*` and `stroke-*` classes */
export const PhaseLutealIcon = (props: ComponentProps<"svg">) => {
  return <BandIcon band={3} {...props} />;
};
