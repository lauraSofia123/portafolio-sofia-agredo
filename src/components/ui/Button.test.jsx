import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ArrowRight } from "lucide-react";
import Button from "./Button";

describe("Button", () => {
  it("renderiza un <button> cuando no hay href", () => {
    render(<Button>Haz clic</Button>);
    const button = screen.getByRole("button", { name: "Haz clic" });
    expect(button).toBeInTheDocument();
    expect(button.tagName).toBe("BUTTON");
  });

  it("renderiza un <a> cuando hay href", () => {
    render(<Button href="https://example.com">Ir</Button>);
    const link = screen.getByRole("link", { name: "Ir" });
    expect(link).toBeInTheDocument();
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "https://example.com");
  });

  it("aplica la variante primaria por defecto", () => {
    render(<Button>Hola</Button>);
    expect(screen.getByRole("button", { name: "Hola" }).className).toContain("from-brand");
  });

  it("aplica la variante secundaria", () => {
    render(<Button variant="secondary">Hola</Button>);
    expect(screen.getByRole("button", { name: "Hola" }).className).toContain("border-accent");
  });

  it("muestra el icono con aria-hidden", () => {
    render(<Button icon={ArrowRight}>Siguiente</Button>);
    const icon = document.querySelector("svg");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });

  it("propaga aria-label y props adicionales", () => {
    render(<Button aria-label="Acción personalizada">Texto</Button>);
    expect(screen.getByRole("button", { name: "Acción personalizada" })).toBeInTheDocument();
  });

  it("combina clases adicionales con las base", () => {
    render(<Button className="extra-clase">Texto</Button>);
    expect(screen.getByRole("button", { name: "Texto" }).className).toContain("extra-clase");
  });
});