import { manifest as calendarAppManifest } from "@/apps/Calendar/manifest";
import { AppSlot } from "@/host/AppSlot";
import { useActivePageId, useHideHeaderMenuButton } from "@/host/hooks";
import { PageLayout } from "@/host/layouts/PageLayout";
import { Typography } from "@/ui/Typography";

export const SetupPage = () => {
  const activePageId = useActivePageId();
  useHideHeaderMenuButton(activePageId === "setup");

  return (
    <PageLayout justify="center">
      <Typography
        size={7}
        weight="bold"
        color="secondary"
        className="text-center whitespace-pre-line"
      >
        {"Let's mark the day of your\nlast period:"}
      </Typography>
      <AppSlot id={calendarAppManifest.id} />
    </PageLayout>
  );
};
