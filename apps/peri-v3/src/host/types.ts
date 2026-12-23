export interface PageConfig {
  apps: string[];
}

export interface Settings {
  /** A BCP 47 tag, for example `en` or `pt-BR` */
  language: string;
}

/** What the host keeps in `host.data` of the config */
export interface HostData {
  pages?: PageConfig[];
  initialized?: boolean;
  settings?: Partial<Settings>;
}
