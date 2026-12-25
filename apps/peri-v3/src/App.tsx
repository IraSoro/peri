import { DirectionProvider } from "@base-ui/react/direction-provider";

import { FadeTransition } from "@/ui/FadeTransition";

import { useMainFlowPages } from "./host/flows/MainFlow";
import { useWelcomeFlowPages } from "./host/flows/WelcomeFlow";
import { useAppInitialized } from "./host/hooks";
import { AlertProvider } from "./host/shell/Alerts";
import { FooterProvider } from "./host/shell/Footer";
import { HeaderProvider } from "./host/shell/Header";
import { HostAppLayout } from "./host/shell/HostAppLayout";
import { PagerProvider } from "./host/shell/Pager";

function App() {
  // Once an i18n/locale layer exists, drive `dir` from the active locale
  // instead of the static value in index.html, and keep <DirectionProvider>
  // below in sync with it, e.g.:
  //
  // import { useLocale, isRtlLocale } from "@/lib/i18n";
  // const locale = useLocale();
  // const dir = isRtlLocale(locale) ? "rtl" : "ltr";
  // useEffect(() => {
  //   document.documentElement.lang = locale;
  //   document.documentElement.dir = dir;
  // }, [locale, dir]);
  //
  // For now `dir` is set by hand in index.html.

  const [isInitialized] = useAppInitialized();
  const mainFlowPages = useMainFlowPages();
  const welcomeFlowPages = useWelcomeFlowPages();

  const appPages = isInitialized ? mainFlowPages : welcomeFlowPages;

  const dir = "ltr";
  document.documentElement.dir = dir;

  return (
    <DirectionProvider direction={dir}>
      <FadeTransition id={isInitialized ? "main" : "welcome"}>
        <PagerProvider
          key={isInitialized ? "main" : "welcome"}
          pageIds={appPages.map((page) => page.id)}
        >
          <HeaderProvider>
            <FooterProvider>
              <AlertProvider>
                <HostAppLayout pages={appPages} />
              </AlertProvider>
            </FooterProvider>
          </HeaderProvider>
        </PagerProvider>
      </FadeTransition>
    </DirectionProvider>
  );
}

export default App;
