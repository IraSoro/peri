import "@/tailwind.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { bootstrap } from "@/host/bootstrap/bootstrap";
import { ErrorScreen } from "@/host/bootstrap/ErrorScreen";
import { AlertProvider } from "@/host/shell/Alerts";
import { NoDataError } from "@/sdk/apps/errors";

const root = createRoot(document.getElementById("root")!, {
  // An app with no data throws NoDataError on purpose, React would log it as
  // a failure each time. The rest is logged as React does by default
  onCaughtError: (error, info) => {
    if (!(error instanceof NoDataError)) {
      console.error(error, info.componentStack);
    }
  },
});
bootstrap()
  .then(async () => {
    // NOTE: Imported here, not at the top: App pulls in the services, which
    // must start before it
    const { default: App } = await import("@/App");
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  })
  .catch((err: unknown) => {
    const error = err instanceof Error ? err : new Error(String(err));
    console.error(`[bootstrap] failed ${error.message}`);
    root.render(
      <StrictMode>
        <AlertProvider>
          <ErrorScreen error={error} />
        </AlertProvider>
      </StrictMode>,
    );
  });
