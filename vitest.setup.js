import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom no implementa matchMedia (usado por Navbar, framer-motion y
// CodeRainBackground). Se simula un stub no-op.
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

// framer-motion usa IntersectionObserver para las animaciones in-view.
class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
globalThis.IntersectionObserver = MockIntersectionObserver;

// jsdom no implementa scrollTo/scrollIntoView.
Object.defineProperty(window, "scrollTo", { writable: true, value: () => {} });
Element.prototype.scrollIntoView = () => {};

// Limpiar el DOM después de cada test para evitar fugas entre casos.
afterEach(() => {
  cleanup();
});