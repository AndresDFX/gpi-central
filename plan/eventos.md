# Eventos de Dominio y Modelo de Estados

## 1. Propósito
Este documento define los **contratos de eventos de dominio**, el rol del **Domain Event Mediator** y los **modelos de estado por dominio**. Todo lo aquí descrito se considera **base obligatoria** para la implementación frontend.

---

## 2. Domain Event Mediator (CERRADO)

### 2.1 Rol
- Punto único de comunicación entre microfrontends
- Enrutamiento de eventos de dominio
- Desacoplamiento total entre módulos
- Soporte para métricas y trazabilidad

### 2.2 Responsabilidades
- Registrar listeners por tipo de evento
- Publicar eventos tipados
- Garantizar orden y contexto

### 2.3 No Responsabilidades
- No ejecuta lógica de negocio
- No muta estado de los módulos
- No transforma datos de dominio

---

## 3. Contrato Base de Evento (CERRADO)

```ts
export interface DomainEvent<TPayload> {
  type: string
  payload: TPayload
  metadata: {
    source: string
    timestamp: number
    correlationId: string
    version: string
  }
}
```

---

## 4. Convenciones de Eventos (CERRADO)

- Eventos en **PascalCase**
- Un evento representa un **hecho ocurrido**
- Eventos inmutables
- Nuevos campos siempre opcionales

---

## 5. Catálogo de Eventos de Dominio

### 5.1 Estudio y Alistamiento

```ts
StudyCreated {
  studyId: string
  tenantId: string
  createdAt: number
}

DocumentsRequested {
  studyId: string
  channel: 'whatsapp'
}

DocumentsReceived {
  studyId: string
  completed: boolean
}

PaymentConfirmed {
  studyId: string
  amount: number
  paidAt: number
}

StudyApproved {
  studyId: string
}

StudyRejected {
  studyId: string
  reason: string
}
```

---

### 5.2 Negociación

```ts
ContractStarted {
  studyId: string
  contractId: string
}

ContractSigned {
  contractId: string
  signedAt: number
}

NegotiationFailed {
  contractId: string
  reason: string
}
```

---

### 5.3 Entrega (Colocación)

```ts
PlacementScheduled {
  placementId: string
  scheduledAt: number
}

PlacementCompleted {
  placementId: string
  delayed: boolean
}
```

---

## 6. Modelo de Estados por Dominio

### 6.1 Estudio y Alistamiento (CERRADO)

Estados:
- CREATED
- WAITING_DOCUMENTS
- WAITING_PAYMENT
- APPROVED
- REJECTED

Transiciones válidas:
- CREATED → WAITING_DOCUMENTS
- WAITING_DOCUMENTS → WAITING_PAYMENT
- WAITING_PAYMENT → APPROVED
- ANY → REJECTED

---

### 6.2 Negociación (CERRADO)

Estados:
- DRAFT
- PENDING_SIGNATURE
- SIGNED
- CANCELLED

Transiciones válidas:
- DRAFT → PENDING_SIGNATURE
- PENDING_SIGNATURE → SIGNED
- ANY → CANCELLED

---

### 6.3 Entrega (CERRADO)

Estados:
- SCHEDULED
- COMPLETED_ON_TIME
- COMPLETED_DELAYED

Transiciones válidas:
- SCHEDULED → COMPLETED_ON_TIME
- SCHEDULED → COMPLETED_DELAYED

---

## 7. Relación Estados ↔ Eventos (CERRADO)
- Cada transición de estado emite al menos un evento
- Los eventos alimentan Dashboard y VSM
- No se permiten transiciones silenciosas

---

## 8. Pendiente Explícito

- Versionado avanzado de eventos
- Manejo de eventos tardíos
- Reintentos y compensaciones

---

**Fin del documento**

