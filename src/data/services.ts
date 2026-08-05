export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  technologies: string[];
  source: string;
}

export const services: Service[] = [
  {
    id: "frontend-web",
    title: "Desarrollo Frontend Web",
    description: "Interfaces web adaptables, componentes reutilizables y experiencias claras para el usuario.",
    icon: "Monitor",
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "Bootstrap", "UI/UX"],
    source: "CV — Habilidades técnicas y blandas",
  },
  {
    id: "mobile-apps",
    title: "Desarrollo De Aplicaciones Móviles",
    description: "Construcción de pantallas y flujos móviles con enfoque funcional y responsive.",
    icon: "Smartphone",
    technologies: ["Flutter", "Interfaces Móviles"],
    source: "CV — Habilidades técnicas y blandas",
  },
  {
    id: "backend-apis",
    title: "Desarrollo Backend Y APIs",
    description: "Servicios backend e integración entre interfaces, lógica de negocio y consumo de datos.",
    icon: "Server",
    technologies: ["Node.js", "Express.js", "Integración Frontend-Backend"],
    source: "CV — Habilidades técnicas y blandas",
  },
  {
    id: "databases",
    title: "Gestión De Bases De Datos",
    description: "Modelado y gestión de datos relacionales conectados a aplicaciones web y móviles.",
    icon: "Database",
    technologies: ["MySQL", "Sequelize ORM"],
    source: "CV — Habilidades técnicas y blandas",
  },
  {
    id: "quality-assurance",
    title: "Pruebas Y Aseguramiento De Calidad",
    description: "Validación de funcionalidades, flujos críticos y comportamientos esperados del software.",
    icon: "ShieldCheck",
    technologies: ["Pruebas Funcionales", "Caja Negra", "Caja Gris", "Caja Blanca", "Pruebas Automatizadas"],
    source: "CV — Habilidades técnicas y blandas",
  },
];