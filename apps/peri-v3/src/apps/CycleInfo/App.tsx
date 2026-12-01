import { Temporal } from "temporal-polyfill";
import { defineInternalApp } from "@/lib/sdk/apps/api";
import { NoDataError } from "@/lib/sdk/apps/errors";
import { useCycles } from "@/lib/sdk/cycles/hooks";
import { useCyclePhases } from "@/lib/sdk/predictions/hooks";
import type { Cycle } from "@/lib/sdk/cycles/types";
import { Typography } from "@/components/ui/Typography";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/Collapsible";
import { Capsule, CapsuleList } from "./components/Capsules";
import { Legend } from "./components/Legend";
import { CycleSummary } from "./components/CycleSummary";
import { Statistics } from "./components/Statistics";
import { formatDate } from "./components/formatDate";
import { cycleStats, dayOfCycle } from "./domain/cycles";
import { manifest } from "./manifest";

export const CycleInfoApp = () => {
  const [cycles] = useCycles();
  const last = cycles.at(-1);
  if (!last) {
    throw new NoDataError("Your cycle appears here once a period is logged.");
  }
  return <CycleInfo cycles={cycles} last={last} />;
};

const CycleInfo = ({ cycles, last }: { cycles: Cycle[]; last: Cycle }) => {
  const day = dayOfCycle(last, Temporal.Now.plainDateISO());
  // Only the days that have passed are shown
  const phases = useCyclePhases().slice(0, day);
  return (
    <div className="flex flex-col gap-2 md:gap-4">
      <Typography size={7} weight="bold">
        Cycle
      </Typography>
      <div className="flex w-full flex-col gap-4 md:gap-5">
        <div className="flex flex-col gap-2 md:gap-3">
          <CapsuleList>
            {phases.map((phase, index) => {
              return <Capsule key={index} color={phase} />;
            })}
          </CapsuleList>
          <Collapsible>
            <CollapsibleTrigger>
              Started on {formatDate(last.start)}
            </CollapsibleTrigger>
            <CollapsibleContent>
              <Legend phases={phases} />
            </CollapsibleContent>
          </Collapsible>
        </div>
        <CycleSummary day={day} stats={cycleStats(cycles)} />
      </div>
      <Statistics cycles={cycles} />
    </div>
  );
};

void defineInternalApp(manifest, {
  component: CycleInfoApp,
});
