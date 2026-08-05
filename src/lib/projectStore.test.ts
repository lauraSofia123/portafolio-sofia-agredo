import { describe, expect, it, beforeEach } from "vitest";
import {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  exportProjectsJson,
  importProjectsJson,
  resetProjects,
} from "../lib/projectStore";
import type { Project } from "../lib/projectStore";

function sampleProject(overrides: Partial<Project> = {}): Project {
  return {
    id: "demo",
    slug: "demo",
    featured: false,
    category: { es: "Web", en: "Web" },
    status: { es: "En desarrollo", en: "In development" },
    title: { es: "Demo", en: "Demo" },
    description: { es: "Descripción", en: "Description" },
    technologies: ["React"],
    highlights: { es: ["Web"], en: ["Web"] },
    caseStudy: "",
    image: "",
    ...overrides,
  };
}

describe("projectStore", () => {
  beforeEach(() => {
    resetProjects();
  });

  it("carga los proyectos iniciales desde el seed", () => {
    const projects = getAllProjects();
    expect(projects.length).toBeGreaterThan(0);
    expect(getProjectById("sima")).toBeDefined();
  });

  it("crea un proyecto y lo agrega a la lista", () => {
    const created = createProject(sampleProject());
    expect(created.id).toBe("demo");
    expect(getAllProjects().map((p) => p.id)).toContain("demo");
  });

  it("asigna un id único cuando el slug no viene", () => {
    const created = createProject(sampleProject({ id: "", slug: "nuevo-slug" }));
    expect(created.id).toBe("nuevo-slug");
  });

  it("actualiza un proyecto existente", () => {
    createProject(sampleProject());
    const updated = updateProject(sampleProject({ title: { es: "Actualizado", en: "Updated" } }));
    expect(getProjectById("demo")?.title.es).toBe("Actualizado");
    expect(updated.title.es).toBe("Actualizado");
  });

  it("elimina un proyecto por id", () => {
    createProject(sampleProject());
    const { ok, projects } = deleteProject("demo");
    expect(ok).toBe(true);
    expect(projects.some((p) => p.id === "demo")).toBe(false);
    expect(getAllProjects().some((p) => p.id === "demo")).toBe(false);
  });

  it("exporta un JSON válido con la lista de proyectos", () => {
    createProject(sampleProject());
    const json = JSON.parse(exportProjectsJson()) as { projects: Project[] };
    expect(Array.isArray(json.projects)).toBe(true);
    expect(json.projects.some((p) => p.id === "demo")).toBe(true);
  });

  it("importa un JSON válido", () => {
    const raw = JSON.stringify({
      projects: [sampleProject({ id: "importado", slug: "importado" })],
    });
    const { data, ok } = importProjectsJson(raw);
    expect(ok).toBe(true);
    expect(data.projects.length).toBe(1);
    expect(getAllProjects().map((p) => p.id)).toEqual(["importado"]);
  });

  it("rechaza un JSON sin arreglo de proyectos", () => {
    expect(() => importProjectsJson('{"foo": "bar"}')).toThrow();
  });

  it("restaura los proyectos a los valores iniciales", () => {
    createProject(sampleProject());
    resetProjects();
    expect(getAllProjects().some((p) => p.id === "demo")).toBe(false);
    expect(getAllProjects().length).toBe(1);
  });
});
