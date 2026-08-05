import seedData from "../data/projects.json";
import type { Project } from "./projectTypes";

/**
 * Lectura de proyectos para el sitio público (bundle de producción).
 * Solo lee el JSON inicial: no usa localStorage ni contiene lógica de
 * edición/importación/exportación (eso vive únicamente en el panel admin
 * de desarrollo, ver ./projectStore).
 */
export function getAllProjects(): Project[] {
  return seedData.projects;
}

export function getProjectById(id: string): Project | undefined {
  return getAllProjects().find((p) => p.id === id);
}

export function hasProjects(): boolean {
  return getAllProjects().length > 0;
}

export type { Project, ProjectsData } from "./projectTypes";