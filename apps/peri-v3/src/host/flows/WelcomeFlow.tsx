import { useCallback, useEffect, useState } from "react";

import { manifest as calendarAppManifest } from "@/apps/Calendar/manifest";
import {
  useActivePageId,
  useAppConfigured,
  useAppInitialized,
  useBlockNextPage,
  useBlockPrevPage,
  useHideHeaderMenuButton,
  useLoader,
} from "@/host/hooks";
import type { PageItem } from "@/host/shell/HostAppLayout";
import { PageLayout } from "@/host/shell/PageLayout";
import { AppSlot } from "@/host/slots/AppSlot";
import { useTranslation } from "@/translations/i18n";
import { Logo } from "@/ui/Logo";
import { Typography } from "@/ui/Typography";

const WELCOME_ID = "welcome";
const SETUP_ID = "setup";
const INITIALIZATION_ID = "initialization";

const WelcomePage = () => {
  const { t } = useTranslation();
  const activePageId = useActivePageId();
  useHideHeaderMenuButton(activePageId === WELCOME_ID);
  // NOTE: The block also hides the swipe hint until the animation ends
  const [animated, setAnimated] = useState(false);
  useBlockNextPage(activePageId === WELCOME_ID && !animated);
  const finishAnimation = useCallback(() => {
    setAnimated(true);
  }, []);

  return (
    <PageLayout justify="center">
      <div className="flex flex-col items-center">
        <Typography
          size={9}
          weight="bold"
          color="gradient"
          className="text-center whitespace-pre-line"
        >
          {t("welcome.title")}
        </Typography>
        <Logo
          variant="lockup"
          size={4}
          animated
          onAnimationDone={finishAnimation}
        />
      </div>
    </PageLayout>
  );
};

const SetupPage = () => {
  const { t } = useTranslation();
  const activePageId = useActivePageId();
  useHideHeaderMenuButton(activePageId === SETUP_ID);
  const isConfigured = useAppConfigured();
  useBlockNextPage(activePageId === SETUP_ID && !isConfigured);
  useBlockPrevPage(activePageId === SETUP_ID);

  return (
    <PageLayout justify="center">
      <Typography
        size={7}
        weight="bold"
        color="secondary"
        className="text-center whitespace-pre-line"
      >
        {t("welcome.lastPeriod")}
      </Typography>
      <AppSlot id={calendarAppManifest.id} />
    </PageLayout>
  );
};

// The messages of the initialization, one after another
const INITIALIZATION_STEPS = [
  { message: "welcome.initializing", ms: 1000 },
  { message: "welcome.calculating", ms: 1000 },
  { message: "welcome.done", ms: 500 },
] as const;

const InitializationPage = () => {
  const { t } = useTranslation();
  const activePageId = useActivePageId();
  const active = activePageId === INITIALIZATION_ID;
  const [, setInitialized] = useAppInitialized();
  const loader = useLoader();
  useHideHeaderMenuButton(active);
  // NOTE: There is no way on from here, the first run finishes by itself
  useBlockNextPage(active);
  useBlockPrevPage(active);

  useEffect(() => {
    if (!active) {
      return;
    }

    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const showSteps = async () => {
      for (const { message, ms } of INITIALIZATION_STEPS) {
        await loader.show(t(message));
        if (cancelled) {
          return;
        }
        await new Promise((resolve) => {
          timeout = setTimeout(resolve, ms);
        });
      }
      setInitialized();
    };
    void showSteps();
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      loader.hide();
    };
  }, [active, setInitialized, loader, t]);

  return (
    <PageLayout justify="center">
      <Logo size={5} />
    </PageLayout>
  );
};

const PAGES: PageItem[] = [
  { id: WELCOME_ID, content: <WelcomePage /> },
  { id: SETUP_ID, content: <SetupPage /> },
  { id: INITIALIZATION_ID, content: <InitializationPage /> },
];

/** The pages a new user goes through on the first launch */
export const useWelcomeFlowPages = (): PageItem[] => {
  return PAGES;
};
