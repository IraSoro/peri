import type { DayPickerLocale } from "react-day-picker";

import type { en } from "./en";

/** Every language has the keys of the English texts */
export type Texts = typeof en;

/**
 * The texts of a language with more plural forms than English: every counted
 * text, the one with `_other`, needs these forms too. Ordinals, such as "2nd",
 * have their own forms and need no more
 */
export type WithPlurals<T, Form extends string> = T extends string
  ? string
  : { [K in keyof T]: WithPlurals<T[K], Form> } & {
      [
        K in keyof T as K extends `${string}_ordinal_other`
          ? never
          : K extends `${infer Name}_other`
            ? `${Name}_${Form}`
            : never
      ]: string;
    };

export interface Language {
  label: string;
  texts: Texts;
  /** How dates, months and weekdays are written */
  dateLocale: DayPickerLocale;
  /** The texts were made by AI and no native speaker has checked them */
  aiGenerated: boolean;
}
