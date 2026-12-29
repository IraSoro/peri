import { Temporal } from "temporal-polyfill";

import { defineInternalApp } from "@/sdk/apps/api";
import { NoDataError } from "@/sdk/apps/errors";
import { useCycles } from "@/sdk/cycles/hooks";
import type { Cycle } from "@/sdk/cycles/types";
import {
  useCurrentPhase,
  useCyclePhases,
  useExpectedPeriodStart,
} from "@/sdk/predictions/hooks";
import type { Phase } from "@/sdk/predictions/types";
import { useTranslation } from "@/translations/i18n";
import { Carousel, CarouselContent, CarouselItem } from "@/ui/Carousel";
import { Typography } from "@/ui/Typography";

import { ExpandableText } from "./components/ExpandableText";
import { PhaseBadge } from "./components/PhaseBadge";
import { SymptomsAccordion } from "./components/SymptomsAccordion";
import { daysLate, daysLeftInPhase, daysUntilPhase } from "./domain/phases";
import { manifest } from "./manifest";

const ORDER: Phase[] = ["menstrual", "follicular", "ovulation", "luteal"];

export const PhaseInfoApp = () => {
  const { t } = useTranslation();
  const [cycles] = useCycles();
  const phase = useCurrentPhase();
  if (!phase) {
    throw new NoDataError(t("apps.phaseInfo.noData"));
  }
  return <PhaseInfo cycles={cycles} phase={phase} />;
};

const PhaseInfo = ({ cycles, phase }: { cycles: Cycle[]; phase: Phase }) => {
  const { t } = useTranslation();
  const next = useExpectedPeriodStart();
  const phases = useCyclePhases();
  const today = Temporal.Now.plainDateISO();
  const late = daysLate(next, today);
  const daysLeft = daysLeftInPhase(cycles, phases, today);
  // The current phase first, then the others in the order they come
  const order = [
    ...ORDER.slice(ORDER.indexOf(phase)),
    ...ORDER.slice(0, ORDER.indexOf(phase)),
  ];
  return (
    <div className="flex flex-col gap-2 md:gap-4">
      <Carousel opts={{ loop: true }}>
        <CarouselContent>
          {order.map((item) => {
            return (
              <CarouselItem key={item} className="flex flex-col gap-2 md:gap-4">
                <div>
                  <Typography size={7} weight="bold">
                    {t(`apps.phaseInfo.phases.${item}.name`)}
                  </Typography>
                  <PhaseBadge
                    phase={item}
                    delay={late}
                    current={item === phase}
                    daysLeftInPhase={item === phase ? daysLeft : undefined}
                    daysUntilNextPhase={
                      item === phase
                        ? undefined
                        : daysUntilPhase(cycles, phases, item, today)
                    }
                  />
                </div>
                <Typography size={4} weight="bold">
                  {t("apps.phaseInfo.about")}
                </Typography>
                <ExpandableText
                  text={t(`apps.phaseInfo.phases.${item}.about`)}
                  maxLength={230}
                />
                <SymptomsAccordion
                  symptoms={t(`apps.phaseInfo.phases.${item}.symptoms`, {
                    returnObjects: true,
                  })}
                />
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

void defineInternalApp(manifest, {
  component: PhaseInfoApp,
});
