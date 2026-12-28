import { Info } from "lucide-react";
import type { ComponentProps, ComponentType, ReactNode } from "react";

import type { Phase } from "@/sdk/predictions/types";
import { useTranslation } from "@/translations/i18n";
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
  const { t } = useTranslation();
  const highChance = phase === "ovulation";
  const PhaseIcon = phaseIcons[phase];
  const ChanceIcon = highChance ? ChanceHighIcon : ChanceLowIcon;
  return (
    <div className="flex items-center gap-3 md:gap-4">
      <PeriodInfoItem
        label={t(`apps.periodStatus.phases.${phase}`)}
        icon={<PhaseIcon className={phaseIconColors[phase]} />}
        title={t("apps.periodStatus.currentPhase")}
        info={t("apps.periodStatus.currentPhaseInfo")}
      />
      <PeriodInfoItem
        label={t(
          highChance ? "apps.periodStatus.high" : "apps.periodStatus.low",
        )}
        icon={<ChanceIcon className={phaseIconColors[phase]} />}
        title={t("apps.periodStatus.pregnancyChance")}
        info={t("apps.periodStatus.pregnancyChanceInfo")}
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
  const { t } = useTranslation();
  return (
    <div className="flex gap-0.5 md:gap-1">
      <div className="flex items-center gap-0.5 md:gap-1">
        {icon}
        <Typography size={2}>{label}</Typography>
      </div>
      <Dialog>
        <DialogTrigger
          render={
            <IconButton
              size="sm"
              color="ternary"
              aria-label={t("apps.periodStatus.about", { label })}
            >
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
