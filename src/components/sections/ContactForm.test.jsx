import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageProvider } from "../../i18n/LanguageContext";
import ContactForm from "./ContactForm";

function renderForm() {
  return render(
    <LanguageProvider>
      <ContactForm />
    </LanguageProvider>
  );
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = "es";
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ContactForm", () => {
  it("renderiza los campos nombre, apellido, gmail y mensaje", () => {
    renderForm();
    expect(screen.getByLabelText("Nombre")).toBeInTheDocument();
    expect(screen.getByLabelText("Apellido")).toBeInTheDocument();
    expect(screen.getByLabelText("Gmail")).toBeInTheDocument();
    expect(screen.getByLabelText("Mensaje")).toBeInTheDocument();
  });

  it("valida el nombre y apellido requeridos", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.click(screen.getByRole("button", { name: /enviar/i }));
    expect(await screen.findByText("Escribe tu nombre.")).toBeInTheDocument();
    expect(await screen.findByText("Escribe tu apellido.")).toBeInTheDocument();
  });

  it("valida el formato del correo", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(screen.getByLabelText("Nombre"), "Sofia");
    await user.type(screen.getByLabelText("Apellido"), "Agredo");
    await user.type(screen.getByLabelText("Gmail"), "correo-invalido");
    await user.type(screen.getByLabelText("Mensaje"), "Hola, un saludo para ti.");
    await user.click(screen.getByRole("button", { name: /enviar/i }));
    expect(await screen.findByText("Ingresa un correo válido.")).toBeInTheDocument();
  });

  it("exige un mensaje de al menos 10 caracteres", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(screen.getByLabelText("Nombre"), "Sofia");
    await user.type(screen.getByLabelText("Apellido"), "Agredo");
    await user.type(screen.getByLabelText("Gmail"), "sofia@correo.com");
    await user.type(screen.getByLabelText("Mensaje"), "Hola");
    await user.click(screen.getByRole("button", { name: /enviar/i }));
    expect(
      await screen.findByText("El mensaje debe tener al menos 10 caracteres.")
    ).toBeInTheDocument();
  });

  it("abre el correo y muestra éxito al enviar un formulario válido", async () => {
    const user = userEvent.setup();
    const originalHref = window.location.href;
    const assignSpy = vi.fn();
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { href: originalHref, assign: assignSpy },
    });

    renderForm();
    await user.type(screen.getByLabelText("Nombre"), "Sofia");
    await user.type(screen.getByLabelText("Apellido"), "Agredo");
    await user.type(screen.getByLabelText("Gmail"), "sofia@correo.com");
    await user.type(screen.getByLabelText("Mensaje"), "Hola, quiero info sobre tus servicios.");
    await user.click(screen.getByRole("button", { name: /enviar/i }));

    expect(window.location.href).toContain("mailto:lauraagredo1918@gmail.com");
    expect(await screen.findByRole("status")).toHaveTextContent("Se abrirá tu correo");
  });

  it("limpia los campos tras un envío válido", async () => {
    const user = userEvent.setup();
    const originalHref = window.location.href;
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { href: originalHref },
    });

    renderForm();
    await user.type(screen.getByLabelText("Nombre"), "Sofia");
    await user.type(screen.getByLabelText("Apellido"), "Agredo");
    await user.type(screen.getByLabelText("Gmail"), "sofia@correo.com");
    await user.type(screen.getByLabelText("Mensaje"), "Hola, quiero info sobre tus servicios.");
    await user.click(screen.getByRole("button", { name: /enviar/i }));

    expect(screen.getByLabelText("Nombre")).toHaveValue("");
    expect(screen.getByLabelText("Apellido")).toHaveValue("");
    expect(screen.getByLabelText("Gmail")).toHaveValue("");
    expect(screen.getByLabelText("Mensaje")).toHaveValue("");
  });
});