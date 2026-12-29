import { PageLayout } from "@/host/shell/PageLayout";
import { AppSlot } from "@/host/slots/AppSlot";

/** A page of the app that shows the given apps one under another */
export const PageSlot = ({ appIds }: { appIds: string[] }) => {
  return (
    <PageLayout>
      {appIds.map((id) => {
        return <AppSlot key={id} id={id} />;
      })}
    </PageLayout>
  );
};
