import { memo, type ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { useAlertsContext } from "@/host/shell/Alerts";
import { NoDataError, PermissionError } from "@/sdk/apps/errors";
import { AppContext } from "@/sdk/shared/AppContext";
import { useStoreSelector } from "@/sdk/shared/useStoreSelector";
import { service as apps } from "@/services/apps/service";
import { useTranslation } from "@/translations/i18n";
import { Button } from "@/ui/Button";
import { Typography } from "@/ui/Typography";
import { copyText } from "@/utils/clipboard";

const describe = (id: string, error: unknown): string => {
  const message =
    error instanceof PermissionError
      ? `"${id}" needs the "${error.permission}" permission, add it to the permissions of its manifest`
      : `"${id}" failed to render: ${error instanceof Error ? error.message : String(error)}`;
  return error instanceof Error && error.stack
    ? `${message}\n\n${error.stack}`
    : message;
};

interface Props {
  id: string;
}

/**
 * Renders a registered app by id with its access and an error boundary, so a
 * broken app does not take the screen down and retries when the data changes.
 * An app that throws NoDataError gets the empty state, a failed one the error
 * state. An app with no code gets a placeholder, it is never unregistered because that would delete its data.
 * It is memoized, so a page that re-renders (for example on a page change)
 * does not re-render the whole app inside
 */
export const AppSlot = memo(function AppSlot({ id }: Props) {
  const manifest = useStoreSelector((config) => {
    return config.apps.find((app) => {
      return app.manifest.id === id;
    })?.manifest;
  });
  // Any change of the data lets a failed app try again, it may have failed
  // only because the data it needs was not there yet
  const revision = useStoreSelector((config) => {
    return config.revision;
  });
  const Component = apps.get(id)?.component;
  return (
    <div className="flex w-full shrink-0 scrollbar-none flex-col overflow-y-auto">
      {Component && manifest ? (
        <ErrorBoundary
          resetKeys={[revision]}
          fallbackRender={({ error }) => {
            if (error instanceof NoDataError) {
              return (
                <NoDataFallback
                  title={manifest.name}
                  description={error.message}
                />
              );
            }
            return (
              <ErrorFallback
                title={manifest.name}
                details={describe(id, error)}
              />
            );
          }}
        >
          <AppContext.Provider
            value={{
              id: manifest.id,
              source: manifest.source,
              permissions: manifest.permissions,
            }}
          >
            <Component />
          </AppContext.Provider>
        </ErrorBoundary>
      ) : (
        <Typography size={3} color="secondary">
          {`"${id}" is not installed`}
        </Typography>
      )}
    </div>
  );
});

const FallbackCard = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  return (
    <div className="border-base-ternary flex w-full flex-col gap-4 rounded-xl border p-4 md:gap-6 md:p-6">
      <Typography size={4} weight="bold">
        {title}
      </Typography>
      <div className="flex flex-col items-center gap-3 text-center md:gap-4">
        {children}
      </div>
    </div>
  );
};

const NoDataFallback = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  const { t } = useTranslation();
  return (
    <FallbackCard title={title}>
      <div className="flex max-w-64 flex-col gap-1 md:max-w-80">
        <Typography size={2} weight="bold">
          {t("slots.app.nothingHere")}
        </Typography>
        <Typography size={1} color="secondary">
          {description}
        </Typography>
      </div>
    </FallbackCard>
  );
};

const ErrorFallback = ({
  title,
  details,
}: {
  title: string;
  details: string;
}) => {
  const { showAlert } = useAlertsContext();
  const { t } = useTranslation();
  const copy = () => {
    void copyText(details).then((ok) => {
      if (ok) {
        showAlert({
          type: "success",
          title: t("slots.app.copied"),
          message: t("slots.app.copiedMessage"),
        });
      }
    });
  };
  return (
    <FallbackCard title={title}>
      <div className="flex max-w-64 flex-col gap-1 md:max-w-80">
        <Typography size={2} weight="bold">
          {t("slots.app.somethingWrong")}
        </Typography>
        <Typography size={1} color="secondary">
          {t("slots.app.couldNotLoad")}
        </Typography>
      </div>
      <Button size="sm" variant="contained" onClick={copy}>
        {t("slots.app.copyDetails")}
      </Button>
    </FallbackCard>
  );
};
