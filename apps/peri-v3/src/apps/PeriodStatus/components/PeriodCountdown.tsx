import type { Phase } from "@/sdk/predictions/types";
import { useTranslation } from "@/translations/i18n";
import { Typography } from "@/ui/Typography";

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
  const { t } = useTranslation();
  if (daysUntilPeriod !== undefined && daysUntilPeriod < 0) {
    return (
      <CountdownText
        title={t("apps.periodStatus.delay")}
        value={t("common.days", { count: -daysUntilPeriod })}
        color="luteal"
      />
    );
  }
  if (phase === "menstrual") {
    return (
      <CountdownText
        title={t("apps.periodStatus.period")}
        value={t("apps.periodStatus.dayNumber", {
          count: dayOfCycle,
          ordinal: true,
        })}
        color={phase}
      />
    );
  }
  // The period is predicted for today or tomorrow and not logged yet
  if (daysUntilPeriod === 0 || daysUntilPeriod === 1) {
    return (
      <CountdownText
        title={t("apps.periodStatus.period")}
        value={t(
          daysUntilPeriod === 0
            ? "apps.periodStatus.today"
            : "apps.periodStatus.tomorrow",
        )}
        color={phase}
      />
    );
  }
  return (
    <CountdownText
      title={t("apps.periodStatus.periodIn")}
      value={
        daysUntilPeriod === undefined
          ? t("apps.periodStatus.noPrediction")
          : t("common.days", { count: daysUntilPeriod })
      }
      color={phase}
    />
  );
};

const CountdownText = ({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: Phase;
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
