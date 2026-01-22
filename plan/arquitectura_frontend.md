# Arquitectura Frontend – Visión General

## 1. Propósito
Este documento define la **arquitectura frontend oficial** del proyecto. Todo lo aquí descrito se considera **decisión cerrada**, salvo que se indique explícitamente lo contrario.

---

## 2. Principios Arquitectónicos (CERRADO)
- Arquitectura orientada a dominio
- Microfrontends con autonomía real
- React como capa de render (no negocio)
- Event‑driven frontend
- Trazabilidad de procesos y métricas desde el diseño
- Bajo acoplamiento entre módulos

---

## 3. Arquitectura Global (CERRADO)

### 3.1 Microfrontend
- Cada microfrontend representa un dominio funcional
- Desarrollo y despliegue independientes
- Sin dependencias directas entre MFEs

### 3.2 Shell / Host
- Orquesta la carga de MFEs
- Contiene el **Domain Event Mediator**
- Provee layout, contexto y dependencias compartidas

---

## 4. Comunicación entre Módulos (CERRADO)
- Prohibida comunicación directa MFE ↔ MFE
- Comunicación exclusivamente vía **eventos de dominio**
- Mediator centralizado en el Shell

---

## 5. Arquitectura Interna por Módulo (CERRADO)

Cada módulo implementa:
- **Domain**: estados, eventos, reglas
- **Application**: casos de uso y orquestación
- **Infrastructure**: APIs, sockets, adapters
- **UI**: React components

La estructura grita dominio (Scream Architecture).

---

## 6. Patrones Utilizados (CERRADO)
- Domain Event Mediator
- Adapter Pattern
- Facade Pattern
- State‑machine‑like
- Observer

---

## 7. Decisiones Funcionales Clave (CERRADO)
- Kanban reutilizable por configuración
- Dashboard analítico desacoplado
- VSM solo analítico

---

**Fin del documento**

