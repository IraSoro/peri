import {
  useActivePageId,
  useHideHeaderMenuButton,
  useShowFooterLoader,
} from "@/host/hooks";
import { PageLayout } from "@/host/layouts/PageLayout";
import { Logo } from "@/ui/Logo";

export const InitializationPage = () => {
  const activePageId = useActivePageId();
  useShowFooterLoader(activePageId === "initialization", "Initialization");
  useHideHeaderMenuButton(activePageId === "initialization");

  return (
    <PageLayout justify="center">
      <Logo size={5} />
    </PageLayout>
  );
};
