import { manifest as cycleInfoAppManifest } from "@/apps/CycleInfo/manifest";
import { manifest as phaseInfoAppManifest } from "@/apps/PhaseInfo/manifest";
import { AppSlot } from "@/host/AppSlot";
import { PageLayout } from "@/host/layouts/PageLayout";

export const SecondPage = () => {
  return (
    <PageLayout>
      <AppSlot id={phaseInfoAppManifest.id} />
      <AppSlot id={cycleInfoAppManifest.id} />
    </PageLayout>
  );
};
