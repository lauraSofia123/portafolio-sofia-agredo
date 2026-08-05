export interface LocalizedText {
  es: string;
  en: string;
}

export interface LocalizedList {
  es: string[];
  en: string[];
}

export interface Project {
  id: string;
  slug: string;
  featured: boolean;
  category: LocalizedText;
  status: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  technologies: string[];
  highlights: LocalizedList;
  caseStudy: string;
  image: string;
}

export interface ProjectsData {
  projects: Project[];
}

export type SetProjects = (projects: Project[]) => void;