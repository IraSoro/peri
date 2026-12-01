import { Temporal } from "temporal-polyfill";
import { defineInternalApp } from "@/lib/sdk/apps/api";
import { NoDataError } from "@/lib/sdk/apps/errors";
import { useCycles } from "@/lib/sdk/cycles/hooks";
import {
  useCurrentPhase,
  useExpectedPeriodStart,
} from "@/lib/sdk/predictions/hooks";
import type { Cycle } from "@/lib/sdk/cycles/types";
import type { Phase } from "@/lib/sdk/predictions/types";
import { PeriodCountdown } from "./components/PeriodCountdown";
import { PeriodInfo } from "./components/PeriodInfo";
import { periodStatus } from "./domain/status";
import { manifest } from "./manifest";

export const PeriodStatusApp = () => {
  const [cycles] = useCycles();
  const current = cycles.at(-1);
  const phase = useCurrentPhase();
  if (!current || !phase) {
    throw new NoDataError(
      "The countdown and predictions start after your first logged period.",
    );
  }
  return <PeriodStatus current={current} phase={phase} />;
};

const PeriodStatus = ({ current, phase }: { current: Cycle; phase: Phase }) => {
  const next = useExpectedPeriodStart();
  const { dayOfCycle, daysUntilPeriod } = periodStatus(
    current,
    next,
    Temporal.Now.plainDateISO(),
  );
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <PeriodCountdown
        phase={phase}
        dayOfCycle={dayOfCycle}
        daysUntilPeriod={daysUntilPeriod}
      />
      <PeriodInfo phase={phase} />
    </div>
  );
};

void defineInternalApp(manifest, {
  component: PeriodStatusApp,
});
