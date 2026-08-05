import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { BackgroundContext } from "./backgroundStateContext";
import type { BackgroundMode } from "./backgroundStateContext";

const STORAGE_KEY = "portfolio-background";

/**
 * Devuelve el modo de fondo inicial.
 * 1. Si el usuario ya eligió, se respeta su preferencia guardada.
 * 2. Si no, el modo por defecto es "3d", salvo que el dispositivo no
 *    soporte WebGL o el usuario prefiera menos movimiento (prefers-reduced-motion),
 *    en cuyo caso se usa el fondo 2D estático.
 */
function getInitialMode(): BackgroundMode {
  if (typeof window === "undefined") return "3d";

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "3d" || saved === "2d") return saved;
  } catch {
    // La preferencia es progresiva; si no hay storage, seguimos con el valor por defecto.
  }

  try {
    const probe = document.createElement("canvas");
    const hasWebGL = Boolean(
      probe.getContext("webgl2") ??
        probe.getContext("webgl") ??
        probe.getContext("experimental-webgl")
    );
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return hasWebGL && !reduceMotion ? "3d" : "2d";
  } catch {
    return "2d";
  }
}

export function BackgroundProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<BackgroundMode>(getInitialMode);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // La preferencia es progresiva; el sitio sigue funcionando sin storage.
    }
  }, [mode]);

  const value = useMemo(
    () => ({
      mode,
      setMode,
      toggleBackground: () => setMode((current) => (current === "3d" ? "2d" : "3d")),
    }),
    [mode]
  );

  return <BackgroundContext.Provider value={value}>{children}</BackgroundContext.Provider>;
}