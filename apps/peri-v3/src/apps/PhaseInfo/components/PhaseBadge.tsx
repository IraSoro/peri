import { cva, type VariantProps } from "class-variance-authority";
import { Clock } from "lucide-react";

import type { Phase } from "@/sdk/predictions/types";
import { Typography } from "@/ui/Typography";

// Plain text with an icon, so it does not look like a button
const badgeVariants = cva(
  "flex items-center gap-1 font-bold text-sm md:text-base",
  {
    variants: {
      color: {
        follicular: "text-follicular-primary",
        menstrual: "text-menstrual-primary",
        ovulation: "text-ovulation-primary",
        luteal: "text-luteal-primary",
      },
    },
  },
);

type BadgeProps = {
  text: string;
} & VariantProps<typeof badgeVariants>;

const Badge = ({ text, color }: BadgeProps) => {
  return (
    <div className={badgeVariants({ color })}>
      <Clock aria-hidden className="size-4 md:size-5" />
      <Typography weight="bold" color={color}>
        {text}
      </Typography>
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
      return <Badge text={`delay ${days(delay)}`} color="luteal" />;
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
          color={phase}
        />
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
