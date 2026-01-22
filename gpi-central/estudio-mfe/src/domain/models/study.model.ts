import { StudyStatus } from './visual-state.model';

export type NegotiationType = 'VENCIDO' | 'NUEVO_INGRESO';

export interface TenantInfo {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export interface DocumentRequirement {
  name: string;
  received: boolean;
  lastUpdated: number;
}

export interface StudyCase {
  id: string;
  negotiationType: NegotiationType;
  propertyName: string;
  propertyReference: string;
  rentAmount: number;
  agentAssigned: string;
  tenant: TenantInfo;
  status: StudyStatus;
  documents: DocumentRequirement[];
  paymentConfirmed: boolean;
  createdAt: number;
  updatedAt: number;
  lastInteraction?: string;
  notes?: string;
}

export interface StudyCreationPayload {
  negotiationType: NegotiationType;
  propertyName: string;
  propertyReference: string;
  rentAmount: number;
  agentAssigned: string;
  tenant: TenantInfo;
  notes?: string;
}

export interface StudyStatusUpdatePayload {
  status: StudyStatus;
}
