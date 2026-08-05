import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageProvider } from "./LanguageContext";
import { useLanguage } from "./useLanguage";

function Harness() {
  const { language, toggleLanguage, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="title">{t.hero.title}</span>
      <button type="button" onClick={toggleLanguage}>
        toggle
      </button>
    </div>
  );
}

function renderWithProvider() {
  return render(
    <LanguageProvider>
      <Harness />
    </LanguageProvider>
  );
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = "";
  document.title = "";
});

describe("LanguageProvider", () => {
  it("inicia en español por defecto", () => {
    renderWithProvider();
    expect(screen.getByTestId("lang")).toHaveTextContent("es");
    expect(screen.getByTestId("title")).toHaveTextContent("Desarrolladora de Software");
  });

  it("alterna entre español e inglés", async () => {
    const user = userEvent.setup();
    renderWithProvider();
    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(screen.getByTestId("lang")).toHaveTextContent("en");
    expect(screen.getByTestId("title")).toHaveTextContent("Software Developer");
    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(screen.getByTestId("lang")).toHaveTextContent("es");
  });

  it("persiste la preferencia en localStorage", async () => {
    const user = userEvent.setup();
    renderWithProvider();
    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(window.localStorage.getItem("portfolio-language")).toBe("en");
  });

  it("actualiza el lang y el title del documento", async () => {
    const user = userEvent.setup();
    renderWithProvider();
    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toContain("Software Developer");
  });
});