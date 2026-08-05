export interface ProfileContact {
  city: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  whatsapp: {
    number: string;
    message: string;
  };
  github: {
    url: string;
    label: string;
  };
}

export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  availability: string;
  location: string;
  city: string;
  github: string;
  description: string;
  projectDescription: string;
  program: string;
  institution: string;
  academicStatus: string;
  objective: string;
  contact: ProfileContact;
}

export const profileData: ProfileData = {
  name: "Sofia Agredo",
  shortName: "SA",
  role: "Desarrolladora de software junior | Tecnóloga en formación",
  availability: "Disponible Para Prácticas",
  location: "Popayán, Colombia",
  city: "Popayán, Colombia",
  github: "https://github.com/lauraSofia123",
  description:
    "Desarrolladora de software junior con experiencia académica en aplicaciones web y móviles. Me interesa construir soluciones funcionales, intuitivas y orientadas a necesidades reales.",
  projectDescription:
    "SIMA es una plataforma web y móvil desarrollada colaborativamente por un equipo de aprendices para el monitoreo académico y asistencial.",
  program: "Análisis y Desarrollo de Software",
  institution: "SENA",
  academicStatus: "Etapa lectiva finalizada",
  objective:
    "Busco una oportunidad de prácticas o etapa productiva donde pueda aplicar mis conocimientos, seguir fortaleciendo mis habilidades técnicas y aportar al desarrollo de soluciones de software.",
  contact: {
    city: "Popayán, Colombia",
    phoneDisplay: "+57 301 381 3991",
    whatsappNumber: "573013813991",
    email: "lauraagredo1918@gmail.com",
    whatsapp: {
      number: "573013813991",
      message:
        "Hola Sofia, vi tu portafolio y me gustaría conversar contigo sobre un proyecto de desarrollo de software.",
    },
    github: {
      url: "https://github.com/lauraSofia123",
      label: "Revisar mis repositorios",
    },
  },
};