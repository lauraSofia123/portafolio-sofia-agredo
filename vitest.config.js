import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Configuración aislada para tests: no reutiliza los plugins de build
// (tailwind/imagetools) para mantener el entorno de pruebas ligero.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: ["./vitest.setup.js"],
    include: ["src/**/*.test.{js,jsx,ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: ["src/**/*.{js,jsx,ts,tsx}"],
      exclude: ["src/**/*.test.{js,jsx,ts,tsx}", "src/main.jsx", "src/assets/**", "src/lib/web-vitals.js"],
    },
  },
});