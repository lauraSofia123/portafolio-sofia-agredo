import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

function renderApp() {
  return render(<App />);
}

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, "", "/");
  document.documentElement.lang = "es";
  document.title = "";
});

describe("App (integración)", () => {
  it("renderiza la sección principal del portafolio", () => {
    renderApp();
    // El nombre aparece en Navbar, Hero y Footer; el título de Hero es único en español.
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Sofia Agredo");
    expect(screen.getByText("Desarrolladora de Software")).toBeInTheDocument();
  });

  it("alterna el idioma de toda la aplicación", async () => {
    const user = userEvent.setup();
    renderApp();
    const toggle = screen.getByRole("button", { name: "Cambiar idioma a inglés" });
    await user.click(toggle);
    expect(document.documentElement.lang).toBe("en");
    expect(screen.getAllByText("Software Developer").length).toBeGreaterThan(0);
    expect(screen.queryByText("Desarrolladora de Software")).not.toBeInTheDocument();
  });

  it("navega al caso de estudio SIMA desde el proyecto destacado", async () => {
    const user = userEvent.setup();
    renderApp();
    // El acceso por aria-label: el texto visible del botón es "Ver caso de estudio".
    const cta = screen.getByRole("link", { name: "Ver la página de detalle del proyecto SIMA" });
    await user.click(cta);
    expect(await screen.findByRole("heading", { name: /SIMA —/ })).toBeInTheDocument();
  });
});