import { Typography } from "@/components/ui/Typography";
import type { Phase } from "@/lib/sdk/predictions/types";

export const PeriodCountdown = ({
  phase,
  dayOfCycle,
  daysUntilPeriod,
}: {
  phase: Phase;
  dayOfCycle: number;
  /** Negative when the period is late */
  daysUntilPeriod: number | undefined;
}) => {
  if (daysUntilPeriod !== undefined && daysUntilPeriod < 0) {
    return (
      <CountdownText
        title="Delay"
        value={formatDays(-daysUntilPeriod)}
        color="delayed"
      />
    );
  }
  if (phase === "menstrual") {
    return (
      <CountdownText title="Period" value={`Day ${dayOfCycle}`} color={phase} />
    );
  }
  // The period is predicted for today and not logged yet
  if (daysUntilPeriod === 0) {
    return <CountdownText title="Period" value="Today" color={phase} />;
  }
  return (
    <CountdownText
      title="Period in"
      value={
        daysUntilPeriod === undefined
          ? "No prediction"
          : formatDays(daysUntilPeriod)
      }
      color={phase}
    />
  );
};

const formatDays = (count: number): string => {
  return `${count} ${count === 1 ? "day" : "days"}`;
};

const CountdownText = ({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: Phase | "delayed";
}) => {
  return (
    <div className="flex flex-col gap-1">
      <Typography size={7} weight="bold">
        {title}
      </Typography>
      <Typography size={11} weight="bold" color={color}>
        {value}
      </Typography>
    </div>
  );
};
