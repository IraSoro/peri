import type { LanguageCode } from "@/translations/i18n";

export interface PageConfig {
  apps: string[];
}

export interface Settings {
  language: LanguageCode;
}

/** What the host keeps in `host.data` of the config */
export interface HostData {
  pages?: PageConfig[];
  initialized?: boolean;
  settings?: Partial<Settings>;
}
