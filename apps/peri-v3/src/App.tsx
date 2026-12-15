import { DirectionProvider } from "@base-ui/react/direction-provider";

import { AppPage } from "./host/AppPage";
import { useAppInitialized, usePages } from "./host/hooks";
import { AlertProvider } from "./host/layouts/Alerts";
import { FadeTransition } from "./host/layouts/FadeTransition";
import { FooterProvider } from "./host/layouts/Footer";
import { HeaderProvider } from "./host/layouts/Header";
import { HostAppLayout, type PageItem } from "./host/layouts/HostAppLayout";
import { PagerProvider } from "./host/layouts/PagerProvider";
import { welcomeFlowPages } from "./host/WelcomeFlow";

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

  const configPages = usePages();
  const [isInitialized] = useAppInitialized();
  const mainFlowPages: PageItem[] = configPages.map((page, index) => {
    return {
      id: `page-${index}`,
      content: <AppPage appIds={page.apps} />,
    };
  });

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
