import { useEffect } from "react";

import { manifest as calendarAppManifest } from "@/apps/Calendar/manifest";
import { AppSlot } from "@/host/AppSlot";
import {
  useActivePageId,
  useAppConfigured,
  useAppInitialized,
  useBlockNextPage,
  useHideHeaderMenuButton,
  useLoader,
} from "@/host/hooks";
import type { PageItem } from "@/host/layouts/HostAppLayout";
import { PageLayout } from "@/host/layouts/PageLayout";
import { Logo } from "@/ui/Logo";
import { Typography } from "@/ui/Typography";

const WELCOME_ID = "welcome";
const SETUP_ID = "setup";
const INITIALIZATION_ID = "initialization";

const WelcomePage = () => {
  const activePageId = useActivePageId();
  useHideHeaderMenuButton(activePageId === WELCOME_ID);

  return (
    <PageLayout justify="center">
      <Typography size={9} weight="bold" color="gradient">
        Welcome to
        <Logo variant="lockup" size={4} />
      </Typography>
    </PageLayout>
  );
};

const SetupPage = () => {
  const activePageId = useActivePageId();
  useHideHeaderMenuButton(activePageId === SETUP_ID);
  const isConfigured = useAppConfigured();
  useBlockNextPage(activePageId === SETUP_ID && !isConfigured);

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

const InitializationPage = () => {
  const activePageId = useActivePageId();
  const [, setInitialized] = useAppInitialized();
  const loader = useLoader();
  useHideHeaderMenuButton(activePageId === INITIALIZATION_ID);

  useEffect(() => {
    if (activePageId !== INITIALIZATION_ID) {
      return;
    }

    void loader.show("Initialization");
    const timeout = setTimeout(setInitialized, 5 * 1000);
    return () => {
      clearTimeout(timeout);
      loader.hide();
    };
  }, [activePageId, setInitialized, loader]);

  return (
    <PageLayout justify="center">
      <Logo size={5} />
    </PageLayout>
  );
};

/** The pages a new user goes through on the first launch */
export const welcomeFlowPages: PageItem[] = [
  { id: WELCOME_ID, content: <WelcomePage /> },
  { id: SETUP_ID, content: <SetupPage /> },
  { id: INITIALIZATION_ID, content: <InitializationPage /> },
];
