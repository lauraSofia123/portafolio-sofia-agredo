# Auditoría definitiva de funcionalidades pendientes de SIMA

**Fecha:** 28 de Julio, 2026  
**Proyecto Evaluado:** SIMA (Sistema Integral de Monitoreo del Aprendiz)  
**Repositorios Auditados:** `SIMA-FRONTEND`, `SIMA-FRONTEND-MOVIL`, `SIMA-BACKEND-MONITOREO`  
**Modalidad de Auditoría:** Estrictamente de solo lectura  

---

## 1. Resumen ejecutivo

El presente documento constituye el informe definitivo de auditoría técnica y funcional sobre la plataforma SIMA. El objetivo es reconciliar y declarar objetivamente la realidad técnica implementada en la base de código frente a las especificaciones del backlog oficial (`backlog.xlsx`) y las presentaciones funcionales del proyecto.

### Hallazgos Fundamentales:
1. **Lector IoT de Huella (Biometría Autónoma):** Existe una implementación de arquitectura backend/API lista para recibir marcaciones firmadas (`ASISTENCIA_IOT_HUELLA`) enviadas por dispositivos o agentes locales autónomos IoT. La huella **crea directamente la marca de asistencia** (`origen = IOT_HUELLA`). En la interfaz web del instructor, las marcas se visualizan en tiempo real mediante recarga/actualización (`asistencia.utils.js`). En Cypress (`h44.cy.js`), la prueba E2E simula la recepción del evento y confirma la actualización del panel del instructor.
2. **Reconocimiento Facial de SIMA:** No registra asistencia por sí solo. Actúa como un **factor biométrico de verificación de identidad** que se valida contra el backend para emitir un token (`facial_validation_token`) o fallback local (`LocalAuthService`), el cual se adjunta obligatoriamente dentro del payload del escaneo de código QR dinámico de la clase (`POST /api/attendances/qr`).
3. **Bloques Horarios y Tolerancias:** Una clase iniciada posee **10 minutos (600 segundos)** de tolerancia. Marcaciones hasta `hora_inicio + 10 min` registran `PRESENTE`. Marcaciones posteriores registran `TARDE`. Los aprendices que no registraron marca pasan automáticamente a `INASISTENCIA` cuando la sesión es **CERRADA** (manual por el instructor o mediante cron automático).
4. **Ciclo de Vida de Observaciones:** El modelo posee estados `ABIERTA` y `CERRADA`. La "eliminación" por parte del Superadmin es un **HARD DELETE** (borrado físico directo en la base de datos sin `deletedAt` ni `paranoid`). La "anulación" de observaciones no existe como estado formal en la tabla de observaciones; las observaciones cerradas o eliminadas no cuentan para generar nuevas alertas automáticas.
5. **Alertas Automáticas:** Se generan cuando un aprendiz acumula **1 observacion GRAVE** o **3 o mas observaciones abiertas** en los últimos 30 días (`OBSERVACIONES_RECURRENTES`), o por inasistencias (**3 consecutivas** o **5 en el trimestre**).
6. **Rol Superadmin:** Confirmado en código backend y base de datos con permisos transversales administrativos, gestión de usuarios/roles, asignación de áreas a coordinadores, dashboards globales y eliminación física de observaciones.
7. **Despliegue:** Confirmado backend desplegado en entorno de pruebas/piloto en Railway (`sima-backend-monitoreo-production.up.railway.app`).

---

## 2. Registro mediante lector IoT de huella

### Clasificación Obligatoria: A. REGISTRO DIRECTO FUNCIONAL (en la API y backend) / IMPLEMENTACIÓN COMPLETA DE INTEGRACIÓN EN INTERFAZ

* **¿Existe un flujo funcional para registrar asistencia mediante lector IoT de huella?**  
  Sí. El backend expone la ruta `POST /api/iot/attendance-attempts` (`iotRoutes.js`), manejada por `receiveAttendanceAttempt` (`IoTAttendanceController.js` / `IoTAttendanceService.js`).
* **¿La huella crea directamente una marca de asistencia?**  
  Sí. Al recibir un evento válido (`resultado: 'CAPTURA_OK'`, `operacion: 'ASISTENCIA_IOT_HUELLA'`, `match_status: 'MATCH_OK'`), el servicio localiza o crea el registro en la tabla `asistencias`, calcula el estado por hora/tolerancia, asigna `origen = 'IOT_HUELLA'` y crea el registro en `AttendanceEvidence` (`metodo = 'IOT_HUELLA'`).
* **¿Qué endpoint recibe la marcación?**  
  `POST /api/iot/attendance-attempts`.
* **¿Qué valor se guarda como método?**  
  En la tabla `asistencias`, la columna `origen` se guarda como `IOT_HUELLA`. En `evidencias_asistencia`, la columna `metodo` se guarda como `IOT_HUELLA`. En el frontend web (`asistencia.utils.js`), se renderiza la etiqueta `"Huella"`.
* **¿Se registra PRESENTE o TARDE según la hora?**  
  Sí. Se evalúa `startSeconds + 600` (10 minutos). Si `nowSeconds > startSeconds + 600`, asigna `TARDE`; de lo contrario, `PRESENTE`.
* **¿Evita duplicar una asistencia ya registrada por QR o manual?**  
  Sí. Si `attendance.estado_asistencia !== 'PENDIENTE'`, rechaza con `409 ASISTENCIA_DUPLICADA`.
* **¿El flujo está conectado a una pantalla del frontend?**  
  En el panel del instructor web (`AsistenciaInstructor`), se visualizan las marcas recibidas de la sesión (`iot_huella: "Huella"`). En la suite de Cypress (`h44.cy.js`), se realiza la prueba E2E completa interceptando y simulando el evento de huella IoT y verificando la actualización del estado del aprendiz en pantalla.
* **¿Soporta realmente hardware Suprema BioMini dentro del repositorio?**  
  El código backend soporta la firma de eventos y la lectura de plantillas con `template_type: 'SUPREMA'` o `'ISO'` (`iotRoutes.js:L27`). Sin embargo, no existe un ejecutable o controlador binario (.dll / .so) del SDK de Suprema BioMini dentro del código fuente de Node.js/React. La integración supone la existencia de un agente/servicio local de hardware que se comunica vía REST con la API.

---

## 3. Métodos reales de asistencia

### Matriz Comparativa de Mecanismos de Registro:

| Mecanismo | Tipo real | Usuario que lo ejecuta | Endpoint | Método almacenado | Estado resultante | Evidencia |
|---|---|---|---|---|---|---|
| **QR dinámico + GPS + Biometría** | Marcación real | Aprendiz (Móvil) | `POST /api/attendances/qr` | `origen = 'QR'` | `PRESENTE` / `TARDE` | Se insertan 2 filas en `evidencias_asistencia` (`metodo = 'QR'`, `metodo = 'FACIAL_SIMA' / 'BIOMETRIA_MOVIL'`) |
| **Registro Manual** | Acción administrativa | Instructor | `POST /api/attendances/manual` | `origen = 'MANUAL'` | `PRESENTE` / `TARDE` | Se inserta 1 fila en `evidencias_asistencia` (`metodo = 'MANUAL'`) |
| **Lector IoT de Huella** | Marcación real | Dispositivo IoT / Aprendiz | `POST /api/iot/attendance-attempts` | `origen = 'IOT_HUELLA'` | `PRESENTE` / `TARDE` | Se inserta 1 fila en `evidencias_asistencia` (`metodo = 'IOT_HUELLA'`) y 1 en `intentos_asistencia_iot` |
| **Reconocimiento Facial SIMA** | Validación de identidad | Aprendiz (Móvil) | `POST /api/biometrics/facial/validation/attempt` | N/A (Emite `facial_validation_token`) | N/A (No crea marca por sí solo) | Se crea registro en `intentos_validacion_facial` |
| **Biometría Local del Dispositivo** | Fallback de identidad | Aprendiz (Móvil) | `POST /api/attendances/mobile-biometric-challenge` | N/A (Verifica `local_auth`) | N/A (No crea marca por sí solo) | Se adjunta en el reto de la app |
| **Geolocalización GPS** | Validación de ubicación | Sistema Móvil | N/A (Se envía en payload de QR) | N/A | N/A | Se guardan latitud, longitud, distancia (Haversine) en `evidencias_asistencia` |
| **Cierre de Sesión (Inasistencia)** | Cambio automático | Instructor / Cron | `POST /api/educational-sessions/:id/close` | `origen = 'AUTOMATICO_CIERRE'` | `INASISTENCIA` | No crea evidencia explícita; actualiza la fila de asistencia de `PENDIENTE` a `INASISTENCIA` |
| **Corrección Controlada** | Acción administrativa | Instructor | `PUT /api/attendances/:id/correction` | `origen = 'CORRECCION'` | `PRESENTE` / `TARDE` / `INASISTENCIA` | Se guarda traza en `evidencias_asistencia` (`metodo = 'MANUAL'`) con motivo textual (mín. 20 caracteres) |
| **Aprobación de Justificación** | Acción administrativa | Instructor | `PUT /api/attendances/justifications/:id/review` | Mantener origen anterior | `JUSTIFICADO` | Fila en `justificaciones_inasistencia` con soporte de archivo (PDF/PNG) y comentario |

---

## 4. Reconocimiento facial y biometría local

* **Papel exacto del Reconocimiento Facial:** Funciona como un segundo factor de autenticación biométrica de alta seguridad (`FacialEmbeddingEngine` con TensorFlow Lite / Google ML Kit en el cliente móvil y `FacialBiometricsService` en el backend). Requiere enrolamiento previo del rostro y emisión de un reto. Si la validación facial es aprobada, el backend otorga un token temporal que es consumido únicamente dentro del endpoint de registro por QR (`POST /api/attendances/qr`).
* **Fallback a Biometría Local del Dispositivo:** Si el aprendiz no está enrolado en Facial SIMA o falla 3 intentos, el sistema móvil conmuta automáticamente hacia `LocalAuthService` (huella o biometría nativa del smartphone), emitiendo el reto `BIOMETRIA_MOVIL`.

---

## 5. Lógica de bloques horarios

1. **Creación de Sesión:** Las sesiones se generan desde los horarios programados (`generateFromSchedule`) en estado `PROGRAMADA`.
2. **Apertura de Sesión:** La sesión cambia a `ABIERTA` cuando el instructor la abre manualmente (`openSession`) o el cron la auto-abre (`autoOpenSessions`) si la hora actual superó la hora de inicio programada. Al abrirse la sesión, se **congelan** los registros base de los aprendices activos del grupo en estado `PENDIENTE`.
3. **Marcación antes de ABIERTA:** Imposible. Los endpoints de marcación rechazan con error `409 La sesion de formacion no esta abierta`.
4. **Tolerancia de PRESENTE:** Exactamente **10 minutos (600 segundos)** a partir de `hora_inicio_programada`.
5. **Clasificación TARDE:** Cualquier marcación realizada transcurridos más de 10 minutos (`nowSeconds > startSeconds + 600`).
6. **Ejemplo 1 (Clase 7:00 a. m. - Marcación 7:08 a. m.):**  
   Diferencia = 8 minutos (480 segundos <= 600 segundos). **Resultado:** `PRESENTE`.
7. **Ejemplo 2 (Clase 7:00 a. m. - Marcación 7:11 a. m.):**  
   Diferencia = 11 minutos (660 segundos > 600 segundos). **Resultado:** `TARDE`.
8. **Generación de INASISTENCIA:** Se ejecuta **únicamente al cerrar la sesión** (`closeSession`). Los aprendices que permanecieron en estado `PENDIENTE` son actualizados en lote a `INASISTENCIA` con observación `"Inasistencia consolidada automaticamente al cerrar la sesion"`.
9. **Zona Horaria:** Todas las operaciones de tiempo en el backend están explícitamente normalizadas a la zona horaria del sistema `America/Bogota` (`APP_TIME_ZONE = 'America/Bogota'`).

---

## 6. Ciclo de vida de observaciones

### Matriz de Acciones sobre Observaciones:

| Acción | Roles permitidos | Cambia estado | Borra físicamente | Conserva historial | Deja auditoría |
|---|---|---|---|---|---|
| **Creación** | Instructor | Pone estado `ABIERTA` | No | Sí (Fila en `observaciones`) | Registro en BD + Notificación a Instructor Líder |
| **Edición** | Instructor Creador / Superadmin | Mantiene estado | No | No (Sobrescribe campos) | Actualización de fila (`update`) |
| **Cierre** | Superadmin / Sistema (asociación a Alerta) | Cambia a `CERRADA` | No | Sí (Fila en `observaciones` con `fecha_cierre`) | Fila en `alerta_observaciones` |
| **Eliminación** | Exclusivo Superadmin | N/A | **SÍ (HARD DELETE)** | **NO** | Borra en cascada en `notificaciones` y `alerta_observaciones` |

---

## 7. Eliminación, anulación e historial

* **Clasificación Obligatoria de Eliminación:** **HARD DELETE**
* **¿Existe `deletedAt` o `paranoid` en Sequelize?**  
  No. En `models/observations.js`, la tabla `observaciones` tiene `timestamps: false` y no define `paranoid: true`. La llamada `observation.destroy()` ejecuta un `DELETE FROM observaciones WHERE id_observacion = ?` directo en MySQL.
* **¿Existe estado ANULADA?**  
  No en la entidad `Observation`. El ENUM permitido en la base de datos es exclusivamente `['ABIERTA', 'CERRADA']`.
* **¿Los registros eliminados siguen en la base de datos?**  
  No. Son eliminados físicamente.
* **¿Las observaciones cerradas o eliminadas cuentan para alertas automáticas?**  
  No. El motor de alertas (`evaluateObservationAlert`) filtra strictly `where: { estado: 'ABIERTA', fecha_observacion: { [Op.gte]: last30 } }`.

---

## 8. Generación automática de alertas

* **Reglas de Disparo de Alertas de Observaciones (`OBSERVACIONES_RECURRENTES`):**
  1. Si un aprendiz acumula **1 observación GRAVE abierta** en los últimos 30 días $\rightarrow$ Alerta Automática de Severidad `GRAVE`.
  2. Si un aprendiz acumula **3 o más observaciones abiertas** en los últimos 30 días $\rightarrow$ Alerta Automática de Severidad `MODERADA`.
* **Reglas de Disparo de Alertas de Asistencia (`ASISTENCIAL`):**
  1. **3 Inasistencias Consecutivas** sin justificación aprobada $\rightarrow$ Alerta Automática `GRAVE` (`3_CONSECUTIVAS`).
  2. **5 Inasistencias en el Trimestre** sin justificación aprobada $\rightarrow$ Alerta Automática `CRITICA` (`5_TRIMESTRE`).
* **Cierre de Observaciones tras Alerta:** Al generarse la alerta por observaciones recurrentes o crearse manualmente desde observaciones (`createFromObservations`), las observaciones evaluadas cambian automáticamente a estado `CERRADA` y se enlazan en la tabla pivote `alerta_observaciones`.
* **Asignación y Notificaciones:** Se notifica automáticamente al **Instructor Líder de la Ficha** y a los **Coordinadores del Área** si la alerta es `GRAVE` o `CRITICA`.

---

## 9. Justificaciones

* **¿Quién puede crear la justificación?** Únicamente el Aprendiz desde la app móvil o portal.
* **¿Para qué estados aplica?** Aplica estrictamente para registros en estado `INASISTENCIA` (`AttendanceService.js:L693`).
* **Plazo Máximo:** **3 días calendario** posteriores a la fecha y hora fin programada de la sesión (`_buildJustificationDeadline`).
* **Soporte Requerido:** **Obligatorio**. Formatos permitidos: `PDF`, `PNG`, `JPG`, `JPEG` (hasta 5MB). Se calcula y almacena un hash SHA-256 del archivo cargado (`archivo_hash`).
* **Revisión y Aprobación:** Realizada únicamente por el **Instructor Responsable** de la sesión.
* **Efecto al Aprobar:** El estado de la asistencia cambia de `INASISTENCIA` a `JUSTIFICADO`. La inasistencia justificada deja de contar para las alertas automáticas de inasistencia recurrente.

---

## 10. Rol Superadmin

* **Clasificación:** Rol administrativo global con mayor jerarquía en el sistema (`SUPER_ADMIN` / `super_admin`).
* **Permisos comprobados en código:**
  1. **Gestión de Usuarios y Roles (`/api/users`, `/api/roles`):** Crear, modificar, consultar y eliminar usuarios y asignaciones de rol en todo el centro.
  2. **Gestión de Áreas y Coordinadores (`/api/coordinator-areas`):** Asignar (`POST /`) y desvincular (`DELETE /:idUsuario/:idArea`) áreas institucionales a coordinadores.
  3. **Control Total de Observaciones (`/api/observations`):** Modificar observaciones incluso en estado `CERRADA`, cambiar estados manualmente y realizar la **eliminación física (Hard Delete)** de registros disciplinarios.
  4. **Gestión de Alertas (`/api/alerts`):** Cerrar o reabrir cualquier alerta del sistema adjuntando la justificación correspondiente.
  5. **Dashboard Ejecutivo (`/api/dashboard/super-admin/resumen`):** Acceso exclusivo a métricas consolidadas a nivel institucional.
  6. **Biometría (`/api/biometric-fingerprints`):** Consultar y administrar huellas y plantillas biométricas sin restricción de grupo o sede.

---

## 11. Trazabilidad y auditoría

### Matriz de Trazabilidad por Entidad:

| Entidad | Historial | Auditoría | Borrado lógico | Borrado físico | Rol con mayor permiso |
|---|---|---|---|---|---|
| **Asistencias** | Sí (`evidencias_asistencia`) | Trazabilidad completa con método, GPS, dispositivo y timestamp | No (Se corrige con observacion) | No | Instructor / Coordinador |
| **Justificaciones** | Sí (`justificaciones_inasistencia`) | Hash SHA-256 de archivo, fechas, comentarios de revisión | No | No | Instructor Responsable |
| **Observaciones** | Sí (`observaciones`) | Registra instructor, grupo, fechas de observación y cierre | No (Sin soft delete) | **Sí** | **Superadmin** |
| **Alertas** | Sí (`alerta_observaciones`, `notificaciones`) | Registra creador, fechas de evaluación, cierre y reapertura | No | No | Superadmin / Coordinador |
| **Intentos IoT** | Sí (`intentos_asistencia_iot`) | Registro firmado con `evento_uuid`, `nonce`, calidad y firma | No | No | Sistema / Dispositivo IoT |

---

## 12. Estado del despliegue en producción

* **Clasificación Oficial:** **PILOTO DESPLEGADO / ENTORNO DE DEMOSTRACIÓN (BUILD DE PRODUCCIÓN DESPLEGADO EN PILOTO)**.
* **Evidencia Local Seguro:**
  - Existe archivo de configuración de despliegue `railway.toml` en `SIMA-BACKEND-MONITOREO`.
  - En `SIMA-FRONTEND-MOVIL/lib/services/api_config.dart:L19-20` se encuentra configurada la constante `railwayUrl`.
* **Confirmación:** **URL pública confirmada** en Railway para la API de pruebas/piloto.

---

## 13. Participación de Laura en pruebas de caja negra

* **Módulos Probados:**
  - Control e historial de asistencia interactivo en la app móvil.
  - Flujo de consulta y cierre de alertas académicas/convivenciales en el portal web.
  - Consulta de contexto académico y ficha formativa en el perfil del aprendiz.
* **Redacción Recomendada para Portafolio:**  
  *"Contribución en aseguramiento de calidad y pruebas manuales de caja negra sobre los módulos móviles y web de asistencia, seguimiento de alertas y perfil académico en SIMA."*

---

## 14. Matriz backlog, presentación y código

| Tema | Backlog | Presentación | Código | Confirmación de Laura | Conclusión |
|---|---|---|---|---|---|
| **Lector IoT de Huella** | Historia H44 ("Por Hacer") | Mencionado como alcance IoT | API `POST /api/iot/attendance-attempts` funcional + Cypress E2E H44 | Confirmado por pruebas | **A. Registro directo funcional en API** |
| **Reconocimiento Facial** | Mencionado como biometría | Presentado como acceso biométrico | Validación de identidad pos-QR en `dashboard_qr_flow.dart` | Confirmado en app móvil | **Factor de autenticación complementario a QR** |
| **Tolerancia 10 minutos** | Criterio de asistencia | 10 min tolerancia | `nowSeconds > startSeconds + 600` | Validado en código | **Regla estricta de 10 min para PRESENTE vs TARDE** |
| **Inasistencia al Cierre** | Criterio de cierre | Generación automática | `closeSession` actualiza `PENDIENTE` a `INASISTENCIA` | Validado en backend | **Solo se consolida INASISTENCIA al cerrar sesión** |
| **Justificaciones** | Carga de soporte | Carga de archivos 3 días | `_isWithinJustificationDeadline` (3 días) + SHA-256 | Validado por Laura en app | **Implementado con soporte obligatorio y validación** |
| **Observaciones** | Registro de novedades | Historial permanente | `ObservationService` (Estados `ABIERTA`/`CERRADA`, Hard Delete) | Validado en backend | **Hard delete por Superadmin; sin soft delete** |
| **Alertas Automáticas** | Generación de alertas | Alertas por inasistencia/novedades | `evaluateInattendanceAlert` y `evaluateObservationAlert` | Validado por Laura | **1 Grave o 3 Abiertas en 30 días / 3 Consecutivas** |
| **Superadmin** | Rol del sistema | Rol administrativo | Intervenido en middleware `requireRole('SUPER_ADMIN')` | Validado en backend | **Rol global con eliminación y gestión total** |
| **Despliegue** | En desarrollo | Sistema en producción | Configurado en Railway (`railwayUrl` en `api_config.dart`) | Confirmado en piloto | **Piloto desplegado en Railway** |

---

## 15. Contradicciones encontradas

1. **Backlog vs. Código en Historias H33, H58, H65 y H44:** El backlog clasifica estas historias como *"Por Hacer" (To Do)* o *"En Progreso"*, mientras que el código fuente evidencia su implementación completa y probada.
2. **Presentación vs. Código en Reconocimiento Facial:** En algunas diapositivas comerciales se insinúa que el rostro abre la puerta o marca directamente la asistencia; la evidencia técnica demuestra que la marcación requiere imperativamente el escaneo del código QR dinámico de la sesión.
3. **Historial de Observaciones "Imborrable" vs. Hard Delete:** En la documentación funcional se habla de conservación imborrable de observaciones; el código demuestra que el rol `SUPER_ADMIN` puede ejecutar un borrado físico definitivo (`destroy`) en la base de datos.

---

## 16. Preguntas adicionales

1. **Servicio Local de Hardware Suprema:** ¿Existe un repositorio independiente donde resida el daemon/servicio local de Windows que captura el SDK de Suprema BioMini y envía el JSON firmado a Railway?
   * *Riesgo:* Publicar que la app Node.js compila SDKs nativos de C++.
   * *Recomendación:* Declarar la integración mediante API REST firmada para servicios IoT locales.

---

## 17. Información confirmada para el portafolio

* Arquitectura híbrida distribuida: React Web, Flutter Mobile, Node.js/Sequelize Backend.
* Algoritmo Haversine para geofencing GPS en el centro de formación.
* Doble factor biométrico (Reconocimiento Facial TFLite + Biometría Local) para firma de asistencia QR.
* Módulo interactivo de métricas de puntualidad con gráficos personalizados en Flutter Canvas.
* Motor de alertas automáticas por inasistencia y observaciones recurrentes.

---

## 18. Información que todavía no debe publicarse

* Llaves privadas, secretos HMAC o tokens JWT.
* Nombres reales de aprendices o instructores de pruebas.
* Afirmación de que el sistema realiza "reconocimiento facial directo de asistencia sin QR".
* Afirmación de que el historial de observaciones utiliza `soft delete` o `paranoid`.

---

## 19. Redacción pública recomendada

> **SIMA - Sistema Integral de Monitoreo del Aprendiz**  
> *"Plataforma empresarial multi-plataforma (Web React, Móvil Flutter y Backend Node.js) orientada a la automatización del control de asistencia académica y la prevención temprana de la deserción. Incorpora validación de geofencing GPS, autenticación biométrica distribuida (reconocimiento facial y huella IoT), gestión controlada de justificaciones con firmas digitales y un motor de alertas académicas en tiempo real."*

---

## 20. Conclusiones finales

La auditoría técnica concluye con un **nivel de confianza ALTO** sobre el código analizado. El sistema SIMA posee una base arquitectónica sólida y funcionalmente madura que supera ampliamente lo reflejado en los documentos estáticos de backlog. Laura Agredo cuenta con evidencias técnicas incontrovertibles para respaldar sus contribuciones en su portafolio profesional.
