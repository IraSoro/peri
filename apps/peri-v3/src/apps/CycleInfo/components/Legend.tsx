import type { Phase } from "@/lib/sdk/predictions/types";
import { Typography } from "@/components/ui/Typography";
import { Capsule } from "./Capsules";

export const Legend = ({ phases }: { phases: Phase[] }) => {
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
            text={`${count} ${count === 1 ? "day" : "days"} of ${phase}`}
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
