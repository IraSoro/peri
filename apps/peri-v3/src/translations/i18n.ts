import i18next from "i18next";
import {
  de as deDates,
  enUS,
  es as esDates,
  faIR,
  fi as fiDates,
  fr as frDates,
  hi as hiDates,
  ka as kaDates,
  ptBR,
  ru as ruDates,
  uk as ukDates,
} from "react-day-picker/locale";
import { initReactI18next } from "react-i18next";

import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fa } from "./fa";
import { fi } from "./fi";
import { fr } from "./fr";
import { hi } from "./hi";
import { ka } from "./ka";
import { pt } from "./pt";
import { ru } from "./ru";
import type { Language, Texts } from "./types";
import { uk } from "./uk";

export { useTranslation } from "react-i18next";

export const LANGUAGES = {
  en: {
    label: "English",
    texts: en,
    dateLocale: enUS,
    aiGenerated: false,
  },
  de: {
    label: "Deutsch",
    texts: de,
    dateLocale: deDates,
    aiGenerated: true,
  },
  es: {
    label: "Español",
    texts: es,
    dateLocale: esDates,
    aiGenerated: true,
  },
  fi: {
    label: "Suomi",
    texts: fi,
    dateLocale: fiDates,
    aiGenerated: true,
  },
  fr: {
    label: "Français",
    texts: fr,
    dateLocale: frDates,
    aiGenerated: true,
  },
  hi: {
    label: "हिन्दी",
    texts: hi,
    dateLocale: hiDates,
    aiGenerated: true,
  },
  ka: {
    label: "ქართული",
    texts: ka,
    dateLocale: kaDates,
    aiGenerated: true,
  },
  pt: {
    label: "Português",
    texts: pt,
    dateLocale: ptBR,
    aiGenerated: true,
  },
  ru: {
    label: "Русский",
    texts: ru,
    dateLocale: ruDates,
    aiGenerated: false,
  },
  fa: {
    label: "فارسی",
    texts: fa,
    dateLocale: faIR,
    aiGenerated: true,
  },
  uk: {
    label: "Українська",
    texts: uk,
    dateLocale: ukDates,
    aiGenerated: true,
  },
} satisfies Record<string, Language>;

export type LanguageCode = keyof typeof LANGUAGES;

// Makes `t()` check its keys
declare module "i18next" {
  interface CustomTypeOptions {
    resources: { translation: Texts };
  }
}

/**
 * The language of a BCP 47 tag, `en-US` gives `en`. One the app does not have
 * gives English
 */
export const toLanguageCode = (tag: string): LanguageCode => {
  const [code] = tag.split("-");
  return Object.hasOwn(LANGUAGES, code) ? (code as LanguageCode) : "en";
};

/** Starts in English, the host app then switches to the chosen language */
export const startTranslations = async (): Promise<void> => {
  await i18next.use(initReactI18next).init({
    lng: "en",
    resources: Object.fromEntries(
      Object.entries(LANGUAGES).map(([key, language]) => {
        return [key, { translation: language.texts }];
      }),
    ),
    // React escapes the texts itself
    interpolation: { escapeValue: false },
  });
};
