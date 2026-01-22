# Historias de Usuario – Frontend

> Alcance: **exclusivamente frontend**, basado en los módulos, decisiones y dependencias definidas previamente.
> Nivel: historias listas para planificación (épicas → historias).

---

## ÉPICA 1 – Fundaciones Frontend Comunes

### HU-1.1 – Modelo visual unificado de estados

**Como** usuario operativo
**Quiero** identificar claramente el estado, subestado y bloqueos de cada proceso
**Para** entender rápidamente en qué punto se encuentra cada caso

**Criterios de aceptación**

* Estados visuales consistentes en todos los módulos
* Indicadores de bloqueos y espera externa
* Convención de colores e íconos reutilizable

---

### HU-1.2 – Manejo de estados asincrónicos

**Como** usuario
**Quiero** ver cuándo un proceso está esperando acciones externas
**Para** no asumir que el sistema está detenido o fallando

**Criterios de aceptación**

* Estados “en progreso automático” visibles
* Mensajes claros de espera (IA, pagos, sistemas externos)
* Reintento manual cuando aplique

---

### HU-1.3 – Sistema de notificaciones visuales

**Como** usuario
**Quiero** recibir notificaciones cuando un estado cambia
**Para** reaccionar sin revisar manualmente cada tablero

**Criterios de aceptación**

* Notificaciones por cambios relevantes
* Diferenciación entre info, warning y error
* Historial visual de eventos

---

## ÉPICA 2 – Sistema Kanban Base (Reutilizable)

### HU-2.1 – Kanban genérico reutilizable

**Como** desarrollador frontend
**Quiero** un componente Kanban configurable
**Para** reutilizarlo en todos los módulos operativos

**Criterios de aceptación**

* Configuración dinámica de columnas
* Drag & drop habilitable
* Slots para acciones por tarjeta

---

### HU-2.2 – Indicadores estándar en tarjetas

**Como** usuario
**Quiero** ver rápidamente alertas, bloqueos y esperas en cada tarjeta
**Para** priorizar mi trabajo

**Criterios de aceptación**

* Badges de estado
* Indicadores de retraso
* Feedback visual inmediato

---

## ÉPICA 3 – Gestión de Estudio y Alistamiento

### HU-3.1 – Crear solicitud de estudio

**Como** asesor comercial
**Quiero** iniciar una solicitud de estudio desde un formulario
**Para** comenzar el proceso de arrendamiento

**Criterios de aceptación**

* Formulario validado
* Guardado parcial
* Confirmación visual de creación

---

### HU-3.2 – Visualizar estudios en Kanban

**Como** usuario
**Quiero** ver todas las solicitudes en un tablero Kanban
**Para** gestionar el flujo de estudios

**Criterios de aceptación**

* Estados configurables
* Acciones según estado
* Indicadores de bloqueo

---

### HU-3.3 – Gestión visual de documentos

**Como** usuario
**Quiero** ver el estado de los documentos requeridos
**Para** saber qué falta completar

**Criterios de aceptación**

* Estados: pendiente, recibido, rechazado
* Asociación documento–proceso
* Feedback claro por documento

---

### HU-3.4 – Visualizar interacción del Agente IA

**Como** usuario
**Quiero** ver el estado del Agente IA en cada caso
**Para** entender qué acciones automáticas están ocurriendo

**Criterios de aceptación**

* Estado del agente visible
* Historial de interacciones
* Indicador de error o fallback

---

### HU-3.5 – Visualizar estado de pago del estudio

**Como** usuario
**Quiero** ver el estado del pago del estudio
**Para** saber si el proceso puede continuar

**Criterios de aceptación**

* Estados claros (pendiente, pagado, fallido)
* Actualización automática del flujo

---

### HU-3.6 – Exportar hoja de negociación

**Como** usuario
**Quiero** exportar la hoja de negociación
**Para** compartirla externamente

**Criterios de aceptación**

* Vista consistente
* Descarga exitosa
* Estado de generación visible

---

## ÉPICA 4 – Negociación y Contratación

### HU-4.1 – Gestionar contratos en Kanban

**Como** usuario
**Quiero** visualizar contratos por estado
**Para** controlar su avance

**Criterios de aceptación**

* Flujos diferenciados por tipo de contrato
* Acciones condicionadas al estado

---

### HU-4.2 – Visualizar estado de firmas

**Como** usuario
**Quiero** ver el estado de firmas de un contrato
**Para** detectar bloqueos

**Criterios de aceptación**

* Firmantes visibles
* Estado por firmante
* Feedback ante rechazo

---

### HU-4.3 – Registrar negocio caído

**Como** usuario
**Quiero** registrar el motivo de un negocio caído
**Para** mantener trazabilidad

**Criterios de aceptación**

* Motivo obligatorio
* Catálogo de razones
* Registro persistente

---

## ÉPICA 5 – Gestión de Entrega (Colocación)

### HU-5.1 – Visualizar colocaciones en Kanban

**Como** usuario
**Quiero** ver las colocaciones por estado
**Para** controlar la entrega del inmueble

**Criterios de aceptación**

* Estados definidos
* Indicadores de retraso

---

### HU-5.2 – Vista de calendario de entregas

**Como** usuario
**Quiero** ver las colocaciones en un calendario
**Para** planificar agendas

**Criterios de aceptación**

* Eventos visibles por fecha
* Alertas de conflicto

---

## ÉPICA 6 – Dashboard Analítico y VSM

### HU-6.1 – Visualizar KPIs operativos

**Como** líder operativo
**Quiero** ver KPIs en tiempo real
**Para** medir desempeño

**Criterios de aceptación**

* KPIs actualizados
* Comparación temporal

---

### HU-6.2 – Gráficos comparativos y heatmaps

**Como** usuario analítico
**Quiero** visualizar cuellos de botella
**Para** tomar decisiones de mejora

**Criterios de aceptación**

* Gráficos comparativos
* Heatmaps claros

---

### HU-6.3 – Visualizar VSM analítico

**Como** usuario
**Quiero** ver el flujo completo del proceso
**Para** comparar tiempos reales vs metas

**Criterios de aceptación**

* Etapas del flujo visibles
* Tiempos reales y objetivos
* Drill-down interno

---

### HU-6.4 – Filtros y reportes

**Como** usuario
**Quiero** filtrar y exportar datos
**Para** análisis externo

**Criterios de aceptación**

* Filtros combinables
* Exportación iniciada desde frontend

---

## ÉPICA 7 – Administración

### HU-7.1 – Gestión de usuarios

**Como** administrador
**Quiero** gestionar usuarios y roles
**Para** controlar accesos

**Criterios de aceptación**

* CRUD de usuarios
* Asignación de roles

---

### HU-7.2 – Configurar SLAs y metas

**Como** administrador
**Quiero** definir metas operativas
**Para** medir cumplimiento

**Criterios de aceptación**

* Formularios validados
* Impacto visible en dashboard

---

### HU-7.3 – Configurar scripts del Agente IA

**Como** administrador
**Quiero** configurar flujos conversacionales
**Para** adaptar el comportamiento del agente

**Criterios de aceptación**

* Edición de flujos
* Versionado
* Activación/desactivación

---

**Fin del documento**

