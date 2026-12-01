import { Typography } from "@/components/ui/Typography";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/Carousel";
import { ExpandableText } from "@/components/ui/ExpandableText";
import { defineInternalApp } from "@/lib/sdk/apps/api";
import { NoDataError } from "@/lib/sdk/apps/errors";
import { useCycles } from "@/lib/sdk/cycles/hooks";
import {
  useCurrentPhase,
  useCyclePhases,
  useExpectedPeriodStart,
} from "@/lib/sdk/predictions/hooks";
import type { Cycle } from "@/lib/sdk/cycles/types";
import type { Phase } from "@/lib/sdk/predictions/types";
import { Temporal } from "temporal-polyfill";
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
