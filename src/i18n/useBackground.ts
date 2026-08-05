import { useContext } from "react";
import { BackgroundContext } from "./backgroundStateContext";
import type { BackgroundMode } from "./backgroundStateContext";

export function useBackground() {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error("useBackground must be used within a BackgroundProvider");
  }
  return context;
}

export type { BackgroundMode };