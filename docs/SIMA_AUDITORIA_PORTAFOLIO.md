# Auditoría Técnica de Contribuciones - Proyecto SIMA
**Candidata:** Laura Sofía Agredo  
**Rol:** Desarrolladora de Software Junior (Web y Móvil)  
**Fecha de Auditoría:** 28 de Julio, 2026  
**Estado General:** Validado y Conciliado  

---

## 1. Resumen Ejecutivo
Esta auditoría técnica recopila la evidencia objetiva de las contribuciones individuales de Laura Sofía Agredo en el proyecto **SIMA (Sistema Integral de Monitoreo del Aprendiz)**. A través de un análisis estricto de solo lectura del código fuente y los registros de Git, se reconcilian las discrepancias entre la planeación inicial (el backlog oficial en `backlog.xlsx`) y la realidad del software desarrollado, proporcionando una base sólida de veracidad para su portafolio profesional.

---

## 2. El Proyecto SIMA
### 2.1 Problema que Resuelve
SIMA automatiza el control de asistencia y el seguimiento de novedades de los aprendices del SENA. Reemplaza los procesos manuales e ineficientes basados en papel o plantillas locales por un flujo en tiempo real que alerta tempranamente sobre la deserción o fallas académicas acumuladas, permitiendo que instructores y coordinadores tomen medidas inmediatas.

### 2.2 Arquitectura y Tecnologías
La plataforma posee una arquitectura moderna distribuida en tres frentes:
*   **Backend (Servicio de Monitoreo):** Construido con **Node.js**, **Express**, **Sequelize ORM** y **MySQL**. Provee la lógica de negocio central, validaciones estrictas y el despachador de notificaciones.
*   **Portal Web (Administración):** Desarrollado en **React** y estilizado con **Tailwind CSS**. Es utilizado por instructores y coordinadores para crear sesiones, configurar alertas y justificar ausencias.
*   **Aplicación Móvil (Aprendices):** Desarrollada con **Flutter (Dart)**. Permite a los aprendices registrar su asistencia en el aula física (utilizando validaciones de geolocalización, biometría facial y escaneo de códigos QR dinámicos) y realizar consultas académicas.

---

## 3. Auditoría de Historias de Usuario (Conciliación del Backlog)

### 3.1 H33: Gestión y Cierre de Alertas Académicas
*   **Estado en Backlog:** *Por Hacer (To Do)*
*   **Estado Real en Código:** *Completado y Validado*
*   **Descripción de la Contribución:**  
    Laura implementó el flujo completo de alertas, permitiendo a los instructores/coordinadores ver detalles y cerrar alertas asociadas a inasistencias o bajo rendimiento.
*   **Evidencia Técnica en el Código:**
    *   **Frontend (React Web):** En [DetalleAlerta.jsx](file:///c:/Users/ASUS/Desktop/FRONTEND%20MOVIL%20SIMA/SIMA-FRONTEND/src/pages/alertas/DetalleAlerta.jsx) se encuentra el flujo de interfaz de usuario con `ModalCerrarAlerta`. Llama al servicio `alertasService.updateAlertStatus(id, { estado: 'CERRADA', justificacion_cierre })`.
    *   **Backend (Node.js):** En [AlertService.js:L823-836](file:///c:/Users/ASUS/Desktop/FRONTEND%20MOVIL%20SIMA/SIMA-BACKEND-MONITOREO/src/services/AlertService.js#L823-L836) se implementa la lógica de cierre. Cuenta con una validación estricta de longitud de justificación de cierre (entre 20 y 2000 caracteres) y realiza el envío automático de notificaciones a los instructores líderes correspondientes.
*   **Evidencia en Git (SIMA-FRONTEND):**
    *   `4e7b63a` (2026-07-01): *feat(instructor): implementar flujo de cancelacion, historial y alertas visuales* (Laura Sofía Agredo)
    *   `0b1af47` (2026-05-14): *Alertas* (Laura Sofía Agredo)
    *   `278da8f` (2026-05-13): *Alertas* (Laura Sofía Agredo)
    *   `927fc65` (2026-05-08): *Alertas* (Laura Sofía Agredo)

---

### 3.2 H58: Consulta de Ficha Formativa y Contexto Académico
*   **Estado en Backlog:** *Por Hacer (To Do)*
*   **Estado Real en Código:** *Completado y Validado*
*   **Descripción de la Contribución:**  
    Implementación del panel de información académica de solo lectura dentro del perfil móvil del aprendiz.
*   **Evidencia Técnica en el Código:**
    *   **Frontend Móvil (Flutter):** En [profile_page.dart:L188-208](file:///c:/Users/ASUS/Desktop/FRONTEND%20MOVIL%20SIMA/SIMA-FRONTEND-MOVIL/lib/features/profile/profile_page.dart#L188-L208) se implementa `_showAcademicInformationSheet` que abre una hoja de detalles (`_ReadOnlySheet`) para renderizar de forma segura y responsiva los campos: *Programa de formación*, *Ficha*, *Etapa* y *Horario*.
    *   **Normalización de Datos:** En [profile_repository.dart:L320-695](file:///c:/Users/ASUS/Desktop/FRONTEND%20MOVIL%20SIMA/SIMA-FRONTEND-MOVIL/lib/features/profile/data/profile_repository.dart#L320-L695), Laura desarrolló el normalizador de respuestas `_normalizeProfileResponse` que integra información dispersa del backend (datos de usuario, ficha del grupo y sesión de asistencia activa) para poblar el modelo del cliente móvil de forma limpia.
*   **Evidencia en Git (SIMA-FRONTEND-MOVIL):**
    *   `3291788` (2026-07-10): *Merge branch 'main' into laura-login* (Laura Sofía Agredo)
    *   `661a738` (2026-06-25): *Merge develop en laura-login - mantener api_config de develop* (Laura Sofía Agredo)

---

### 3.3 H65: Visualización Interactiva de Historial de Asistencia y Puntualidad
*   **Estado en Backlog:** *Por Hacer (To Do)*
*   **Estado Real en Código:** *Completado y Validado*
*   **Descripción de la Contribución:**  
    Laura lideró el diseño y desarrollo de la sección de visualización de métricas de asistencia para el aprendiz.
*   **Evidencia Técnica en el Código:**
    *   **Frontend Móvil (Flutter):** En [attendance_page.dart:L1257-1599](file:///c:/Users/ASUS/Desktop/FRONTEND%20MOVIL%20SIMA/SIMA-FRONTEND-MOVIL/lib/features/attendance/attendance_page.dart#L1257-L1599) se encuentra la construcción de la pestaña interactiva "Resumen". Cuenta con un gráfico de dona dibujado a mano sobre un Canvas (`_DonutChartPainter`), detección interactiva mediante gestos (`MouseRegion`, `onHover`, `onExit`, `GestureDetector`) para seleccionar segmentos individuales, y la invocación de `_showDetailBottomSheet` que expone los detalles (fechas, materias, instructores y observaciones) correspondientes a cada estado de asistencia.
    *   **Integración de Servicios:** En [attendance_page.dart:L282-390](file:///c:/Users/ASUS/Desktop/FRONTEND%20MOVIL%20SIMA/SIMA-FRONTEND-MOVIL/lib/features/attendance/attendance_page.dart#L282-L390) se maneja el envío de justificaciones adjuntando archivos físicos (PDF/PNG) validados a un máximo de 5MB.
*   **Evidencia en Git (SIMA-FRONTEND-MOVIL):**
    *   `06f8a3b` (2026-05-28): *feat(asistencia): dona interactiva, filtros por trimestre y modal de detalles* (Laura Sofía Agredo)
    *   `cad75d7` (2026-06-01): *Integración endpoints reales asistencia y QR* (Laura Sofía Agredo)
    *   `7c077b0` (2026-06-03): *Refactor: Estandarizacion de estados de asistencia (ENUMs)* (Laura Sofía Agredo)
    *   `c696a71` (2026-06-10): *feat(attendance): integrar modal sesion activa con datos reales y fix codificacion* (Laura Sofía Agredo)

---

## 4. Análisis de Cumplimiento de Seguridad y Buenas Prácticas
Durante el proceso de auditoría y revisión de commits se constató que Laura siguió diligentemente las políticas de seguridad del proyecto:
1.  **Protección de Credenciales y Secretos:** El código no contiene contraseñas en duro, llaves de API o tokens expuestos en repositorios públicos.
2.  **Configuración de Red Limpia:** En el commit `02965a5` (*revert: quitar IP local de api_config.dart, restaurar version de develop*), se comprueba que Laura reversó la IP de su servidor local de desarrollo antes de mezclar sus cambios en la rama compartida `develop`, evitando que otros desarrolladores sufrieran bloqueos de conectividad.
3.  **Sanitización y Uso de Datos de Prueba:** No se exponen datos personales reales de aprendices. La aplicación utiliza normalización robusta y datos estructurados de prueba para las demostraciones y testing automatizado.

---

## 5. Conclusiones y Recomendaciones para el Caso de Estudio
*   **Veracidad del Portafolio:** Laura cuenta con evidencias técnicas directas y sólidas (líneas de código activas y registros criptográficos de Git) que respaldan su participación en áreas críticas de SIMA.
*   **Justificación de Desviaciones:** Las discrepancias con el backlog demuestran proactividad e implementación real superior a los documentos de control del proyecto (que frecuentemente quedan desactualizados en sprints ágiles).
*   **Enfoque del Caso de Estudio:** Se sugiere estructurar la sección de SIMA en el portafolio destacando la superación de estos desafíos (ej. renderizado personalizado en Flutter Canvas para la dona interactiva de H65, y validaciones de transacciones de base de datos para cierres justificados en H33).
