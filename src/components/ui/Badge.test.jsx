import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Badge from "./Badge";

describe("Badge", () => {
  it("renderiza el contenido", () => {
    render(<Badge>Implementada</Badge>);
    expect(screen.getByText("Implementada")).toBeInTheDocument();
  });

  it("aplica la variante azul por defecto", () => {
    render(<Badge>Web</Badge>);
    expect(screen.getByText("Web").className).toContain("text-brand");
  });

  it("aplica las variantes teal, red, green, orange y neutral", () => {
    const cases = [
      { variant: "teal", expected: "text-accent" },
      { variant: "red", expected: "text-rose-300" },
      { variant: "green", expected: "text-emerald-300" },
      { variant: "orange", expected: "text-orange-300" },
      { variant: "neutral", expected: "text-secondary" },
    ];
    cases.forEach(({ variant, expected }) => {
      const { unmount } = render(<Badge variant={variant}>{variant}</Badge>);
      expect(screen.getByText(variant).className).toContain(expected);
      unmount();
    });
  });

  it("usa el rol de presentación visual (span)", () => {
    const { container } = render(<Badge>X</Badge>);
    expect(container.querySelector("span")).toBeInTheDocument();
  });
});