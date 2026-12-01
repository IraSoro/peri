import { Info } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils/cn";
import { IconButton } from "@/components/ui/IconButton";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";
import type { Phase } from "@/lib/sdk/predictions/types";

export const PeriodInfo = ({ phase }: { phase: Phase }) => {
  const highChance = phase === "ovulation";
  return (
    <div className="flex items-center gap-3 md:gap-4">
      <PeriodInfoIndicator
        label={phase}
        color={phase}
        info="Current phase of the cycle"
      />
      <PeriodInfoIndicator
        label={highChance ? "High" : "Low"}
        color={highChance ? "pregnancyHigh" : "pregnancyLow"}
        info="Chance of getting pregnant"
      />
    </div>
  );
};

const periodInfoIndicatorVariants = cva("", {
  variants: {
    color: {
      follicular: "bg-follicular-primary",
      menstrual: "bg-menstrual-primary",
      ovulation: "bg-ovulation-primary",
      luteal: "bg-luteal-primary",
      pregnancyLow: "bg-pregnancyLow-primary",
      pregnancyHigh: "bg-pregnancyHigh-primary",
    },
  },
});

type PeriodInfoIndicatorProps = {
  label: string;
  info: string;
} & VariantProps<typeof periodInfoIndicatorVariants>;

const PeriodInfoIndicator = ({
  label,
  color,
  info,
}: PeriodInfoIndicatorProps) => {
  return (
    <div className="flex gap-0.5 md:gap-1">
      <div className="flex items-center gap-1 md:gap-2">
        <div
          className={cn(
            "size-3 rounded-full md:size-4",
            periodInfoIndicatorVariants({ color }),
          )}
        />
        <Typography size={2} className="capitalize">
          {label}
        </Typography>
      </div>
      <Popover>
        <PopoverTrigger
          render={
            <IconButton size="sm" color="ternary" aria-label={`About ${label}`}>
              <Info />
            </IconButton>
          }
        />
        <PopoverContent>{info}</PopoverContent>
      </Popover>
    </div>
  );
};
