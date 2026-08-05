# Registro de cambios del portafolio

Este archivo documenta todos los ajustes que se van realizando sobre el portafolio de Sofia Agredo, con su **propósito** y **ventaja** para la experiencia de usuario (UX).

---

## Curso actual: Mejoras de Experiencia de Usuario (UX)

### 1. Enlace "Saltar al contenido" (Skip to content)
- **Qué se hizo:** Se agregó un enlace accesible al inicio de `App.jsx` que solo es visible cuando el usuario navega con el teclado (primera tecla `Tab`). Al activarlo, lleva al foco directamente al contenido principal (`<main id="contenido">`).
- **Para qué sirve:** Los usuarios de lectores de pantalla o teclado no deben recorrer todo el menú de navegación en cada visita.
- **Ventaja:** Navegación más rápida para accesibilidad; cumple buenas prácticas de accesibilidad (WCAG 2.4.1) y mejora la percepción profesional del sitio.
- **Archivos:** `src/App.jsx`, `src/data/translations.ts` (clave `a11y.skipToContent` en ES/EN).

### 2. Despeje bajo el navbar fijo (scroll-padding-top)
- **Qué se hizo:** Se añadió `scroll-padding-top: 5.5rem` en `html` dentro de `src/index.css`.
- **Para qué sirve:** El menú superior está fijo en la parte alta de la pantalla. Sin este ajuste, al hacer clic en un enlace del menú (ej. "Contacto"), el título de la sección quedaba tapado por el navbar.
- **Ventaja:** La sección destino se muestra completa y centrada correctamente debajo del menú; mejora la percepción de orden y precisión al navegar.
- **Archivo:** `src/index.css`.

### 3. Anuncio de cambio de idioma (ARIA live)
- **Qué se hizo:** Se añadió un texto oculto con `aria-live="polite"` dentro del botón de idioma (`LanguageToggle.tsx`) que anuncia el idioma al que se cambió, mediante la clave `language.changeStatus` (ES/EN).
- **Para qué sirve:** Cuando un usuario (especialmente con lector de pantalla) alterna entre español e inglés, todo el texto de la página cambia al instante. Sin un aviso, el lector de pantalla no informa de ese cambio.
- **Ventaja:** Comunicación clara del cambio de idioma para accesibilidad; reduce confusión al alternar ES/EN.
- **Archivos:** `src/components/ui/LanguageToggle.tsx`, `src/data/translations.ts`.

### 4. Esquema de color del navegador (color-scheme)
- **Qué se hizo:** Se añadió la meta `color-scheme: dark` para que el navegador pinte sus elementos nativos (barras de desplazamiento, campos de formulario, autocompletado) en tema oscuro.
- **Para qué sirve:** El sitio tiene un tema oscuro completo, pero el navegador (Chrome, Edge, Firefox) pinta por defecto sus componentes en claro (blanco), lo que crea un contraste feo en el formulario y en las barras de scroll.
- **Ventaja:** Coherencia visual total (todo oscuro), evita destellos blancos y mejora la estética general.

### 5. Bloqueo del contenido de fondo al abrir el menú móvil (`inert`)
- **Qué se hizo:** En `Navbar.jsx`, cuando el menú móvil está abierto se aplica el atributo `inert` al contenido de la página (el `main` y el `footer`), además del bloqueo de scroll ya existente.
- **Para qué sirve:** Con solo `overflow: hidden`, el contenido de atrás seguía siendo enfocable y clickeable. Con `inert`, el fondo queda "apagado" mientras el menú está abierto.
- **Ventaja:** El menú se comporta como un overlay real: atrapa el foco, evita toques accidentales en contenido oculto en móvil y mejora la navegación por teclado/lector de pantalla. Se desactiva solo al cerrar el menú o al pasar a escritorio.
- **Archivo:** `src/components/layout/Navbar.jsx`.

### 6. Contacto directo reemplazado por botón flotante de WhatsApp
- **Qué se hizo:** Se eliminó por completo la sección "Contacto" (`Contact.jsx`, `ContactForm.jsx` y su test), incluidos formulario, ubicación, teléfono, correo y enlace de WhatsApp. Se quitó el enlace "Contacto" del menú de navegación. En su lugar se creó un **botón flotante de WhatsApp** (`WhatsAppFloat.jsx`) con el logo oficial de WhatsApp, visible en todas las páginas (home y caso de estudio SIMA), fijado en la esquina inferior derecha.
- **Para qué sirve:** El contacto directo ocupaba una sección entera del portafolio. Un botón flotante es el estándar actual de sitios web: da acceso a WhatsApp en 1 clic desde cualquier punto de la página sin quitar espacio al contenido.
- **Ventaja:** Más espacio visual para proyectos y servicios; CTA de contacto siempre visible y accesible; diseño más limpio. Los datos de contacto (ubicación, teléfono, WhatsApp, correo, GitHub) permanecen en el pie de página (footer).
- **Detalles técnicos:** El botón usa el color oficial de WhatsApp (`#25D366`), muestra el texto "WhatsApp" al pasar el cursor (solo escritorio, para no molestar en móvil), tiene `aria-label` con su clave de idioma ES/EN, animación de entrada suave con `prefers-reduced-motion` respetado, y respeta los estándares de foco del sitio.
- **Archivos:** `src/components/layout/WhatsAppFloat.jsx` (nuevo), `src/App.jsx`, `src/data/translations.ts` (clave `whatsappFloat`, quita "Contacto" del menú). Eliminados: `src/components/sections/Contact.jsx`, `src/components/sections/ContactForm.jsx`, `src/components/sections/ContactForm.test.jsx`.

### 7. Sección Contacto restaurada (junto al botón flotante)
- **Qué se hizo:** Se restauró la sección "Contacto" completa al final de la página, justo antes del pie de página: tarjeta de presentación, datos de contacto (ubicación, teléfono, correo, WhatsApp y GitHub) y el formulario de mensaje. También volvió el enlace "Contacto" en el menú de navegación. El botón flotante de WhatsApp se mantiene.
- **Para qué sirve:** Se decidió recuperar el bloque de contacto de abajo como parte del diseño, ofreciendo la vía tradicional de contacto además del acceso rápido del botón flotante.
- **Ventaja:** Los visitantes tienen dos caminos de contacto: la sección con formulario e información al final, y el botón flotante siempre visible para contacto inmediato por WhatsApp.
- **Archivos:** `src/components/sections/Contact.jsx` (restaurado desde git), `src/components/sections/ContactForm.jsx` y `src/components/sections/ContactForm.test.jsx` (reconstruidos), `src/App.jsx`, `src/data/translations.ts` (restaurado enlace "Contacto").

### 8. Formulario de contacto enviado por Gmail
- **Qué se hizo:** El formulario de la sección Contacto ahora **envía por correo (Gmail)**, no por WhatsApp. Los campos son: **Nombre**, **Apellido**, **Gmail** y **Mensaje**, con los botones "Enviar"/"Enviar mensaje". Al enviar, se abre el gestor de correo del visitante (`mailto:lauraagredo1918@gmail.com`) con el asunto y el mensaje pre-cargados.
- **Para qué sirve:** Se cambió el método de comunicación preferido a correo electrónico. Los visitantes escriben en el formulario y el mensaje llega directamente al buzón de Sofia.
- **Ventaja:** Canal de comunicación claro y profesional; el correo queda en la bandeja del destinatario para responder con calma, sin depender de la sesión de WhatsApp. Incluye validación de campos (nombre, apellido, formato de correo, mensaje mínimo) y mensajes de éxito/error bilingües.
- **Archivos:** `src/components/sections/ContactForm.jsx`, `src/components/sections/ContactForm.test.jsx`, `src/data/translations.ts` (claves `form.lastName`, textos de Gmail y confirmación por correo).

### 9. Sección Contacto: solo formulario de Gmail (se eliminan los datos directos)
- **Qué se hizo:** En la sección "Contacto" se eliminaron por completo las tarjetas con información de contacto directo (ubicación, teléfono, correo, chat de WhatsApp y GitHub). Ahora la sección muestra únicamente el título ("Envíame un mensaje" / "Send Me A Message") y el **formulario de contacto que envía a Gmail** (Nombre, Apellido, Gmail y Mensaje).
- **Para qué sirve:** El contacto directo (datos expuestos en tarjetas) se consideró irrelevante; se prefiere que los mensajes lleguen por correo mediante el formulario.
- **Ventaja:** Sección limpia y centrada en una sola acción (enviar mensaje), sin datos repetidos que también están en el pie de página; canal único y claro por Gmail.
- **Nota:** Se detectó y corrigió que la sección Contacto había sido restaurada desde git sin incluir el formulario, por eso no aparecía.
- **Archivos:** `src/components/sections/Contact.jsx`, `src/data/translations.ts` (título de la sección).

### 10. Eliminado el botón "Contactar por WhatsApp" del caso de estudio SIMA
- **Qué se hizo:** Se eliminó el botón "Contactar por WhatsApp" que aparecía al final de la página del proyecto SIMA. También se limpiaron las claves de traducción del SIMA que ya no se usan (`whatsapp`, `whatsappAria`) y el texto "Continuar Explorando" ya no menciona WhatsApp.
- **Para qué sirve:** El sitio ya cuenta con un botón flotante de WhatsApp visible en todas las páginas, por lo que el botón duplicado en SIMA era innecesario.
- **Ventaja:** Menos duplicación de acciones, interfaz de SIMA más limpia y contacto por WhatsApp centralizado en un solo lugar (el botón flotante).
- **Archivos:** `src/pages/SimaPage.jsx` (se quitó el botón, la función `GreenWhatsAppIcon`, los imports de WhatsApp y las variables `whatsapp`/`whatsappHref`), `src/data/translations.ts` (se eliminaron claves y textos de WhatsApp del SIMA).

### 11. "Contacto" (eyebrow) más grande en la sección de contacto
- **Qué se hizo:** Se aumentó el tamaño de la palabra "Contacto" (el texto pequeño celeste que va sobre el título "Envíame un mensaje") de `text-base sm:text-lg` a `text-2xl sm:text-3xl`, en negrita, en mayúsculas y con mayor espaciado entre letras.
- **Para qué sirve:** Darle más presencia y jerarquía visual al rótulo de la sección para que destaque como elemento importante.
- **Ventaja:** Mejor lectura y sensación de relevancia de la sección de contacto.
- **Archivo:** `src/components/sections/Contact.jsx`.

### 12. Fondo 3D con Three.js
- **Qué se hizo:** Se reemplazó el fondo 2D (canvas) por un **fondo 3D real con Three.js** (`ThreeBackground.tsx`). La escena muestra una "constelación" de partículas conectadas como red de nodos (tema de desarrollador/red), un poliedro (icosaedro) wireframe que rota, anillos orbitales y luz ambiental, todo en los colores de la paleta del proyecto (cyan `#38BDF8` y teal `#2DD4BF`).
- **Para qué sirve:** Darle al portafolio un fondo profesional, elegante y llamativo, acorde al perfil de desarrollador de software, sustituyendo el fondo 2D previo.
- **Ventajas:**
  - **Coherencia visual:** el fondo 3D usa exactamente los mismos colores de la interfaz (`--color-brand`, `--color-accent`), por lo que botones, gradientes y acentos armonizan automáticamente sin cambiar la paleta CSS.
  - **Rendimiento:** Three.js se importa de forma dinámica (solo se descarga si el navegador soporta WebGL), manteniendo el bundle principal ligero (~474 kB). En tests (jsdom, sin WebGL) no se carga, así que las pruebas no se rompen.
  - **Experiencia cuidada:** paralaje sutil con el puntero, pausa cuando la pestaña está oculta, y respeta `prefers-reduced-motion` (renderiza un fotograma estático en lugar de animar). La escena libera correctamente sus recursos al desmontar.
- **Archivos:** `src/components/ui/ThreeBackground.tsx` (nuevo), `src/App.jsx`. Eliminado: `src/components/ui/CodeRainBackground.jsx`. Dependencias: `three`, `@types/three`.

### 13. Panel de administración de proyectos (`/admin`)
- **Qué se hizo:** Se creó un **panel de administración privado** en la ruta `/admin` para crear, editar y eliminar los proyectos del portafolio **sin tocar código**. Incluye:
  - **Login con contraseña** (definida por la variable de entorno `VITE_ADMIN_PASSWORD`, con valor por defecto `admin1234`; copia `.env.example` a `.env` para cambiarla). La sesión dura mientras el navegador la mantenga.
  - **Gestor CRUD** (listado, crear, editar, eliminar, marcar como destacado) con campos bilingües ES/EN (título, descripción, categoría, estado, destacados, tecnologías, slug y link a caso de estudio).
  - **Exportar / Importar JSON** y **Restaurar** los valores por defecto.
- **Fuente de verdad:** los proyectos viven en `src/data/projects.json` (hoy solo SIMA). El panel guarda los cambios en `localStorage` del navegador para editar con vista previa al instante; para hacerlos públicos se descarga el `projects.json` actualizado y se sube al repositorio para volver a desplegar.
- **Ventaja:** Sofia puede gestionar sus proyectos de forma autónoma desde una interfaz visual, sin conocimientos de código, y publicar los cambios cuando quiera descargando el archivo.
- **Archivos nuevos:** `src/data/projects.json`, `src/lib/projectStore.ts`, `src/lib/adminAuth.ts` (+ testes), `src/pages/AdminPage.tsx`, `src/components/admin/{AdminLogin,AdminDashboard,ProjectForm}.tsx`, `.env.example`. Modificados: `src/App.jsx` (ruta `/admin`), `src/components/sections/FeaturedProjects.jsx` (proyectos desde el JSON), `vitest.config.js` (soporta tests `.ts`/`.tsx`).

### 14. Panel `/admin` convertido en herramienta exclusivamente local
- **Qué se hizo:** El panel de administración ahora es **solo de desarrollo**. El import dinámico de `AdminPage` se condiciona a `import.meta.env.DEV`, de modo que al hacer build de producción Vite elimina por completo la página, su lógica y la ruta `/admin` del bundle. La detección de ruta del admin también está dentro del guard de desarrollo.
- **Seguridad de producción:** En producción, cualquier acceso a `/admin` **redirige a `/`** mediante `vercel.json` (redirect a nivel de host), de forma que ni siquiera se descarga el SPA para esa ruta.
- **Credenciales:** Se eliminó `VITE_ADMIN_PASSWORD` del código y de `.env.example`; la clave del panel quedó como constante local (`admin1234`) confinada al código de desarrollo, que no entra al bundle de producción.
- **Estructura de datos:** Se separó la lectura pública de proyectos (`src/lib/projects.ts`, solo lee `projects.json`) del almacén de administración (`src/lib/projectStore.ts`, con localStorage + CRUD + import/export). El bundle de producción solo incluye la lectura ligera; el `localStorage`, la importación y la exportación de `projects.json` quedan **únicamente para desarrollo**.
- **Verificación:** `npm run build` confirma que el bundle de producción NO contiene `/admin`, `admin1234`, `AdminPage`, `projectStore` ni lógica del panel (se eliminó el chunk `AdminPage-*.js` que existía antes).
- **Archivos:** `src/App.jsx` (guard `import.meta.env.DEV` para admin), `src/lib/adminAuth.ts` (clave local), `src/lib/projectTypes.ts` (nuevo, tipos compartidos), `src/lib/projects.ts` (nuevo, lectura pública), `src/lib/projectStore.ts` (solo dev), `.env.example`, `vercel.json` (redirect `/admin` → `/`), `src/components/sections/FeaturedProjects.jsx` (usa `projects.ts`).

### 15. Consistencia tipográfica en todo el portafolio
- **Qué se hizo:** Se unificó la jerarquía tipográfica de todas las secciones con una escala coherente en web y móvil. Se corrigieron tamaños, pesos e interlineados inconsistentes:
  - **Eyebrows (etiquetas de sección):** unificados a `text-base sm:text-lg font-semibold tracking-wider` (estándar de `SectionHeading`). Contacto tenía `text-2xl sm:text-3xl font-bold tracking-widest uppercase` (demasiado grandes); ahora coincide. Galería/contenedores de SIMA también alineados.
  - **Títulos de subsección (h2/h3/h4):** unificados a `text-2xl sm:text-3xl font-bold`. Se eliminó el uso de `font-black` y tamaños arbitrarios (`lg:text-[2.15rem]`, `lg:text-4xl`) en los títulos de detalle, pruebas, galería, tecnologías y "detalle del proyecto" de SIMA.
  - **Títulos de tarjetas (h3/h4/h5):** unificados a `text-xl font-bold` (tarjetas de Servicios, Habilidades) y `text-lg sm:text-xl font-bold` (fichas densas de SIMA), con jerarquía clara respecto a los títulos de subsección.
  - **Textos de párrafo:**
    - Secciones principales y final (About, Servicios, Skills, Contacto, SIMA intro): `text-base sm:text-lg leading-relaxed`.
    - Dentro de tarjetas y subsecciones de SIMA: `text-sm sm:text-base leading-relaxed` (se reemplazó el interlineado disperso `leading-7` y el tamaño arbitrario `text-[0.92rem]` por el estándar).
  - **Grupos de la galería de SIMA (Acceso, Operación, Ecosistema):** bajados de `text-2xl sm:text-3xl` a `text-xl sm:text-2xl` para establecer jerarquía frente al título de la galería.
  - **Nota:** el título grande del proyecto destacado en `FeaturedProjects.jsx` (`lg:text-[2.65rem]`) y los índices pequeños con `font-black` (números "01", "02", badges) se conservan, ya que son elementos decorativos/hero intencionales, no parte de la escala de secciones.
- **Para qué sirve:** El lector percibe un orden visual claro: un solo estilo para cada nivel (eyebrow, título de sección, título de subsección, título de tarjeta, cuerpo, etiquetas), sin saltos bruscos de tamaño entre secciones.
- **Ventaja:** Apariencia profesional, consistente y cuidada en cualquier tamaño de pantalla (móvil y escritorio); reduce fricción visual y hace el sitio más fácil de escanear.
- **Archivos:** `src/components/sections/{Contact,Services,Skills,About,SimaProject}.jsx`.
- **Verificación:** `npm run typecheck`, `npm run test:run` (41/41), `npm run lint`, `npm run build` — todos en verde.

### 16. Selector de fondo 3D / 2D (toggle en la barra de navegación)
- **Qué se hizo:** Se añadió un toggle en el navbar (escritorio y menú móvil) que permite elegir entre dos fondos:
  - **3D animado:** el existente `ThreeBackground` (constelación de partículas conectadas, icosaedro wireframe y anillos orbitales con paralaje).
  - **2D estático:** nuevo `StaticBackground`: azul marino oscuro de la paleta con auras radiales sutiles en cian/teal/azul y una textura de puntos muy tenue, sin Canvas ni animación.
  - La preferencia se guarda en `localStorage` (`portfolio-background`) y se aplica en **todo el sitio** (inicio y caso de estudio SIMA), con un crossfade suave de 0.7s al cambiar.
  - **Valor por defecto inteligente:** si el usuario no ha elegido, se usa el 3D solo cuando el dispositivo soporta WebGL y no tiene `prefers-reduced-motion` activo; en caso contrario se carga directo el 2D (recomendado para dispositivos sin WebGL o usuarios que prefieren menos movimiento).
- **Para qué sirve:** No todos los usuarios disfrutan o pueden ejecutar el fondo 3D (consume batería/GPU, puede marear con movimiento, algunos dispositivos no tienen WebGL). El toggle les da el control y la web recuerda su elección entre visitas.
- **Ventaja:** Mejora la accesibilidad (opción de reducir movimiento explícita y persistente), el rendimiento en dispositivos modestos y la percepción profesional del sitio al dejar que cada persona elija la estética.
- **Accesibilidad:** El botón tiene `aria-label`, estado anunciado con `aria-live` (ES/EN) y estilos de foco; respeta `motion-reduce`.
- **Archivos nuevos:** `src/i18n/BackgroundContext.tsx`, `src/i18n/backgroundStateContext.ts`, `src/i18n/useBackground.ts`, `src/components/ui/StaticBackground.tsx`, `src/components/ui/BackgroundToggle.tsx`. Modificados: `src/App.jsx` (provider + `BackgroundLayer` con crossfade), `src/components/layout/Navbar.jsx`, `src/data/translations.ts` (claves `background.*` en ES/EN).
- **Verificación:** `npm run typecheck`, `npm run test:run` (41/41), `npm run lint`, `npm run build` — todos en verde.

### 17. Eliminación del botón "Descargar CV" y del archivo del CV
- **Qué se hizo:** Se eliminó el botón "Descargar CV" del Hero y el archivo PDF de la hoja de vida (`public/cv/HojaDeVida-Sofia-Agredo.pdf`), por contener información delicada que no se quiere exponer públicamente.
- **Limpieza completa:** Se quitaron también la propiedad `cvFile` del perfil (`src/data/profile.ts`), las claves de traducción `cvButton`/`cvAria` (ES/EN) y el icono `Download` del import de `lucide-react` en `Hero.jsx`.
- **Nota de seguridad:** El PDF nunca estuvo versionado en git (solo se conserva `public/cv/.gitkeep`), por lo que no quedó rastro del archivo en el historial del repositorio ni en el bundle de producción.
- **Archivos:** `src/components/sections/Hero.jsx` (botón eliminado), `src/data/profile.ts` (`cvFile` eliminado), `src/data/translations.ts` (claves eliminadas), `public/cv/HojaDeVida-Sofia-Agredo.pdf` (archivo eliminado).
- **Verificación:** `npm run typecheck`, `npm run test:run` (41/41), `npm run lint`, `npm run build` — todos en verde.

---

## Notas

- **Verificaciones técnicas (siempre al final de cada cambio):** `npm run typecheck`, `npm run test:run`, `npm run lint`, `npm run build`. Todos deben quedar en verde.
- **Estado del idioma ES/EN:** El cambio de idioma está correctamente implementado y probado. El `lang` del documento, el `<title>` y la meta descripción se actualizan al alternar; hay pruebas automáticas que lo garantizan.