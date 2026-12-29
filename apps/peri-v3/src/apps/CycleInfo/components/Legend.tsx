import type { Phase } from "@/sdk/predictions/types";
import { useTranslation } from "@/translations/i18n";
import { Typography } from "@/ui/Typography";

import { Capsule } from "./Capsules";

export const Legend = ({ phases }: { phases: Phase[] }) => {
  const { t } = useTranslation();
  return (
    <>
      {[...new Set(phases)].map((phase) => {
        const count = phases.filter((item) => {
          return item === phase;
        }).length;
        return (
          <LegendItem
            key={phase}
            color={phase}
            text={t(`apps.cycleInfo.daysOf.${phase}`, { count })}
          />
        );
      })}
    </>
  );
};

const LegendItem = ({
  text,
  color,
}: {
  text: string;
  color: React.ComponentProps<typeof Capsule>["color"];
}) => {
  return (
    <div className="flex w-full items-center gap-1">
      <Capsule size="xs" color={color} />
      <Typography size={2} color="secondary">
        {text}
      </Typography>
    </div>
  );
};
