import { Temporal } from "temporal-polyfill";

import { defineInternalApp } from "@/sdk/apps/api";
import { NoDataError } from "@/sdk/apps/errors";
import { useCycles } from "@/sdk/cycles/hooks";
import type { Cycle } from "@/sdk/cycles/types";
import {
  useCurrentPhase,
  useExpectedPeriodStart,
} from "@/sdk/predictions/hooks";
import type { Phase } from "@/sdk/predictions/types";
import { useTranslation } from "@/translations/i18n";

import { PeriodCountdown } from "./components/PeriodCountdown";
import { PeriodInfo } from "./components/PeriodInfo";
import { periodStatus } from "./domain/status";
import { manifest } from "./manifest";

export const PeriodStatusApp = () => {
  const { t } = useTranslation();
  const [cycles] = useCycles();
  const current = cycles.at(-1);
  const phase = useCurrentPhase();
  if (!current || !phase) {
    throw new NoDataError(t("apps.periodStatus.noData"));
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
