import { clearData, PRESETS, setPreset } from "./service";

const dev = { enabled: true as const, presets: PRESETS, setPreset, clearData };

export type Dev = typeof dev;

/** The debug tools, `enabled` only in development */
export const useDev = (): Dev | { enabled: false } => {
  return import.meta.env.DEV ? dev : { enabled: false };
};
