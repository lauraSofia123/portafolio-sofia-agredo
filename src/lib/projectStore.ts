import seedData from "../data/projects.json";
import type { Project, ProjectsData, SetProjects } from "./projectTypes";

export type {
  LocalizedList,
  LocalizedText,
  Project,
  ProjectsData,
  SetProjects,
} from "./projectTypes";

/**
 * Almacén de proyectos del panel de administración.
 * ÚNICAMENTE para desarrollo: usa localStorage, y permite CRUD, importación
 * y exportación de projects.json. No debe importarse desde el bundle de
 * producción (el sitio público usa ./projects.ts).
 */
const STORAGE_KEY = "portfolio-projects-v1";

let cached: ProjectsData | null = null;

export function getAllProjects(): Project[] {
  const data = loadData();
  return data.projects;
}

export function getProjectById(id: string): Project | undefined {
  return getAllProjects().find((p) => p.id === id);
}

export function hasProjects(): boolean {
  return getAllProjects().length > 0;
}

export function saveProjects(projects: Project[]): void {
  cached = { projects };
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cached));
    }
  } catch {
    // localStorage no disponible (p.ej. tests): mantenemos la caché en memoria.
  }
}

export function createProject(
  input: Project,
  options?: { setData?: SetProjects }
): Project {
  const project: Project = {
    ...input,
    id: input.id || makeId(input.slug),
  };
  const next = [...getAllProjects(), project];
  saveProjects(next);
  options?.setData?.(next);
  return project;
}

export function updateProject(project: Project): Project {
  const next = getAllProjects().map((p) =>
    p.id === project.id ? project : p
  );
  saveProjects(next);
  return project;
}

export function deleteProject(id: string): { projects: Project[]; ok: boolean } {
  const prev = getAllProjects();
  const next = prev.filter((p) => p.id !== id);
  const ok = next.length !== prev.length;
  saveProjects(next);
  return { projects: next, ok };
}

export function exportProjectsJson(): string {
  return JSON.stringify({ projects: getAllProjects() }, null, 2);
}

export function importProjectsJson(
  raw: string,
  options?: { setData?: SetProjects }
): { data: ProjectsData; ok: boolean } {
  const parsed = JSON.parse(raw) as ProjectsData;
  if (!Array.isArray(parsed.projects)) {
    throw new Error("El JSON debe contener un arreglo 'projects'.");
  }
  const next = parsed.projects.map((raw) => normalizeProject(raw));
  const data = { projects: next };
  saveProjects(next);
  options?.setData?.(next);
  return { data, ok: true };
}

function normalizeProject(raw: Partial<Project>): Project {
  return {
    id: raw.id || makeId(raw.slug || ""),
    slug: raw.slug || raw.id || "",
    featured: Boolean(raw.featured),
    category: raw.category ?? { es: "", en: "" },
    status: raw.status ?? { es: "", en: "" },
    title: raw.title ?? { es: "", en: "" },
    description: raw.description ?? { es: "", en: "" },
    technologies: raw.technologies ?? [],
    highlights: raw.highlights ?? { es: [], en: [] },
    caseStudy: raw.caseStudy || "",
    image: raw.image || "",
  };
}

export function resetProjects(): { projects: Project[]; ok: boolean } {
  const next = { projects: seedData.projects };
  cached = next;
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // sinop
  }
  return { projects: next.projects, ok: true };
}

function loadData(): ProjectsData {
  if (cached) return cached;
  let stored: string | null = null;
  try {
    stored =
      typeof window !== "undefined"
        ? window.localStorage.getItem(STORAGE_KEY)
        : null;
  } catch {
    stored = null;
  }

  if (stored) {
    try {
      const parsed = JSON.parse(stored) as ProjectsData;
      if (Array.isArray(parsed.projects)) {
        cached = parsed;
        return cached;
      }
    } catch {
      // JSON corrupto: ignoramos y usamos el seed.
    }
  }

  cached = { projects: seedData.projects };
  return cached;
}

function makeId(seed: string): string {
  const safe = seed
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return safe || `proyecto-${Date.now()}`;
}
