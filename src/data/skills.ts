export type BadgeVariant = "blue" | "teal" | "green" | "red" | "orange" | "neutral";

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: string[];
  scopeNote: string | null;
  badgeVariant: BadgeVariant | null;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend-web",
    title: "Frontend web",
    description: "Construcción de interfaces web, componentes, formularios y vistas adaptables.",
    icon: "Monitor",
    skills: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "React Bootstrap",
      "Axios",
      "Diseño responsive",
      "Componentes reutilizables"
    ],
    scopeNote: null,
    badgeVariant: null
  },
  {
    id: "desarrollo-movil",
    title: "Desarrollo móvil",
    description: "Pantallas y flujos móviles orientados al aprendiz.",
    icon: "Smartphone",
    skills: [
      "Flutter",
      "Dart",
      "Interfaces móviles",
      "Navegación",
      "Consumo de API REST",
      "Autenticación",
      "Manejo de sesiones",
      "Diseño responsive móvil"
    ],
    scopeNote: null,
    badgeVariant: null
  },
  {
    id: "calidad-y-pruebas",
    title: "Calidad y pruebas",
    description: "Validación funcional desde la perspectiva del usuario.",
    icon: "ShieldCheck",
    skills: [
      "Pruebas manuales de caja negra",
      "Validación de formularios",
      "Pruebas de navegación",
      "Verificación de comportamientos esperados",
      "Revisión de mensajes y validaciones",
      "Reporte y seguimiento de incidencias"
    ],
    scopeNote: "Validación funcional",
    badgeVariant: "blue"
  },
  {
    id: "herramientas-y-colaboracion",
    title: "Herramientas y colaboración",
    description: "Organización del trabajo, control de versiones e integración de cambios.",
    icon: "GitBranch",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Scrum",
      "Historias de usuario",
      "Criterios de aceptación",
      "Trabajo en equipo",
      "Solicitudes de integración"
    ],
    scopeNote: null,
    badgeVariant: null
  },
  {
    id: "backend-y-datos",
    title: "Backend y datos",
    description: "Tecnologías presentes dentro del ecosistema colaborativo de SIMA y su integración frontend-backend.",
    icon: "Server",
    skills: ["Node.js", "Express", "Sequelize", "MySQL", "API REST"],
    scopeNote: "Conocimiento aplicado en integración",
    badgeVariant: "neutral"
  },
  {
    id: "practicas-de-desarrollo",
    title: "Prácticas de desarrollo",
    description: "Organización de soluciones mediante componentes, consumo de servicios y validación de requisitos.",
    icon: "ListChecks",
    skills: [
      "Análisis de requerimientos",
      "Historias de usuario",
      "Criterios de aceptación",
      "Consumo de servicios REST",
      "Manejo de estados de interfaz",
      "Validación de formularios",
      "Diseño centrado en el usuario",
      "Documentación técnica"
    ],
    scopeNote: null,
    badgeVariant: null
  }
];