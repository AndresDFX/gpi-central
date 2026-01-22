import React from 'react';
import { StudyCase, StudyStatus, STATE_CONFIGS } from '../../domain';
import { StatusBadge } from './StatusBadge';

interface StudyCardProps {
  study: StudyCase;
  allowedTransitions: StudyStatus[];
  onTransition: (id: string, target: StudyStatus) => void;
  transitioning: boolean;
}

const currencyFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export const StudyCard: React.FC<StudyCardProps> = ({
  study,
  allowedTransitions,
  onTransition,
  transitioning,
}) => {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 flex flex-col gap-4 h-full">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-500">{study.negotiationType.replace('_', ' ')}</p>
          <h3 className="text-lg font-semibold text-gray-900">{study.propertyName}</h3>
          <p className="text-sm text-gray-500">Ref. {study.propertyReference}</p>
        </div>
        <StatusBadge status={study.status} />
      </header>

      <section className="text-sm text-gray-600 space-y-1">
        <p>
          <span className="font-semibold text-gray-900">Canon:</span> {currencyFormatter.format(study.rentAmount)}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Asesor:</span> {study.agentAssigned}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Inquilino:</span> {study.tenant.firstName} {study.tenant.lastName}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Contacto:</span> {study.tenant.phone} · {study.tenant.email}
        </p>
      </section>

      <section>
        <p className="text-sm font-semibold text-gray-700 mb-2">Documentos requeridos</p>
        <div className="grid gap-2">
          {study.documents.map((doc) => (
            <div key={doc.name} className="flex items-center justify-between px-3 py-2 rounded-xl border border-dashed border-gray-200">
              <span className="text-sm text-gray-600">{doc.name}</span>
              <span
                className={`text-xs uppercase font-semibold ${
                  doc.received ? 'text-emerald-700' : 'text-amber-600'
                }`}
              >
                {doc.received ? 'Recibido' : 'Pendiente'}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2 text-sm">
        <p>
          <span className="font-semibold text-gray-900">Última interacción:</span>{' '}
          {study.lastInteraction || 'Sin interacciones registradas'}
        </p>
        <p>
          <span className="font-semibold text-gray-900">Pago del estudio:</span>{' '}
          <span className={study.paymentConfirmed ? 'text-emerald-700' : 'text-amber-600'}>
            {study.paymentConfirmed ? 'Confirmado' : 'Pendiente'}
          </span>
        </p>
      </section>

      <div className="mt-auto">
        <p className="text-xs uppercase tracking-wide text-gray-500 mb-2">Acciones sugeridas</p>
        <div className="flex flex-wrap gap-2">
          {allowedTransitions.length === 0 && (
            <span className="text-xs text-gray-500">No hay transiciones disponibles</span>
          )}
          {allowedTransitions.map((target) => (
            <button
              key={target}
              disabled={transitioning}
              onClick={() => onTransition(study.id, target)}
              className="inline-flex items-center justify-center px-3 py-1 rounded-full border border-transparent bg-blue-600 text-white text-xs font-semibold transition hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-500"
            >
              {STATE_CONFIGS[target].label}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
};
