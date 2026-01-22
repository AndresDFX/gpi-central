export type StudyStatus =
  | 'CREATED'
  | 'WAITING_DOCUMENTS'
  | 'WAITING_PAYMENT'
  | 'APPROVED'
  | 'REJECTED';

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export type BlockType = 'documents' | 'payment' | 'external' | 'ia';

export interface BlockInfo {
  type: BlockType;
  message: string;
  retryable: boolean;
}

export interface VisualStateConfig {
  status: StudyStatus;
  label: string;
  color: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  icon: string;
  isAsync: boolean;
  blocks?: BlockInfo[];
}

export const STATE_CONFIGS: Record<StudyStatus, VisualStateConfig> = {
  CREATED: {
    status: 'CREATED',
    label: 'Creado',
    color: 'info',
    icon: 'plus-circle',
    isAsync: false,
  },
  WAITING_DOCUMENTS: {
    status: 'WAITING_DOCUMENTS',
    label: 'Esperando Documentos',
    color: 'warning',
    icon: 'file-clock',
    isAsync: true,
    blocks: [
      {
        type: 'documents',
        message: 'Pendiente recepción de documentos del cliente',
        retryable: false,
      },
    ],
  },
  WAITING_PAYMENT: {
    status: 'WAITING_PAYMENT',
    label: 'Esperando Pago',
    color: 'warning',
    icon: 'credit-card',
    isAsync: true,
    blocks: [
      {
        type: 'payment',
        message: 'Pendiente confirmación de pago del estudio',
        retryable: true,
      },
    ],
  },
  APPROVED: {
    status: 'APPROVED',
    label: 'Aprobado',
    color: 'success',
    icon: 'check-circle',
    isAsync: false,
  },
  REJECTED: {
    status: 'REJECTED',
    label: 'Rechazado',
    color: 'error',
    icon: 'x-circle',
    isAsync: false,
  },
};
