import { Info } from "lucide-react";
import type { ComponentProps, ComponentType, ReactNode } from "react";

import type { Phase } from "@/sdk/predictions/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/ui/Dialog";
import { IconButton } from "@/ui/IconButton";
import {
  PhaseFollicularIcon,
  PhaseLutealIcon,
  PhaseMenstrualIcon,
  PhaseOvulationIcon,
} from "@/ui/icons/PhaseIcons";
import { ChanceHighIcon, ChanceLowIcon } from "@/ui/icons/PregnancyChanceIcons";
import { Typography } from "@/ui/Typography";

const phaseIcons: Record<Phase, ComponentType<ComponentProps<"svg">>> = {
  menstrual: PhaseMenstrualIcon,
  follicular: PhaseFollicularIcon,
  ovulation: PhaseOvulationIcon,
  luteal: PhaseLutealIcon,
};

const phaseIconColors: Record<Phase, string> = {
  follicular: "fill-follicular-primary stroke-follicular-primary",
  menstrual: "fill-menstrual-primary stroke-menstrual-primary",
  ovulation: "fill-ovulation-primary stroke-ovulation-primary",
  luteal: "fill-luteal-primary stroke-luteal-primary",
};

export const PeriodInfo = ({ phase }: { phase: Phase }) => {
  const highChance = phase === "ovulation";
  const PhaseIcon = phaseIcons[phase];
  const ChanceIcon = highChance ? ChanceHighIcon : ChanceLowIcon;
  return (
    <div className="flex items-center gap-3 md:gap-4">
      <PeriodInfoItem
        label={phase}
        icon={<PhaseIcon className={phaseIconColors[phase]} />}
        title="Current phase"
        info="The part of the cycle you are in now."
      />
      <PeriodInfoItem
        label={highChance ? "High" : "Low"}
        icon={<ChanceIcon className={phaseIconColors[phase]} />}
        title="Pregnancy chance"
        info="How likely you are to get pregnant now."
      />
    </div>
  );
};

type PeriodInfoItemProps = {
  label: string;
  title: string;
  info: string;
  icon: ReactNode;
};

const PeriodInfoItem = ({ label, title, info, icon }: PeriodInfoItemProps) => {
  return (
    <div className="flex gap-0.5 md:gap-1">
      <div className="flex items-center gap-0.5 md:gap-1">
        {icon}
        <Typography size={2} className="capitalize">
          {label}
        </Typography>
      </div>
      <Dialog>
        <DialogTrigger
          render={
            <IconButton size="sm" color="ternary" aria-label={`About ${label}`}>
              <Info />
            </IconButton>
          }
        />
        <DialogContent>
          <DialogHeader title={title} />
          <div className="p-4 pt-0 md:p-6 md:pt-0">
            <Typography size={2} color="secondary">
              {info}
            </Typography>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
