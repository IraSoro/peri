import { TriangleAlert } from "lucide-react";

import { AlertStack, useAlertsContext } from "@/host/shell/Alerts";
import { Button } from "@/ui/Button";
import { Typography } from "@/ui/Typography";
import { copyText } from "@/utils/clipboard";
import { downloadJson } from "@/utils/download";

import { BootstrapError } from "./errors";

/**
 * Shown instead of the app when it cannot start. It takes nothing from the
 * services, one of them may be what failed
 */
export const ErrorScreen = ({ error }: { error: Error }) => {
  const { showAlert } = useAlertsContext();
  const copy = () => {
    const details = [
      `${import.meta.env.VITE_APP_NAME} v${import.meta.env.VITE_APP_VERSION}`,
      error.message,
      error.stack,
    ].join("\n\n");
    void copyText(details).then((ok) => {
      if (ok) {
        showAlert({
          type: "success",
          title: "Copied",
          message: "The details are in your clipboard.",
        });
      }
    });
  };
  const data = error instanceof BootstrapError ? error.data : null;
  const reload = () => {
    window.location.reload();
  };

  return (
    <div className="relative flex h-dvh flex-col items-center justify-center p-6 text-center">
      <div className="flex w-full max-w-80 flex-col items-center gap-4">
        <TriangleAlert className="text-error-primary size-12" />
        <Typography size={4} weight="bold">
          Peri couldn&apos;t start
        </Typography>
        <div className="border-base-ternary max-h-48 w-full overflow-y-auto rounded-lg border p-3 text-start font-mono text-xs break-words">
          {error.message}
        </div>
        <Button
          size="sm"
          variant="contained"
          className="w-full"
          onClick={reload}
        >
          Reload
        </Button>
        {data !== null && (
          <Button
            size="sm"
            onClick={() => {
              downloadJson("peri.json", data);
            }}
          >
            Download my data
          </Button>
        )}
        <Button size="sm" onClick={copy}>
          Copy details
        </Button>
      </div>
      <AlertStack />
    </div>
  );
};
