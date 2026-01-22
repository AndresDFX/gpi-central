from __future__ import annotations

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field

StudyStatus = Literal['CREATED', 'WAITING_DOCUMENTS', 'WAITING_PAYMENT', 'APPROVED', 'REJECTED']
NegotiationType = Literal['VENCIDO', 'NUEVO_INGRESO']


class TenantInfo(BaseModel):
    first_name: str
    last_name: str
    phone: str
    email: str


class DocumentRequirement(BaseModel):
    name: str
    received: bool = Field(default=False)
    last_updated: datetime = Field(default_factory=datetime.utcnow)


class StudyCase(BaseModel):
    id: str
    negotiation_type: NegotiationType
    property_name: str
    property_reference: str
    rent_amount: int
    agent_assigned: str
    tenant: TenantInfo
    status: StudyStatus
    documents: list[DocumentRequirement]
    payment_confirmed: bool = Field(default=False)
    created_at: datetime
    updated_at: datetime
    last_interaction: str | None = None
    notes: str | None = None


class StudyCaseCreate(BaseModel):
    negotiation_type: NegotiationType
    property_name: str
    property_reference: str
    rent_amount: int
    agent_assigned: str
    tenant: TenantInfo
    notes: str | None = None


class StudyStatusUpdate(BaseModel):
    status: StudyStatus
