import { ChartNoAxesCombined } from "lucide-react";

import type { Cycle } from "@/sdk/cycles/types";
import { useCyclePhases } from "@/sdk/predictions/hooks";
import { Button } from "@/ui/Button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/ui/Collapsible";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/ui/Dialog";
import { ScrollArea } from "@/ui/ScrollArea";
import { Typography } from "@/ui/Typography";

import { Capsule, CapsuleList } from "./Capsules";
import { formatDate } from "./formatDate";
import { Legend } from "./Legend";

export const Statistics = ({ cycles }: { cycles: Cycle[] }) => {
  // NOTE: The current cycle is not a part of the statistics, so it needs a finished one
  const past = cycles
    .filter((cycle) => {
      return cycle.length !== null;
    })
    .reverse();
  if (past.length === 0) {
    return null;
  }
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button size="sm" variant="outlined">
            <ChartNoAxesCombined />
            Statistics
          </Button>
        }
      />
      <DialogContent keepMounted>
        <DialogHeader title="Statistics" />
        <div className="p-4 md:p-6">
          {/* Fits 4 collapsed cycles, more scroll. It reaches the dialog edge to keep the scrollbar there */}
          <ScrollArea className="-me-4 max-h-104 w-[calc(100%+1rem)] md:-me-6 md:max-h-132 md:w-[calc(100%+1.5rem)]">
            <div className="flex flex-col gap-8 pe-4 md:pe-6">
              {past.map((cycle) => {
                return <PastCycle key={cycle.start.toString()} cycle={cycle} />;
              })}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const PastCycle = ({ cycle }: { cycle: Cycle }) => {
  const phases = useCyclePhases(cycle);
  if (!cycle.end) {
    return null;
  }
  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <CapsuleList>
        {phases.map((phase, index) => {
          return <Capsule key={index} color={phase} />;
        })}
      </CapsuleList>
      <Collapsible>
        <CollapsibleTrigger>
          {formatDate(cycle.start)} - {formatDate(cycle.end)}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <Typography size={2} color="secondary">
            Cycle lasted {cycle.length} days
          </Typography>
          <Legend phases={phases} />
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};
