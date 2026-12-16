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
import { Carousel, CarouselContent, CarouselItem } from "@/ui/Carousel";
import { ExpandableText } from "@/ui/ExpandableText";
import { Typography } from "@/ui/Typography";

import { PhaseBadge } from "./components/PhaseBadge";
import { SymptomsAccordion } from "./components/SymptomsAccordion";
import { PHASES } from "./content";
import { daysLate, daysLeftInPhase, daysUntilPhase } from "./domain/phases";
import { manifest } from "./manifest";

const ORDER: Phase[] = ["menstrual", "follicular", "ovulation", "luteal"];

export const PhaseInfoApp = () => {
  const [cycles] = useCycles();
  const phase = useCurrentPhase();
  if (!phase) {
    throw new NoDataError(
      "The phase and its details appear after your first logged period.",
    );
  }
  return <PhaseInfo cycles={cycles} phase={phase} />;
};

const PhaseInfo = ({ cycles, phase }: { cycles: Cycle[]; phase: Phase }) => {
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
            const { name, about, symptoms } = PHASES[item];
            return (
              <CarouselItem key={item} className="flex flex-col gap-2 md:gap-4">
                <div>
                  <Typography size={7} weight="bold">
                    {name}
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
                  About
                </Typography>
                <ExpandableText text={about} maxLength={230} />
                <SymptomsAccordion symptoms={symptoms} />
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
