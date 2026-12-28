import { DirectionProvider } from "@base-ui/react/direction-provider";
import { type PropsWithChildren, useLayoutEffect } from "react";

import { useSettings } from "@/host/hooks";
import { useTranslation } from "@/translations/i18n";

/**
 * Applies the language of the settings, and its text direction, to the app.
 * Works only after `startTranslations()`, the bootstrap calls it
 */
export const LocalizationProvider = ({ children }: PropsWithChildren) => {
  const [{ language }] = useSettings();
  const { i18n } = useTranslation();
  const dir = i18n.dir(language);

  // A layout effect, so the English texts are never painted
  useLayoutEffect(() => {
    void i18n.changeLanguage(language);
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [i18n, language, dir]);

  // Base UI parts do not read `dir` of the page, they take it from here, for
  // example to swap the arrow keys and the side of popups in `rtl`
  return <DirectionProvider direction={dir}>{children}</DirectionProvider>;
};
