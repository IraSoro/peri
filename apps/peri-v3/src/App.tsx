import { FadeTransition } from "@/ui/FadeTransition";

import { useMainFlowPages } from "./host/flows/MainFlow";
import { useWelcomeFlowPages } from "./host/flows/WelcomeFlow";
import { useAppInitialized } from "./host/hooks";
import { AlertProvider } from "./host/shell/Alerts";
import { FooterProvider } from "./host/shell/Footer";
import { HeaderProvider } from "./host/shell/Header";
import { HostAppLayout } from "./host/shell/HostAppLayout";
import { LocalizationProvider } from "./host/shell/LocalizationProvider";
import { PagerProvider } from "./host/shell/Pager";

function App() {
  const [isInitialized] = useAppInitialized();
  const mainFlowPages = useMainFlowPages();
  const welcomeFlowPages = useWelcomeFlowPages();

  const appPages = isInitialized ? mainFlowPages : welcomeFlowPages;

  return (
    <LocalizationProvider>
      <AlertProvider>
        <FadeTransition id={isInitialized ? "main" : "welcome"}>
          <PagerProvider
            key={isInitialized ? "main" : "welcome"}
            pageIds={appPages.map((page) => page.id)}
          >
            <HeaderProvider>
              <FooterProvider>
                <HostAppLayout pages={appPages} />
              </FooterProvider>
            </HeaderProvider>
          </PagerProvider>
        </FadeTransition>
      </AlertProvider>
    </LocalizationProvider>
  );
}

export default App;
