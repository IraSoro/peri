import { DirectionProvider } from "@base-ui/react/direction-provider";

import { AlertProvider } from "./host/layouts/Alerts";
import { FooterProvider } from "./host/layouts/Footer";
import { HeaderProvider } from "./host/layouts/Header";
import { HostAppLayout, type Page } from "./host/layouts/HostAppLayout";
import { PagerProvider } from "./host/layouts/PagerProvider";
import { FirstPage } from "./host/pages/FirstPage";
import { InitializationPage } from "./host/pages/InitializationPage";
import { SecondPage } from "./host/pages/SecondPage";
import { SetupPage } from "./host/pages/SetupPage";
import { WelcomePage } from "./host/pages/WelcomePage";

const pages: Page[] = [
  { id: "welcome", content: <WelcomePage /> },
  { id: "setup", content: <SetupPage /> },
  { id: "initialization", content: <InitializationPage /> },
  { id: "first", content: <FirstPage /> },
  { id: "second", content: <SecondPage /> },
];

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

  const dir = "ltr";
  document.documentElement.dir = dir;

  return (
    <DirectionProvider direction={dir}>
      <PagerProvider pageIds={pages.map((page) => page.id)}>
        <HeaderProvider>
          <FooterProvider>
            <AlertProvider>
              <HostAppLayout pages={pages} />
            </AlertProvider>
          </FooterProvider>
        </HeaderProvider>
      </PagerProvider>
    </DirectionProvider>
  );
}

export default App;
