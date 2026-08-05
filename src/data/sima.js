export const simaData = {
  project: {
    name: "SIMA",
    fullName: "SIMA — Sistema Integral de Monitoreo del Aprendiz",
    tagline: "Información clara para acompañar a tiempo.",
    shortDescription:
      "Ecosistema web y móvil desarrollado colaborativamente para integrar asistencia, observaciones, alertas, justificaciones y consultas de seguimiento integral según el rol y alcance de cada actor del sistema.",
    status: "Proyecto desplegado en producción",
    statusDescription:
      "SIMA integra una aplicación web, una aplicación móvil, una API y una base de datos para apoyar el seguimiento integral y administrativo. El proyecto se encuentra desplegado en producción y cuenta con funcionalidades implementadas para la gestión de asistencia, observaciones, alertas, justificaciones y consulta de información según el rol y alcance de cada actor del sistema.",
    context:
      "Proyecto formativo desarrollado durante el programa Análisis y Desarrollo de Software del SENA.",
    deployment: {
      status: "production-deployment",
      label: "Web · Móvil · Backend · Base De Datos",
      description:
        "Estado de producción confirmado directamente por Sofia Agredo. No se afirma producción oficial del SENA, despliegue institucional completo ni uso generalizado por usuarios reales.",
      backendPlatform: "Railway",
    },
    caseSummary: [
      {
        label: "Reto",
        title: "Seguimiento Integral Fragmentado",
        text: "La asistencia, las observaciones, las alertas, las justificaciones y las evidencias necesitaban integrarse para facilitar una consulta más clara por rol.",
      },
      {
        label: "Solución",
        title: "Ecosistema Web, Móvil Y Backend",
        text: "SIMA conecta aplicación web, aplicación móvil, API y base de datos para organizar registros académicos y administrativos en un flujo trazable.",
      },
      {
        label: "Alcance",
        title: "Funciones Verificadas Y Evolución Controlada",
        text: "El proyecto cuenta con capacidades implementadas, módulos parciales correctamente identificados y una línea futura de analítica e IA sin presentarla como función productiva actual.",
      },
{
        label: "Resultado",
        title: "Proyecto desplegado en producción",
        text: "El sistema fue desarrollado y desplegado como proyecto colaborativo, integrando funcionalidades web, móvil y backend para apoyar el seguimiento y la gestión de aprendices.",
      },
    ],
  },

  repositories: {
    frontend: "https://github.com/tatalds81-cmyk/SIMA-FRONTEND",
    mobile: "https://github.com/tatalds81-cmyk/SIMA-FRONTEND-MOVIL",
  },

  galleryNote:
    "Las capturas muestran una selección de pantallas del ecosistema web y móvil de SIMA; no representan la totalidad del aplicativo.",

  images: {
    dashboard: {
      title: "Panel De Seguimiento Para Coordinación.",
      webp: "/images/sima/sima-web-dashboard-coordinador.webp",
      png: "/images/sima/sima-web-dashboard-coordinador.png",
      width: 1600,
      height: 769,
      alt: "Panel web de SIMA para coordinación con métricas y seguimiento académico.",
      type: "web",
      group: "sima-en-funcionamiento",
    },
    observations: {
      title: "Gestión De Observaciones.",
      webp: "/images/sima/sima-web-observaciones.webp",
      png: "/images/sima/sima-web-observaciones.png",
      width: 1600,
      height: 756,
      alt: "Vista web de SIMA para la gestión de observaciones de seguimiento.",
      type: "web",
      group: "sima-en-funcionamiento",
    },
    mobileBiometricMethod: {
      title: "Selección De Validación Biométrica.",
      webp: "/images/sima/sima-mobile-metodo-biometrico.webp",
      png: "/images/sima/sima-mobile-metodo-biometrico.png",
      width: 423,
      height: 735,
      alt: "Pantalla móvil de SIMA para seleccionar el método de validación biométrica.",
      type: "mobile",
      group: "sima-en-funcionamiento",
    },
    mobileAttendanceCalendar: {
      title: "Calendario E Historial De Asistencia.",
      webp: "/images/sima/sima-mobile-calendario-asistencia.webp",
      png: "/images/sima/sima-mobile-calendario-asistencia.png",
      width: 333,
      height: 677,
      alt: "Pantalla móvil de SIMA con calendario e historial de asistencia.",
      type: "mobile",
      group: "sima-en-funcionamiento",
    },
    webLogin: {
      title: "Acceso Al Sistema Desde La Aplicación Web.",
      webp: "/images/sima/sima-web-login.webp",
      png: "/images/sima/sima-web-login.png",
      width: 1600,
      height: 753,
      alt: "Pantalla web de inicio de sesión de SIMA con formulario de acceso.",
      type: "web",
      group: "acceso-multiplataforma",
    },
    webInstructorDashboard: {
      title: "Panel Principal Del Instructor.",
      webp: "/images/sima/sima-web-dashboard-instructor.webp",
      png: "/images/sima/sima-web-dashboard-instructor.png",
      width: 1600,
      height: 769,
      alt: "Panel web principal de SIMA para el rol instructor con métricas de seguimiento académico.",
      type: "web",
      group: "operacion-y-seguimiento",
    },
    mobileLogin: {
      title: "Inicio De Sesión Desde La Aplicación Móvil.",
      webp: "/images/sima/sima-mobile-login.webp",
      png: "/images/sima/sima-mobile-login.png",
      width: 343,
      height: 742,
      alt: "Pantalla móvil de inicio de sesión de SIMA.",
      type: "mobile",
      group: "acceso-multiplataforma",
    },
    mobileActiveSession: {
      title: "Información De Una Sesión Activa.",
      webp: "/images/sima/sima-mobile-sesion-activa.webp",
      png: "/images/sima/sima-mobile-sesion-activa.png",
      width: 366,
      height: 750,
      alt: "Pantalla móvil de SIMA con información de una sesión activa para registrar asistencia.",
      type: "mobile",
      group: "operacion-y-seguimiento",
    },
    mobileAttendanceRegistered: {
      title: "Confirmación Del Registro De Asistencia.",
      webp: "/images/sima/sima-mobile-asistencia-registrada.webp",
      png: "/images/sima/sima-mobile-asistencia-registrada.png",
      width: 417,
      height: 732,
      alt: "Pantalla móvil de SIMA que confirma el registro exitoso de asistencia.",
      type: "mobile",
      group: "operacion-y-seguimiento",
    },
  },

  actors: [
    {
      role: "Instructores",
      action: "Gestiona",
      description:
        "Gestionan grupos asignados, sesiones formativas, asistencia, observaciones y evidencias dentro de su alcance formativo.",
      keyPoints: ["Grupos Asignados", "Asistencia", "Observaciones"],
    },
    {
      role: "Coordinadores",
      action: "Administra",
      description:
        "Administran usuarios institucionales, grupos formativos, aprendices, instructores líder, alertas y consultas institucionales según su área de gestión.",
      keyPoints: ["Usuarios Institucionales", "Grupos Formativos", "Alcance Institucional"],
    },
    {
      role: "Aprendices",
      action: "Consulta",
      description:
        "Consultan desde la aplicación móvil su información de ficha, sesiones, asistencia, observaciones y alertas asociadas a su proceso formativo.",
      keyPoints: ["App Móvil", "Asistencia", "Seguimiento Formativo"],
    },
  ],

  superAdmin: {
    role: "Superadministración Institucional",
    badge: "SUPERADMINISTRADOR",
    description:
      "El Superadministrador reúne el alcance de administración institucional definido para SIMA: usuarios, roles, coordinadores y áreas, con reglas de asignación, acceso y trazabilidad administrativa.",
    points: [
      {
        title: "Gestión De Usuarios Institucionales",
        text: "El alcance contempla consultar usuarios institucionales registrados y crear cuentas con datos de identificación, contacto, rol y área cuando corresponda.",
      },
      {
        title: "Coordinadores Por Área",
        text: "Define la creación, actualización, asignación y desactivación de coordinadores vinculados a un área institucional específica.",
      },
      {
        title: "Área Según Rol",
        text: "Cuando una cuenta tiene rol de coordinador, la asignación de área delimita el contexto institucional que debe administrar.",
      },
      {
        title: "Asignación Única",
        text: "Cada área debe contar como máximo con un coordinador activo y cada coordinador debe mantener una única asignación de área activa.",
      },
      {
        title: "Permisos Y Trazabilidad",
        text: "El acceso se controla por rol y alcance institucional, y las operaciones privilegiadas conservan trazabilidad administrativa.",
      },
    ],
  },

  valueFlow: [
    { step: "Sesión", description: "Clase programada y habilitada para el registro de asistencia." },
    {
      step: "Asistencia",
      description: "Marcación mediante QR, lector IoT de huella o registro manual del instructor.",
    },
    { step: "Evidencia", description: "Registro técnico asociado a QR, ubicación GPS, biometría, IoT o acción manual." },
    {
      step: "Observación",
      description: "Registro académico o convivencial asociado al aprendiz.",
    },
    { step: "Alerta", description: "Caso priorizado por observaciones, inasistencias o reglas de seguimiento." },
    { step: "Seguimiento", description: "Consulta, revisión y decisión por parte del rol responsable." },
  ],

  ecosystem: [
    {
      title: "Aplicación Web",
      label: "Gestión Institucional",
      text:
        "Centraliza la administración de usuarios institucionales, roles, fichas, grupos, horarios, sesiones, asistencia, observaciones y alertas para instructores, coordinación y administración.",
      keyPoints: ["Usuarios Institucionales", "Fichas Y Grupos", "Alertas Y Observaciones"],
      icon: "Monitor",
    },
    {
      title: "Aplicación Móvil",
      label: "Portal Del Aprendiz",
      text:
        "Permite al aprendiz consultar su información académica, revisar sesiones y registrar asistencia mediante QR con validaciones de ubicación e identidad.",
      keyPoints: ["Sesión Activa", "QR Y GPS", "Historial De Asistencia"],
      icon: "Smartphone",
    },
    {
      title: "Backend Y Base De Datos",
      label: "Reglas Y Persistencia",
      text:
        "Conecta las aplicaciones mediante API REST, valida reglas de negocio, controla permisos por rol y conserva la trazabilidad de los registros.",
      keyPoints: ["API REST", "JWT Y Permisos", "MySQL"],
      icon: "Database",
    },
  ],

  attendanceChannels: [
    {
      title: "Asistencia Por QR",
      status: "Implementada",
      type: "registration-with-validations",
      text: "El aprendiz autenticado registra su asistencia escaneando el QR de una sesión de formación activa desde la aplicación móvil. El sistema valida sesión, ficha o grupo, vinculación del aprendiz, ubicación GPS y reto biométrico antes de consolidar la marca.",
      note: "El registro QR exige validaciones de seguridad y solo permite una asistencia por aprendiz para cada sesión de formación.",
      icon: "QrCode",
    },
    {
      title: "Asistencia IoT Por Huella",
      status: "Parcial",
      type: "direct-registration",
      text: "El alcance del proyecto contempla el registro mediante lector IoT de huella y la trazabilidad de intentos biométricos. En el código revisado existe soporte backend para recibir intentos firmados y validar dispositivo, sesión, aprendiz y pertenencia al grupo.",
      note: "Alcance parcial: no se encontró dentro de los repositorios revisados el agente físico o SDK del lector de huella.",
      icon: "Fingerprint",
    },
    {
      title: "Registro Manual Del Instructor",
      status: "Implementada",
      type: "manual-registration",
      text: "Durante una sesión de formación abierta, el instructor responsable puede registrar manualmente la asistencia como mecanismo operativo cuando el contexto de aula o una contingencia técnica lo requiere.",
      note: "El registro manual queda limitado al instructor responsable y conserva trazabilidad del estado de asistencia.",
      icon: "ClipboardCheck",
    },
  ],

  attendanceTiming: {
    toleranceMinutes: 10,
    textIntro: "SIMA clasifica la asistencia según el momento de la marcación frente a la hora programada y consolida los pendientes cuando la sesión se cierra.",
    blocks: [
      {
        state: "PRESENTE",
        text: "La asistencia queda como presente cuando el aprendiz realiza la marcación dentro de los primeros 10 minutos desde la hora teórica de inicio.",
        example: "Ejemplo: sesión a las 7:00 a. m. y marcación a las 7:08 a. m.",
        badgeVariant: "green",
      },
      {
        state: "TARDE",
        text: "La asistencia queda como tarde cuando la marcación ocurre después del margen inicial de 10 minutos y la sesión continúa abierta.",
        example: "Ejemplo: sesión a las 7:00 a. m. y marcación a las 7:11 a. m.",
        badgeVariant: "orange",
      },
      {
        state: "INASISTENCIA",
        text: "Al cerrar la sesión, los aprendices que permanecen sin marcación consolidada pasan de pendiente a inasistencia.",
        example: "Consolidación automática al cierre de sesión.",
        badgeVariant: "red",
      },
    ],
  },

  traceabilityRules: [
    {
      title: "Alertas Por Observaciones E Inasistencias",
      text: "SIMA contempla alertas tempranas generadas manualmente o por reglas asociadas a observaciones relevantes e inasistencias sin justificación aprobada.",
      icon: "AlertCircle",
    },
    {
      title: "Justificaciones Con Soporte",
      text: "El aprendiz puede cargar o reemplazar una justificación de inasistencia con soporte dentro de los tres días calendario posteriores a la sesión. Cuando se aprueba, la asistencia cambia a JUSTIFICADO.",
      icon: "FileText",
    },
    {
      title: "Correcciones Con Trazabilidad",
      text: "Los cambios de estado, cierres o revisiones conservan responsable, fecha, justificación o evidencia asociada según el flujo definido para asistencia, alertas y observaciones.",
      icon: "History",
    },
    {
      title: "Historial De Observaciones",
      text: "Las observaciones abiertas y cerradas permanecen en el historial formativo del aprendiz, con fecha, tipo, severidad, descripción, autor y estado.",
      icon: "ShieldAlert",
    },
  ],

  featuresIntro:
    "Esta sección resume las capacidades principales documentadas del proyecto; no corresponde a un inventario de cada pantalla u operación interna del aplicativo.",

  features: [
    {
      name: "Autenticación Y Control De Acceso",
      status: "Implementada",
      description:
        "Inicio de sesión con documento y contraseña, JWT, perfil autenticado y restricciones de acceso según rol y alcance institucional.",
      icon: "ShieldCheck",
    },
    {
      name: "Usuarios Institucionales, Roles Y Fichas Formativas",
      status: "Implementada",
      description:
        "Gestión de usuarios institucionales, roles, fichas, programas de formación, aprendices e instructores vinculados a grupos.",
      icon: "Users",
    },
    {
      name: "Sesiones Formativas Y Horarios",
      status: "Implementada",
      description:
        "Programación de horarios, apertura, consulta y cierre de sesiones con lista base de aprendices para consolidar asistencia.",
      icon: "CalendarCheck",
    },
    {
      name: "Asistencia Multicanal",
      status: "Parcial",
      description:
        "Registro por QR con ubicación y biometría, marcación manual del instructor y API para intentos de asistencia por huella IoT.",
      icon: "QrCode",
    },
    {
      name: "Geolocalización En El Registro De Asistencia",
      status: "Implementada",
      description:
        "La aplicación móvil utiliza GPS antes del registro mediante QR para apoyar la validación de ubicación y la trazabilidad de la asistencia.",
      icon: "MapPin",
    },
    {
      name: "Observaciones Y Alertas Tempranas",
      status: "Implementada",
      description:
        "Registro de observaciones académicas o convivenciales, generación y consulta de alertas, seguimiento de estados y notificaciones asociadas.",
      icon: "AlertTriangle",
    },
    {
      name: "Justificaciones Y Evidencias",
      status: "Implementada",
      description:
        "Carga de soportes para justificar inasistencias, revisión del responsable y conservación de evidencias técnicas del registro.",
      icon: "BookOpen",
    },
    {
      name: "Dashboards Y Consultas Por Rol",
      status: "Implementada",
      description:
        "Paneles y consultas para instructor, coordinación, aprendiz y Superadministrador con información ajustada al rol.",
      icon: "Monitor",
    },
    {
      name: "Analítica E IA Como Evolución Futura",
      status: "Evolución futura",
      description:
        "Línea de evolución planteada para fortalecer la priorización de aprendices y el análisis del seguimiento formativo; no corresponde a una función productiva actual.",
      icon: "TrendingUp",
      isFuture: true,
    },
  ],

  technologies: {
    frontendWeb: ["React", "JavaScript", "Vite", "Bootstrap", "React Bootstrap", "Axios"],
    mobile: ["Flutter", "Dart", "http", "mobile_scanner", "geolocator", "local_auth"],
    backend: ["Node.js", "Express", "Sequelize", "express-validator", "Zod"],
    database: ["MySQL", "mysql2"],
    security: ["JWT", "bcrypt", "Helmet", "Control Por Roles Y Alcance", "HMAC IoT"],
    testing: [
      "Cypress",
      "Pruebas funcionales",
      "Pruebas automatizadas",
      "Pruebas De Caja Negra",
      "Pruebas De Caja Gris",
      "Pruebas De Caja Blanca",
    ],
    toolsAndMethodology: ["Git", "GitHub", "Postman", "Scrum", "Railway"],
    librariesAndIntegrations: [
      "QRCode",
      "Multer",
      "ExcelJS",
      "API REST",
      "Camera",
      "Google ML Kit Face Detection",
      "TFLite Flutter",
    ],
    methodologyText:
      "El proyecto fue organizado mediante historias de usuario, épicas, criterios de aceptación y trabajo iterativo bajo metodología Scrum.",
  },

  testingValidation: [
    {
      title: "Pruebas Funcionales",
      tag: "Validación general",
      text: "Revisión de flujos, formularios, navegación y reglas de negocio desde la experiencia de uso.",
    },
    {
      title: "Caja Negra",
      tag: "Entradas Y Salidas",
      text: "Validación del comportamiento esperado sin depender de la implementación interna.",
    },
    {
      title: "Caja Gris",
      tag: "Flujo Y Datos",
      text: "Revisión funcional combinada con conocimiento parcial de datos, estados y reglas internas.",
    },
    {
      title: "Caja Blanca",
      tag: "Lógica interna",
      text: "Verificación de rutas, servicios, validaciones y reglas críticas del backend.",
    },
    {
      title: "Automatización Con Cypress",
      tag: "Regresión",
      text: "Pruebas E2E y de integración para formularios, navegación y flujos repetibles del sistema web.",
    },
  ],

  futureEvolution: {
    title: "Analítica E IA Como Evolución Futura",
    text:
      "La analítica y la IA se contemplan como una línea de evolución futura para fortalecer la priorización de aprendices y el análisis del seguimiento formativo. Esta proyección no corresponde a una funcionalidad productiva actual del sistema.",
  },

  collaboration:
    "Proyecto desarrollado colaborativamente por un equipo de aprendices.",
};

const simaUiEs = {
  techCategories: {
    frontendWeb: "Frontend Web",
    mobile: "Aplicación Móvil",
    backend: "Backend",
    database: "Base De Datos",
    security: "Seguridad",
    testing: "Pruebas",
    toolsAndMethodology: "Herramientas Y Metodología",
    librariesAndIntegrations: "Librerías E Integraciones",
  },
  techTitle: "Tecnologías Y Herramientas Del Proyecto",
  techDescription: "Recursos técnicos utilizados para construir el ecosistema web, móvil y backend de SIMA.",
  galleryEyebrow: "Galería Del Proyecto",
  galleryTitle: "Capturas Del Proyecto SIMA",
  galleryDescription:
    "Esta galería reúne algunas capturas seleccionadas del ecosistema web y móvil de SIMA. Están organizadas por momentos del sistema y no representan la totalidad de pantallas, módulos o flujos del aplicativo.",
  galleryLegacyEyebrow: "Capturas Del Proyecto",
  galleryLegacyTitle: "SIMA En Funcionamiento",
  galleryGroups: {
    access: "Acceso Multiplataforma",
    operation: "Operación Y Seguimiento",
    ecosystem: "Pantallas Principales Del Ecosistema",
  },
  attendanceTitle: "Registro De Asistencia Multicanal",
  attendanceIntro:
    "SIMA estructura la asistencia como un flujo multicanal: registro seguro por QR desde la aplicación móvil, integración IoT por huella definida en el alcance del proyecto y registro manual del instructor cuando el contexto lo requiere.",
  attendanceMethodLabels: ["Flujo Móvil", "Integración Biométrica", "Contingencia Operativa"],
  methodScope: "Alcance Del Método",
  timingTitle: "Clasificación Automática Por Horario",
  timingRule: "Regla Horaria",
  traceabilityTitle: "Reglas Que Fortalecen La Trazabilidad",
  actorsTitle: "Actores Y Roles Del Sistema",
  flowTitle: "El Flujo Que Conecta El Seguimiento",
  flowSteps: "Pasos",
  flowIntro:
    "SIMA conecta la sesión formativa con asistencia, evidencias, observaciones y alertas para que cada rol consulte y actúe sobre información trazable.",
  ecosystemTitle: "Un Ecosistema Conectado",
  ecosystemIntro:
    "SIMA organiza la operación entre web, móvil y backend para que la información fluya desde el registro de asistencia hasta el seguimiento integral.",
  layer: "Capa",
  featuresTitle: "Funcionalidades Principales",
  testingTitle: "Pruebas Y Validación",
  testingIntro:
    "El proyecto fue revisado mediante diferentes enfoques para validar funcionalidad, reglas de negocio, navegación e interacción de las aplicaciones.",
  testingNote: "* Las pruebas se presentan como validación general del proyecto, sin atribución individual.",
  introEyebrow: "Proyecto Destacado",
  projectTagsAria: "Etiquetas del proyecto",
  projectTraining: "Proyecto Formativo",
  web: "Aplicación Web",
  mobile: "Aplicación Móvil",
  collaborative: "Trabajo Colaborativo",
  visualTitle: "Seguimiento Integral Desde Una Solución Web Y Móvil",
  visualDescription:
    "El sistema centraliza información relacionada con grupos formativos, aprendices, asistencia, alertas y contexto de ficha, permitiendo que instructores, coordinadores y aprendices consulten y gestionen información según su rol.",
  visualFeaturesAria: "Características principales",
  visualFeatures: [
    "Gestión De Grupos Formativos.",
    "Registro Y Consulta De Asistencia Multicanal.",
    "Creación Y Seguimiento De Alertas.",
    "Consulta Móvil De Información Académica.",
  ],
  repoWebAria: "Ver el repositorio público del frontend web de SIMA",
  repoMobileAria: "Ver el repositorio público de la aplicación móvil de SIMA",
  repoWeb: "Ver Repositorio Web",
  repoMobile: "Ver Repositorio Móvil",
  statusTitle: "Estado Del Proyecto",
  challengeBadge: "EL RETO",
  challengeTitle: "Información Dispersa, Decisiones Tardías",
  challengeText:
    "En el seguimiento integral, la asistencia, las observaciones, las alertas, las justificaciones y las evidencias pueden quedar repartidas entre registros separados. Esto retrasa la detección de novedades, dificulta priorizar casos y reduce la trazabilidad para instructores, coordinación y aprendices.",
  challengePoints: ["Seguimiento Fragmentado", "Alertas Tardías", "Evidencias Dispersas"],
  solutionBadge: "LA SOLUCIÓN",
  solutionTitle: "De Registros Aislados A Un Seguimiento Conectado",
  solutionText:
    "SIMA conecta la aplicación web, la aplicación móvil, la API y la base de datos para integrar asistencia, observaciones, alertas, justificaciones y evidencias. La información se organiza según el rol y alcance de cada actor del sistema, facilitando la consulta y el seguimiento integral.",
  solutionPoints: ["Web Y Móvil Conectados", "Asistencia Multicanal", "Trazabilidad Por Rol"],
  projectDetailsTitle: "Detalles Del Proyecto",
  projectDetailsIntro:
    "Revisa el detalle técnico por temas sin perder el recorrido principal del caso de estudio.",
  projectDetailsHint: "Detalles en modal",
  projectDetailsAction: "Ver detalle",
  closeProjectDetail: "Cerrar detalle del proyecto",
  projectDetailCards: {
    features: "Actores, flujo operativo, ecosistema y funcionalidades principales del sistema.",
    administration: "Superadministrador, usuarios, roles, coordinadores, áreas, permisos y trazabilidad.",
    attendance: "Canales de asistencia, clasificación horaria y reglas que conservan la trazabilidad.",
    testing: "Validaciones del proyecto y evolución futura planteada para analítica e IA.",
  },
  accordions: {
    administration: "Administración Institucional",
    attendance: "Asistencia Y Trazabilidad",
    features: "Funcionalidades Del Sistema",
    testing: "Pruebas Y Evolución",
  },
  teamBadge: "Proyecto En Equipo",
  teamTitle: "Una Solución Construida Colaborativamente",
  teamText:
    "El trabajo se organizó entre la aplicación web, la aplicación móvil y el backend para integrar los módulos de asistencia y seguimiento integral.",
  collaborationCards: [
    {
      title: "Organización Del Proyecto",
      text: "Coordinación de tareas, criterios de aceptación y revisión progresiva de los módulos del sistema.",
    },
    {
      title: "Control De Versiones",
      text: "Trabajo con Git, ramas y solicitudes de integración para coordinar los cambios del equipo.",
    },
    {
      title: "Integración Entre Plataformas",
      text: "Conexión de las aplicaciones web y móvil con los servicios del backend mediante API REST.",
    },
  ],
  exploreTitle: "Explorar El Proyecto",
  exploreText:
    "Los repositorios públicos permiten consultar la estructura y evolución de las aplicaciones web y móvil de SIMA.",
};

const simaDataEn = {
  project: {
    fullName: "SIMA — Integrated Apprentice Monitoring System",
    tagline: "Clear information to support timely follow-up.",
    shortDescription:
      "A collaboratively developed web and mobile ecosystem that integrates attendance, observations, alerts, justifications, and integrated monitoring queries according to each system actor's role and scope.",
    status: "Project Deployed To Production",
    statusDescription:
      "SIMA integrates a web application, a mobile application, an API, and a database to support integrated and administrative monitoring. The project is deployed to production and includes implemented features for attendance management, observations, alerts, justifications, and information queries according to each system actor's role and scope.",
    context:
      "Training project developed during the SENA Software Analysis and Development program.",
    deployment: {
      label: "Web · Mobile · Backend · Database",
      description:
        "Production status confirmed directly by Sofia Agredo. It does not claim official SENA production, full institutional deployment, or widespread use by real users.",
    },
    caseSummary: [
      {
        label: "Challenge",
        title: "Fragmented Integrated Monitoring",
        text: "Attendance, observations, alerts, justifications, and evidence needed to be integrated to support clearer role-based consultation.",
      },
      {
        label: "Solution",
        title: "Web, Mobile, And Backend Ecosystem",
        text: "SIMA connects the web application, mobile application, API, and database to organize academic and administrative records in a traceable flow.",
      },
      {
        label: "Scope",
        title: "Verified Features And Controlled Evolution",
        text: "The project includes implemented capabilities, correctly identified partial modules, and a future analytics and AI line without presenting it as a current productive feature.",
      },
      {
        label: "Result",
        title: "Project Deployed To Production",
        text: "The system is presented as a deployed collaborative project, without claiming official SENA production or generalized institutional use.",
      },
    ],
  },
  galleryNote:
    "The screenshots show a selected set of SIMA web and mobile ecosystem screens; they do not represent the full application.",
  images: {
    dashboard: {
      title: "Coordination Monitoring Dashboard.",
      alt: "SIMA web dashboard for coordination with academic monitoring metrics.",
    },
    observations: {
      title: "Observation Management.",
      alt: "SIMA web view for managing monitoring observations.",
    },
    mobileBiometricMethod: {
      title: "Biometric Validation Selection.",
      alt: "SIMA mobile screen for selecting the biometric validation method.",
    },
    mobileAttendanceCalendar: {
      title: "Attendance Calendar And History.",
      alt: "SIMA mobile screen with attendance calendar and history.",
    },
    webLogin: {
      title: "System Access From The Web Application.",
      alt: "SIMA web login screen with access form.",
    },
    webInstructorDashboard: {
      title: "Instructor Main Dashboard.",
      alt: "SIMA main web dashboard for the instructor role with academic monitoring metrics.",
    },
    mobileLogin: {
      title: "Login From The Mobile Application.",
      alt: "SIMA mobile login screen.",
    },
    mobileActiveSession: {
      title: "Active Training Session Information.",
      alt: "SIMA mobile application showing an active training session to record attendance.",
    },
    mobileAttendanceRegistered: {
      title: "Attendance Recording Confirmation.",
      alt: "SIMA mobile screen confirming successful attendance recording.",
    },
  },
  actors: [
    {
      role: "Instructors",
      action: "Manage",
      description:
        "They manage assigned training groups, training sessions, attendance, observations, and evidence within their training scope.",
      keyPoints: ["Assigned Groups", "Attendance", "Observations"],
    },
    {
      role: "Coordinators",
      action: "Administer",
      description:
        "They administer institutional users, training groups, apprentices, lead instructors, alerts, and institutional queries according to their management area.",
      keyPoints: ["Institutional Users", "Training Groups", "Institutional Scope"],
    },
    {
      role: "Apprentices",
      action: "Consult",
      description:
        "They consult their training cohort information, sessions, attendance, observations, and alerts associated with their training process from the mobile application.",
      keyPoints: ["Mobile App", "Attendance", "Apprentice Training Follow-Up"],
    },
  ],
  superAdmin: {
    role: "Institutional Super Administration",
    badge: "SUPER ADMINISTRATOR",
    description:
      "The Super Administrator brings together SIMA's defined institutional administration scope: users, roles, coordinators, and areas, with assignment, access, and administrative traceability rules.",
    points: [
      {
        title: "Institutional User Management",
        text: "The scope includes consulting registered institutional users and creating accounts with identification, contact, role, and area information when applicable.",
      },
      {
        title: "Coordinators By Area",
        text: "Defines the creation, updating, assignment, and deactivation of coordinators linked to a specific institutional area.",
      },
      {
        title: "Area By Role",
        text: "When an account has the coordinator role, the area assignment defines the institutional context they must administer.",
      },
      {
        title: "Single Assignment",
        text: "Each area must have at most one active coordinator, and each coordinator must keep a single active area assignment.",
      },
      {
        title: "Permissions And Traceability",
        text: "Access is controlled by role and institutional scope, and privileged operations preserve administrative traceability.",
      },
    ],
  },
  valueFlow: [
    { step: "Session", description: "Scheduled class enabled for attendance recording." },
    {
      step: "Attendance",
      description: "Recording through QR, IoT fingerprint reader, or manual instructor entry.",
    },
    {
      step: "Evidence",
      description: "Technical record associated with QR, GPS location, biometrics, IoT, or manual action.",
    },
    {
      step: "Observation",
      description: "Academic or coexistence record associated with the apprentice.",
    },
    {
      step: "Alert",
      description: "Case prioritized by observations, absences, or monitoring rules.",
    },
    {
      step: "Monitoring",
      description: "Consultation, review, and decision by the responsible role.",
    },
  ],
  ecosystem: [
    {
      title: "Web Application",
      label: "Institutional Management",
      text:
        "Centralizes the administration of institutional users, roles, training cohorts, groups, schedules, sessions, attendance, observations, and alerts for instructors, coordination, and administration.",
      keyPoints: ["Institutional Users", "Training Cohorts And Groups", "Alerts And Observations"],
    },
    {
      title: "Mobile Application",
      label: "Apprentice Portal",
      text:
        "Allows the apprentice to consult academic information, review sessions, and record attendance through QR with location and identity validations.",
      keyPoints: ["Active Session", "QR And GPS", "Attendance History"],
    },
    {
      title: "Backend And Database",
      label: "Rules And Persistence",
      text:
        "Connects the applications through a REST API, validates business rules, controls role-based permissions, and preserves record traceability.",
      keyPoints: ["REST API", "JWT And Permissions", "MySQL"],
    },
  ],
  attendanceChannels: [
    {
      title: "QR Attendance",
      status: "Implemented",
      text:
        "The authenticated apprentice records attendance by scanning the QR code of an active training session from the mobile application. The system validates the session, training cohort or group, apprentice enrollment, GPS location, and biometric challenge before consolidating the mark.",
      note: "QR recording requires security validations and allows only one attendance record per apprentice for each training session.",
    },
    {
      title: "IoT Fingerprint Attendance",
      status: "Partial",
      text:
        "The project scope includes attendance recording through an IoT fingerprint reader and traceability of biometric attempts. The reviewed code includes backend support for receiving signed attempts and validating device, session, apprentice, and group membership.",
      note: "Partial scope: the physical agent or fingerprint reader SDK was not found in the reviewed repositories.",
    },
    {
      title: "Manual Instructor Recording",
      status: "Implemented",
      text:
        "During an open training session, the responsible instructor can manually record attendance as an operational mechanism when the classroom context or a technical contingency requires it.",
      note: "Manual recording is limited to the responsible instructor and preserves traceability of the attendance status.",
    },
  ],
  attendanceTiming: {
    textIntro:
      "SIMA classifies attendance according to the marking time compared with the scheduled time and consolidates pending records when the session closes.",
    blocks: [
      {
        state: "PRESENT",
        text: "Attendance is marked as present when the apprentice records it within the first 10 minutes from the theoretical start time.",
        example: "Example: session at 7:00 a.m. and mark at 7:08 a.m.",
      },
      {
        state: "LATE",
        text: "Attendance is marked as late when the mark occurs after the initial 10-minute margin and the session remains open.",
        example: "Example: session at 7:00 a.m. and mark at 7:11 a.m.",
      },
      {
        state: "ABSENCE",
        text: "When the session closes, apprentices who remain without a consolidated mark move from pending to absence.",
        example: "Automatic consolidation at session closure.",
      },
    ],
  },
  traceabilityRules: [
    {
      title: "Alerts From Observations And Absences",
      text: "SIMA includes early alerts created manually or through rules associated with relevant observations and absences without approved justification.",
    },
    {
      title: "Justifications With Support",
      text: "The apprentice can upload or replace an absence justification with supporting evidence within three calendar days after the session. When approved, attendance changes to JUSTIFIED.",
    },
    {
      title: "Traceable Corrections",
      text: "Status changes, closures, or reviews preserve the responsible user, date, justification, or associated evidence according to the attendance, alert, and observation flows.",
    },
    {
      title: "Observation History",
      text: "Open and closed observations remain in the apprentice's training history, with date, type, severity, description, author, and status.",
    },
  ],
  featuresIntro:
    "This section summarizes the main documented capabilities of the project; it is not an inventory of every screen or internal application operation.",
  features: [
    {
      name: "Authentication And Access Control",
      status: "Implemented",
      description:
        "Login with document and password, JWT, authenticated profile, and access restrictions according to role and institutional scope.",
    },
    {
      name: "Institutional Users, Roles, And Training Cohorts",
      status: "Implemented",
      description:
        "Management of institutional users, roles, training cohorts, training programs, apprentices, and instructors linked to groups.",
    },
    {
      name: "Training Sessions And Schedules",
      status: "Implemented",
      description:
        "Scheduling, opening, consultation, and closure of sessions with a base apprentice list to consolidate attendance.",
    },
    {
      name: "Multi-Channel Attendance",
      status: "Partial",
      description:
        "QR recording with location and biometrics, manual instructor marking, and API for IoT fingerprint attendance attempts.",
    },
    {
      name: "Geolocation In Attendance Recording",
      status: "Implemented",
      description:
        "The mobile application uses GPS before QR recording to support location validation and attendance traceability.",
    },
    {
      name: "Observations And Early Alerts",
      status: "Implemented",
      description:
        "Recording of academic or coexistence observations, generation and consultation of alerts, status follow-up, and associated notifications.",
    },
    {
      name: "Justifications And Evidence",
      status: "Implemented",
      description:
        "Upload of support documents to justify absences, review by the responsible party, and preservation of technical evidence for the record.",
    },
    {
      name: "Role-Based Dashboards And Queries",
      status: "Implemented",
      description:
        "Dashboards and queries for instructor, coordination, apprentice, and Super Administrator with information adjusted to the role.",
    },
    {
      name: "Analytics And AI As Future Evolution",
      status: "Future evolution",
      description:
        "Evolution line proposed to strengthen apprentice prioritization and the analysis of apprentice training follow-up; it is not a current productive feature.",
    },
  ],
  technologies: {
    security: ["JWT", "bcrypt", "Helmet", "Role And Scope Control", "HMAC IoT"],
    testing: [
      "Cypress",
      "Functional testing",
      "Automated testing",
      "Black-box testing",
      "Gray-box testing",
      "White-box testing",
    ],
    methodologyText:
      "The project was organized through user stories, epics, acceptance criteria, and iterative work under Scrum methodology.",
  },
  testingValidation: [
    {
      title: "Functional Testing",
      tag: "General validation",
      text: "Review of flows, forms, navigation, and business rules from the user experience.",
    },
    {
      title: "Black-Box Testing",
      tag: "Inputs And Outputs",
      text: "Validation of expected behavior without depending on the internal implementation.",
    },
    {
      title: "Gray-Box Testing",
      tag: "Flow And Data",
      text: "Functional review combined with partial knowledge of data, states, and internal rules.",
    },
    {
      title: "White-Box Testing",
      tag: "Internal Logic",
      text: "Verification of routes, services, validations, and critical backend rules.",
    },
    {
      title: "Automation With Cypress",
      tag: "Regression",
      text: "E2E and integration tests for forms, navigation, and repeatable web system flows.",
    },
  ],
  futureEvolution: {
    title: "Analytics And AI As Future Evolution",
    text:
      "Analytics and AI are considered a future evolution line to strengthen apprentice prioritization and the analysis of apprentice training follow-up. This projection is not a current productive system feature.",
  },
  collaboration:
    "Project developed collaboratively by a team of apprentices.",
};

const simaUiEn = {
  techCategories: {
    frontendWeb: "Frontend Web",
    mobile: "Mobile Application",
    backend: "Backend",
    database: "Database",
    security: "Security",
    testing: "Testing",
    toolsAndMethodology: "Tools And Methodology",
    librariesAndIntegrations: "Libraries And Integrations",
  },
  techTitle: "Project Technologies And Tools",
  techDescription: "Technical resources used to build SIMA's web, mobile, and backend ecosystem.",
  galleryEyebrow: "Project Gallery",
  galleryTitle: "SIMA Project Screenshots",
  galleryDescription:
    "This gallery brings together selected screenshots from SIMA's web and mobile ecosystem. They are organized by system moments and do not represent the full set of screens, modules, or application flows.",
  galleryLegacyEyebrow: "Project Screenshots",
  galleryLegacyTitle: "SIMA In Operation",
  galleryGroups: {
    access: "Multi-Platform Access",
    operation: "Operation And Monitoring",
    ecosystem: "Main Ecosystem Screens",
  },
  attendanceTitle: "Multi-Channel Attendance Recording",
  attendanceIntro:
    "SIMA structures attendance as a multi-channel flow: secure QR recording from the mobile application, IoT fingerprint integration defined in the project scope, and manual instructor recording when the context requires it.",
  attendanceMethodLabels: ["Mobile Flow", "Biometric Integration", "Operational Contingency"],
  methodScope: "Method Scope",
  timingTitle: "Automatic Time-Based Classification",
  timingRule: "Time Rule",
  traceabilityTitle: "Rules That Strengthen Traceability",
  actorsTitle: "System Actors And Roles",
  flowTitle: "The Flow That Connects Monitoring",
  flowSteps: "Steps",
  flowIntro:
    "SIMA connects the training session with attendance, evidence, observations, and alerts so each role can consult and act on traceable information.",
  ecosystemTitle: "A Connected Ecosystem",
  ecosystemIntro:
    "SIMA organizes operations across web, mobile, and backend so information flows from attendance recording to integrated monitoring.",
  layer: "Layer",
  featuresTitle: "Main Features",
  testingTitle: "Testing And Validation",
  testingIntro:
    "The project was reviewed through different approaches to validate functionality, business rules, navigation, and application interaction.",
  testingNote: "* Tests are presented as general project validation, without individual attribution.",
  introEyebrow: "Featured Project",
  projectTagsAria: "Project tags",
  projectTraining: "Training Project",
  web: "Web Application",
  mobile: "Mobile Application",
  collaborative: "Collaborative Work",
  visualTitle: "Integrated Monitoring From A Web And Mobile Solution",
  visualDescription:
    "The system centralizes information related to training groups, apprentices, attendance, alerts, and training cohort context, allowing instructors, coordinators, and apprentices to consult and manage information according to their role.",
  visualFeaturesAria: "Main features",
  visualFeatures: [
    "Training Group Management.",
    "Multi-Channel Attendance Recording And Consultation.",
    "Alert Creation And Follow-Up.",
    "Mobile Consultation Of Academic Information.",
  ],
  repoWebAria: "View SIMA's public web frontend repository",
  repoMobileAria: "View SIMA's public mobile application repository",
  repoWeb: "View Web Repository",
  repoMobile: "View Mobile Repository",
  statusTitle: "Project Status",
  challengeBadge: "THE CHALLENGE",
  challengeTitle: "Scattered Information, Late Decisions",
  challengeText:
    "In integrated monitoring, attendance, observations, alerts, justifications, and evidence can remain distributed across separate records. This delays the detection of updates, makes case prioritization harder, and reduces traceability for instructors, coordination, and apprentices.",
  challengePoints: ["Fragmented Monitoring", "Late Alerts", "Scattered Evidence"],
  solutionBadge: "THE SOLUTION",
  solutionTitle: "From Isolated Records To Connected Monitoring",
  solutionText:
    "SIMA connects the web application, mobile application, API, and database to integrate attendance, observations, alerts, justifications, and evidence. Information is organized according to each system actor's role and scope, supporting consultation and integrated monitoring.",
  solutionPoints: ["Connected Web And Mobile", "Multi-Channel Attendance", "Role-Based Traceability"],
  projectDetailsTitle: "Project Details",
  projectDetailsIntro:
    "Review the technical detail by topic without losing the main case study flow.",
  projectDetailsHint: "Details in modal",
  projectDetailsAction: "View Detail",
  closeProjectDetail: "Close project detail",
  projectDetailCards: {
    features: "Actors, operational flow, ecosystem, and main system features.",
    administration: "Super Administrator, users, roles, coordinators, areas, permissions, and traceability.",
    attendance: "Attendance channels, time-based classification, and rules that preserve traceability.",
    testing: "Project validation and the future analytics and AI evolution line.",
  },
  accordions: {
    administration: "Institutional Administration",
    attendance: "Attendance And Traceability",
    features: "System Features",
    testing: "Testing And Evolution",
  },
  teamBadge: "Team Project",
  teamTitle: "A Solution Built Collaboratively",
  teamText:
    "Work was organized across the web application, mobile application, and backend to integrate attendance and integrated monitoring modules.",
  collaborationCards: [
    {
      title: "Project Organization",
      text: "Coordination of tasks, acceptance criteria, and progressive review of system modules.",
    },
    {
      title: "Version Control",
      text: "Work with Git, branches, and integration requests to coordinate team changes.",
    },
    {
      title: "Platform Integration",
      text: "Connection of the web and mobile applications with backend services through a REST API.",
    },
  ],
  exploreTitle: "Explore The Project",
  exploreText:
    "The public repositories make it possible to review the structure and evolution of SIMA's web and mobile applications.",
};

function mergeLocalizedData(base, overrides) {
  if (Array.isArray(overrides)) {
    return overrides.map((item, index) => {
      if (item && typeof item === "object" && !Array.isArray(item)) {
        return mergeLocalizedData(base?.[index], item);
      }

      return item;
    });
  }
  if (!overrides || typeof overrides !== "object") return overrides ?? base;

  return Object.entries(overrides).reduce(
    (merged, [key, value]) => ({
      ...merged,
      [key]: mergeLocalizedData(base?.[key], value),
    }),
    { ...base }
  );
}

export function getSimaData(language = "es") {
  const ui = language === "en" ? simaUiEn : simaUiEs;
  const localized = language === "en" ? mergeLocalizedData(simaData, simaDataEn) : simaData;

  return {
    ...localized,
    ui,
  };
}

