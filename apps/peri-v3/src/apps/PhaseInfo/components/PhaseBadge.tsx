import { cva, type VariantProps } from "class-variance-authority";
import { Typography } from "@/components/ui/Typography";
import type { Phase } from "@/lib/sdk/predictions/types";

const badgeVariants = cva(
  "rounded-2xl border-1 md:border-2 pt-0.5 pb-0.5 pe-2.5 ps-2.5 font-bold flex items-center justify-center text-center text-sm md:text-base lg:text-md",
  {
    variants: {
      color: {
        follicular:
          "bg-follicular-bg text-follicular-primary stroke-follicular-primary",
        menstrual:
          "bg-menstrual-bg text-menstrual-primary stroke-menstrual-primary",
        ovulation:
          "bg-ovulation-bg text-ovulation-primary stroke-ovulation-primary",
        luteal: "bg-luteal-bg text-luteal-primary stroke-luteal-primary",
        delayed: "bg-delayed-bg text-delayed-primary stroke-delayed-primary",
      },
    },
  },
);

type BadgeProps = {
  text: string;
} & VariantProps<typeof badgeVariants>;

const Badge = ({ text, color }: BadgeProps) => {
  return (
    <div className="flex">
      <div className={badgeVariants({ color })}>{text}</div>
    </div>
  );
};

export const PhaseBadge = ({
  phase,
  delay,
  current,
  daysLeftInPhase,
  daysUntilNextPhase,
}: {
  phase: Phase;
  current: boolean;
  delay: number | undefined;
  daysLeftInPhase: number | undefined;
  daysUntilNextPhase: number | undefined;
}) => {
  const days = (count: number) => {
    return `${count} ${count === 1 ? "day" : "days"}`;
  };
  if (delay !== undefined) {
    if (current) {
      return <Badge text={`delay ${days(delay)}`} color="delayed" />;
    }
    return (
      <>
        <Badge
          text={
            daysUntilNextPhase === undefined
              ? "will be estimated"
              : daysUntilNextPhase === 0
                ? "any time soon"
                : `in ${days(daysUntilNextPhase)}`
          }
          color={daysUntilNextPhase === undefined ? "delayed" : phase}
        />
        <Typography size={1} color="secondary">
          {daysUntilNextPhase === undefined
            ? "Your period is late, so this phase can't be predicted until it starts."
            : `Your period is ${days(delay)} late, so this date is moved by the delay and may change.`}
        </Typography>
      </>
    );
  }
  if (daysLeftInPhase !== undefined) {
    // 0 days left: the period is due today and not logged yet
    return (
      <Badge
        text={
          daysLeftInPhase === 0
            ? "ends any time soon"
            : `${days(daysLeftInPhase)} left`
        }
        color={phase}
      />
    );
  }
  if (daysUntilNextPhase !== undefined) {
    return (
      <Badge
        text={
          daysUntilNextPhase === 0
            ? "any time soon"
            : `in ${days(daysUntilNextPhase)}`
        }
        color={phase}
      />
    );
  }
  return null;
};
