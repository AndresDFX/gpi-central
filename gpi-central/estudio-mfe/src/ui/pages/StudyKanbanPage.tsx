import React, { useEffect, useCallback } from 'react';
import { observer } from 'mobx-react-lite';
import { StudyColumn, StudyForm } from '../components';
import { studyStore, StudyStatus } from '../../domain';
import { notificationStore } from '../../domain';

const STATUS_COLUMNS: { title: string; status: StudyStatus }[] = [
  { title: 'Solicitudes nuevas', status: 'CREATED' },
  { title: 'Documentos en revisión', status: 'WAITING_DOCUMENTS' },
  { title: 'Esperando pago / aprobación', status: 'WAITING_PAYMENT' },
  { title: 'Aprobados', status: 'APPROVED' },
  { title: 'Rechazados', status: 'REJECTED' },
];

const SummaryMetric: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3">
    <p className="text-xs text-gray-500">{label}</p>
    <p className="text-2xl font-semibold text-gray-900">{value}</p>
  </div>
);

const StudyKanbanPage: React.FC = observer(() => {
  useEffect(() => {
    studyStore.fetchAll();
  }, []);

  useEffect(() => {
    notificationStore.info('Módulo Estudio', 'Se monitorea el flujo inicial de estudios y su avance en el kanban.');
  }, []);

  const totalCases = studyStore.cases.length;
  const waitingDocuments = studyStore.casesByStatus('WAITING_DOCUMENTS').length;
  const waitingPayment = studyStore.casesByStatus('WAITING_PAYMENT').length;

  const handleTransition = useCallback((id: string, target: StudyStatus) => {
    studyStore.updateStatus(id, { status: target });
  }, []);

  const handleCreate = useCallback((payload) => studyStore.create(payload), []);

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <header className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">Gestión de estudio y alistamiento</p>
          <h1 className="text-3xl font-bold text-gray-900">Tablero kanban operativo</h1>
          <p className="text-gray-600">
            Controlas las solicitudes que están iniciando, los documentos que faltan y el progreso del agente de IA en cada
            estudio.
          </p>
        </header>

        {studyStore.loading && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-4 py-3 text-sm text-gray-600">
            Cargando procesos desde la API de estudios...
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <SummaryMetric label="Procesos totales" value={`${totalCases}`} />
          <SummaryMetric label="Esperando documentos" value={`${waitingDocuments}`} />
          <SummaryMetric label="Esperando pago" value={`${waitingPayment}`} />
        </div>

        <StudyForm onSubmit={handleCreate} isSubmitting={studyStore.creating} />

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Kanban operativo</h2>
              <p className="text-sm text-gray-500">Selecciona un caso para avanzar su estado.</p>
            </div>
            <div className="text-sm text-gray-500">
              Última actualización: {new Date().toLocaleTimeString('es-CO')}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {STATUS_COLUMNS.map((column) => (
              <StudyColumn
                key={column.status}
                title={column.title}
                status={column.status}
                studies={studyStore.casesByStatus(column.status)}
                onTransition={handleTransition}
                transitioningIds={studyStore.transitioningIds}
                allowTransition={studyStore.allowedTransitions}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
});

export default StudyKanbanPage;
