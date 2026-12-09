import { AppSlot } from "@/host/AppSlot";
import { PageLayout } from "@/host/layouts/PageLayout";

/** A page of the app that shows the given apps one under another */
export const AppPage = ({ appIds }: { appIds: string[] }) => {
  return (
    <PageLayout>
      {appIds.map((id) => {
        return <AppSlot key={id} id={id} />;
      })}
    </PageLayout>
  );
};
