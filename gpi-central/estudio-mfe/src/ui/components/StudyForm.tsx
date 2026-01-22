import React, { useState } from 'react';
import { StudyCreationPayload, NegotiationType } from '../../domain';

interface StudyFormProps {
  onSubmit: (payload: StudyCreationPayload) => void;
  isSubmitting: boolean;
}

const INITIAL_STATE: StudyCreationPayload = {
  negotiationType: 'NUEVO_INGRESO',
  propertyName: '',
  propertyReference: '',
  rentAmount: 0,
  agentAssigned: '',
  tenant: {
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
  },
  notes: '',
};

const StudyFormComponent: React.FC<StudyFormProps> = ({ onSubmit, isSubmitting }) => {
  const [state, setState] = useState(INITIAL_STATE);

  const updateField = <K extends keyof StudyCreationPayload>(key: K, value: StudyCreationPayload[K]) => {
    setState((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateTenant = (key: keyof StudyCreationPayload['tenant'], value: string) => {
    setState((prev) => ({
      ...prev,
      tenant: {
        ...prev.tenant,
        [key]: value,
      },
    }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!state.propertyName || !state.propertyReference || !state.agentAssigned || !state.tenant.firstName) {
      return;
    }

    const payload: StudyCreationPayload = {
      ...state,
      rentAmount: Number(state.rentAmount),
    };

    onSubmit(payload);
    setState(INITIAL_STATE);
  };

  const FieldWrapper: React.FC<{ label: string; secondary?: string }> = ({ label, secondary, children }) => (
    <label className="flex flex-col gap-2 text-sm text-gray-700">
      <span className="font-semibold text-gray-900 flex items-center gap-2">
        {label}
        {secondary && <span className="text-xs text-gray-500">{secondary}</span>}
      </span>
      {children}
    </label>
  );

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-dashed border-gray-300 bg-white p-6 shadow-sm space-y-5">
      <header>
        <p className="text-lg font-semibold text-gray-900">Crear solicitud de estudio</p>
        <p className="text-sm text-gray-500">Registra el proceso inicial con los datos del nuevo cliente.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <FieldWrapper label="Nombre del inmueble">
          <input
            className="rounded-xl border border-gray-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
            required
            value={state.propertyName}
            onChange={(event) => updateField('propertyName', event.target.value)}
          />
        </FieldWrapper>
        <FieldWrapper label="Referencia interna">
          <input
            className="rounded-xl border border-gray-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
            required
            value={state.propertyReference}
            onChange={(event) => updateField('propertyReference', event.target.value)}
          />
        </FieldWrapper>
        <FieldWrapper label="Asesor asignado">
          <input
            className="rounded-xl border border-gray-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
            required
            value={state.agentAssigned}
            onChange={(event) => updateField('agentAssigned', event.target.value)}
          />
        </FieldWrapper>
        <FieldWrapper label="Canon de arrendamiento">
          <input
            type="number"
            min={0}
            className="rounded-xl border border-gray-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
            value={state.rentAmount}
            onChange={(event) => updateField('rentAmount', Number(event.target.value))}
          />
        </FieldWrapper>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <FieldWrapper label="Tipo de negociación">
          <div className="flex gap-3">
            {(['NUEVO_INGRESO', 'VENCIDO'] as NegotiationType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => updateField('negotiationType', type)}
                className={`px-3 py-1 rounded-full border font-semibold text-xs ${
                  state.negotiationType === type
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-200 text-gray-700'
                }`}
              >
                {type === 'NUEVO_INGRESO' ? 'Nuevo ingreso' : 'Vencido'}
              </button>
            ))}
          </div>
        </FieldWrapper>
        <FieldWrapper label="Teléfono">
          <input
            className="rounded-xl border border-gray-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
            value={state.tenant.phone}
            onChange={(event) => updateTenant('phone', event.target.value)}
          />
        </FieldWrapper>
        <FieldWrapper label="Correo">
          <input
            type="email"
            className="rounded-xl border border-gray-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
            value={state.tenant.email}
            onChange={(event) => updateTenant('email', event.target.value)}
          />
        </FieldWrapper>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <FieldWrapper label="Nombre del inquilino">
          <input
            className="rounded-xl border border-gray-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
            value={state.tenant.firstName}
            onChange={(event) => updateTenant('firstName', event.target.value)}
          />
        </FieldWrapper>
        <FieldWrapper label="Apellido del inquilino">
          <input
            className="rounded-xl border border-gray-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
            value={state.tenant.lastName}
            onChange={(event) => updateTenant('lastName', event.target.value)}
          />
        </FieldWrapper>
      </div>

      <FieldWrapper label="Notas internas" secondary="Opcional">
        <textarea
          rows={3}
          className="rounded-2xl border border-gray-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
          value={state.notes}
          onChange={(event) => updateField('notes', event.target.value)}
        />
      </FieldWrapper>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Guardando...' : 'Iniciar estudio'}
        </button>
      </div>
    </form>
  );
};

// Memoizar para evitar rerenders innecesarios desde el padre
export const StudyForm = React.memo(StudyFormComponent);
