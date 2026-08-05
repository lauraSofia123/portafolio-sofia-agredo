import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "../../i18n/LanguageContext";
import LanguageToggle from "./LanguageToggle";

function renderToggle() {
  return render(
    <LanguageProvider>
      <LanguageToggle />
    </LanguageProvider>
  );
}

describe("LanguageToggle", () => {
  it("muestra los códigos ES y EN", () => {
    renderToggle();
    expect(screen.getByText("ES")).toBeInTheDocument();
    expect(screen.getByText("EN")).toBeInTheDocument();
  });

  it("tiene un aria-label que describe la acción", () => {
    renderToggle();
    expect(
      screen.getByRole("button", { name: "Cambiar idioma a inglés" })
    ).toBeInTheDocument();
  });
});