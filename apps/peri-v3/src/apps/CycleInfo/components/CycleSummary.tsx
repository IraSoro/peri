import { useTranslation } from "@/translations/i18n";
import { Typography } from "@/ui/Typography";

import type { CycleStats } from "../domain/cycles";

export const CycleSummary = ({
  day,
  stats,
}: {
  day: number;
  stats: CycleStats;
}) => {
  const { t } = useTranslation();
  const formatLength = (length: CycleStats["cycleLength"]): string => {
    if (!length) {
      return "—";
    }
    const { average, deviation } = length;
    // The word agrees with the number it follows
    return deviation > 0
      ? `${average} ± ${t("common.days", { count: deviation })}`
      : t("common.days", { count: average });
  };
  return (
    <div className="flex flex-col gap-2">
      <div className="flex w-full justify-between">
        <Typography size={2} color="secondary">
          {t("apps.cycleInfo.dayOfCycle")}
        </Typography>
        <Typography size={2} color="primary" weight="bold">
          {day}
        </Typography>
      </div>
      <div className="flex w-full justify-between">
        <Typography size={2} color="secondary">
          {t("apps.cycleInfo.cycleLength")}
        </Typography>
        <Typography size={2} color="primary" weight="bold">
          {formatLength(stats.cycleLength)}
        </Typography>
      </div>
      <div className="flex w-full justify-between">
        <Typography size={2} color="secondary">
          {t("apps.cycleInfo.periodLength")}
        </Typography>
        <Typography size={2} color="primary" weight="bold">
          {stats.periodLength
            ? t("common.days", { count: stats.periodLength })
            : "—"}
        </Typography>
      </div>
    </div>
  );
};
