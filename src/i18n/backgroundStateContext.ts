import { createContext } from "react";

export type BackgroundMode = "3d" | "2d";

export interface BackgroundContextValue {
  mode: BackgroundMode;
  setMode: (mode: BackgroundMode) => void;
  toggleBackground: () => void;
}

export const BackgroundContext = createContext<BackgroundContextValue | null>(null);