import { useActivePageId, useHideHeaderMenuButton } from "@/host/hooks";
import { PageLayout } from "@/host/layouts/PageLayout";
import { Logo } from "@/ui/Logo";
import { Typography } from "@/ui/Typography";

export const WelcomePage = () => {
  const activePageId = useActivePageId();
  useHideHeaderMenuButton(activePageId === "welcome");

  return (
    <PageLayout justify="center" gap="none">
      <Typography size={9} weight="bold" color="gradient">
        Welcome to
      </Typography>
      <Logo variant="lockup" size={4} />
    </PageLayout>
  );
};
