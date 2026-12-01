import { createContext } from "react";

export interface AppContextValue {
  id: string;
  source: "internal" | "community";
  permissions: readonly string[];
}

export const AppContext = createContext<AppContextValue | null>(null);
