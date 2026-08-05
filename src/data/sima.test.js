import { describe, it, expect } from "vitest";
import { getSimaData } from "./sima";

describe("getSimaData", () => {
  it("devuelve contenido en español por defecto", () => {
    const data = getSimaData();
    expect(data).toBeDefined();
    expect(data.project).toBeDefined();
    expect(data.project.name).toBe("SIMA");
    expect(data.images).toBeDefined();
    expect(data.technologies).toBeDefined();
  });

  it("devuelve datos estructurales en inglés", () => {
    const data = getSimaData("en");
    expect(data).toBeDefined();
    expect(data.project).toBeDefined();
  });

  it("localiza el proyecto completo en español", () => {
    const data = getSimaData("es");
    expect(data.project.fullName).toContain("SIMA");
    expect(data.project.status).toContain("producción");
    expect(data.actors.length).toBe(3);
    expect(data.images.dashboard.webp).toContain("/images/sima/");
    expect(data.technologies.frontendWeb).toContain("React");
  });

  it("localiza texto de interfaz en inglés", () => {
    const data = getSimaData("en");
    expect(data.ui).toBeDefined();
    expect(data.ui.attendanceTitle).toBe("Multi-Channel Attendance Recording");
    expect(data.ui.techTitle).toBe("Project Technologies And Tools");
  });

  it("conserva las claves estructurales sin sobrescribirse entre idiomas", () => {
    const es = getSimaData("es");
    const en = getSimaData("en");
    // La estructura debe mantenerse en ambos idiomas.
    expect(Object.keys(es.images).sort()).toEqual(Object.keys(en.images).sort());
    expect(Object.keys(es.technologies).sort()).toEqual(Object.keys(en.technologies).sort());
  });

  it("no pierde datos del ecosistema en ninguna variante", () => {
    for (const language of ["es", "en"]) {
      const data = getSimaData(language);
      expect(data.ecosystem.length).toBeGreaterThanOrEqual(3);
      expect(data.valueFlow.length).toBeGreaterThanOrEqual(6);
      expect(data.features.length).toBeGreaterThanOrEqual(8);
      expect(data.attendanceTiming.blocks.length).toBe(3);
      expect(data.images.dashboard.alt.length).toBeGreaterThan(0);
    }
  });
});