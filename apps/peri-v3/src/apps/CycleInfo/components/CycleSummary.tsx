import { Typography } from "@/components/ui/Typography";
import type { CycleStats } from "../domain/cycles";

const formatLength = (stats: CycleStats["cycleLength"]): string => {
  if (!stats) {
    return "—";
  }
  const deviation = stats.deviation > 0 ? ` ± ${stats.deviation}` : "";
  return `${stats.average}${deviation} days`;
};

export const CycleSummary = ({
  day,
  stats,
}: {
  day: number;
  stats: CycleStats;
}) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex w-full justify-between">
        <Typography size={2} color="secondary">
          Day of cycle
        </Typography>
        <Typography size={2} color="primary" weight="bold">
          {day}
        </Typography>
      </div>
      <div className="flex w-full justify-between">
        <Typography size={2} color="secondary">
          Cycle length
        </Typography>
        <Typography size={2} color="primary" weight="bold">
          {formatLength(stats.cycleLength)}
        </Typography>
      </div>
      <div className="flex w-full justify-between">
        <Typography size={2} color="secondary">
          Period length
        </Typography>
        <Typography size={2} color="primary" weight="bold">
          {stats.periodLength ? `${stats.periodLength} days` : "—"}
        </Typography>
      </div>
    </div>
  );
};
