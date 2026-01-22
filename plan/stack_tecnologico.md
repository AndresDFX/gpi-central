# Stack Tecnológico y Reglas de Uso Frontend

## 1. Propósito

Este documento define el **stack tecnológico frontend oficial**, las **reglas obligatorias de uso** y la **estructura de carpetas del monorepo**. Todo lo aquí descrito se considera **decisión cerrada** para la implementación.

---

## 2. Entorno y Monorepo (CERRADO)

### 2.1 Runtime y Tooling

* **Bun** como runtime y package manager
* **bunx** para ejecución de CLI y tooling
* **Nx** como gestor de monorepo

Ejemplo de inicialización:

```bash
bunx create-nx-workspace --pm bun
```

### 2.2 CI / Infraestructura

* No se implementa CI/CD en esta etapa
* El foco está en arquitectura y dominio

---

## 3. Estructura del Monorepo Nx (CERRADO)

### 3.1 Organización General

```txt
apps/
  shell/                 # Host principal y Domain Event Mediator
  estudio-mfe/           # Microfrontend de Estudio y Alistamiento
  negociacion-mfe/       # Microfrontend de Negociación
  entrega-mfe/           # Microfrontend de Entrega
  dashboard-mfe/         # Microfrontend Analítico

libs/
  shared/                # Código compartido (UI, utils, types)
  domain-events/         # Contratos y tipos de eventos de dominio
  ui-kit/                # Componentes UI reutilizables (Tailwind)
```

### 3.2 Reglas del Monorepo

* `apps/` contiene **solo aplicaciones ejecutables**
* `libs/` contiene **código reutilizable y desacoplado**
* Un MFE **no puede importar directamente otro MFE**
* La comunicación entre MFEs es **exclusivamente por eventos**

---

## 4. Estructura Interna de un Microfrontend (CERRADO)

Ejemplo: `estudio-mfe`

```txt
src/
  domain/                # Estados, eventos, modelos
  application/           # Casos de uso y orquestación
  infrastructure/        # APIs, adapters, HTTP
  ui/                    # Pages y components React
  index.ts               # Entry point del MFE
```

Reglas:

* `domain` no depende de ninguna otra capa
* `application` depende solo de `domain`
* `infrastructure` implementa contratos
* `ui` consume application y stores

---

## 5. Framework y Lenguaje (CERRADO)

* **React** como framework de UI
* **TypeScript** obligatorio
* React se utiliza exclusivamente para render y eventos de UI

❌ Prohibido implementar lógica de dominio en componentes

---

## 6. Gestión de Estado (CERRADO)

### 6.1 Estado de Dominio

* **MobX** como gestor de estado
* Un store por dominio
* Stores viven fuera de React
* Estados explícitos y observables

### 6.2 Reglas

* El store es el único dueño del estado de negocio
* React consume estado, no lo gobierna
* Estado derivado no se persiste

---

## 7. Comunicación HTTP y Asincronía (CERRADO)

* **Axios** para comunicación HTTP
* Las llamadas HTTP viven en la capa Infrastructure
* Los stores orquestan la asincronía

---

## 8. Estilos y UI (CERRADO)

* **Tailwind CSS** como sistema de estilos
* Convenciones visuales compartidas entre módulos
* No se permite CSS ad-hoc fuera del sistema

---

## 9. Visualización y Analítica (CERRADO)

* **Chart.js** para gráficos
* D3 solo si el VSM lo requiere

---

## 10. Comunicación entre Microfrontends (CERRADO)

* Uso exclusivo del **Domain Event Mediator**
* Eventos de dominio tipados
* Prohibida comunicación directa entre MFEs

---

## 11. Testing (CERRADO)

### 11.1 Dominio

* Unit tests puros

### 11.2 Application

* Tests de casos de uso

### 11.3 UI

* Testing Library
* E2E solo para flujos críticos

---

## 12. Reglas NO Negociables

* No lógica de negocio en UI
* No estados implícitos
* No eventos genéricos
* No acoplamiento entre MFEs

---

## 13. Fuera de Scope

* CI/CD
* Backend
* Infraestructura
* Feature flags
* Observabilidad avanzada

---

**Fin del documento**

