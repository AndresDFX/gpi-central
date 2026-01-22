import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { StatusBadge, AsyncState, NotificationContainer } from '../components';
import { visualStateStore, notificationStore } from '../../domain';

const DemoPage: React.FC = observer(() => {
  useEffect(() => {
    notificationStore.info('Bienvenido', 'Demo de componentes Épica 1');
  }, []);

  const statuses = [
    { status: 'CREATED', label: 'Creado' },
    { status: 'WAITING_DOCUMENTS', label: 'Esperando Documentos' },
    { status: 'WAITING_PAYMENT', label: 'Esperando Pago' },
    { status: 'APPROVED', label: 'Aprobado' },
    { status: 'REJECTED', label: 'Rechazado' },
  ];

  const handleStatusChange = (status: string) => {
    visualStateStore.setStatus(status as any);
    notificationStore.info('Estado cambiado', `Nuevo estado: ${status}`);
  };

  const handleAsyncAction = () => {
    visualStateStore.setAsyncStatus('loading');
    setTimeout(() => {
      visualStateStore.setAsyncStatus('success');
      notificationStore.success('Acción completada', 'El proceso se completó exitosamente');
    }, 2000);
  };

  const handleErrorAction = () => {
    visualStateStore.setAsyncStatus('error');
    notificationStore.error('Error', 'Hubo un problema con la operación');
  };

  const handleRetry = () => {
    visualStateStore.setAsyncStatus('loading');
    setTimeout(() => {
      visualStateStore.setAsyncStatus('success');
      notificationStore.success('Reintento exitoso', 'La operación se completó después del reintento');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <NotificationContainer />

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">gpi-central</h1>
          <p className="text-gray-600">Demo Épica 1 - Fundaciones Frontend Comunes</p>
        </header>

        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">HU-1.1 - Modelo Visual de Estados</h2>
          <p className="text-gray-600 mb-4">Sistema unificado de estados visuales con badges configurables.</p>

          <div className="flex flex-wrap gap-4 mb-6">
            {statuses.map(({ status, label }) => (
              <button
                key={status}
                onClick={() => handleStatusChange(status)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors text-sm"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <StatusBadge size="sm" />
            <StatusBadge size="md" />
            <StatusBadge size="lg" />
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Estado actual:</p>
            <StatusBadge />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">HU-1.2 - Estados Asincrónicos</h2>
          <p className="text-gray-600 mb-4">Indicadores de estados de carga, éxito y error con soporte de reintento.</p>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Carga:</p>
              <AsyncState status="loading" message="Procesando solicitud..." />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Éxito:</p>
              <AsyncState status="success" message="¡Operación completada!" />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Error con reintento:</p>
              <AsyncState
                status="error"
                message="No se pudo completar la operación"
                onRetry={handleRetry}
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleAsyncAction}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Simular carga
              </button>
              <button
                onClick={handleErrorAction}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Simular error
              </button>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">HU-1.3 - Sistema de Notificaciones</h2>
          <p className="text-gray-600 mb-4">Notificaciones toast con soporte para info, success, warning y error.</p>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => notificationStore.info('Notificación info', 'Este es un mensaje informativo')}
              className="px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-lg transition-colors"
            >
              Info
            </button>
            <button
              onClick={() => notificationStore.success('Notificación éxito', 'La operación se completó')}
              className="px-4 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-lg transition-colors"
            >
              Success
            </button>
            <button
              onClick={() => notificationStore.warning('Notificación warning', 'Hay una alerta pendiente')}
              className="px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-lg transition-colors"
            >
              Warning
            </button>
            <button
              onClick={() => notificationStore.error('Notificación error', 'Ocurrió un problema')}
              className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg transition-colors"
            >
              Error
            </button>
            <button
              onClick={() => notificationStore.clearAll()}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors"
            >
              Limpiar todas
            </button>
          </div>

          <div className="mt-6">
            <p className="text-sm font-medium text-gray-700 mb-2">Notificaciones activas: {notificationStore.notifications.length}</p>
            <p className="text-sm text-gray-500">Las notificaciones desaparecen automáticamente después de 5 segundos.</p>
          </div>
        </section>

        <footer className="text-center text-gray-500 text-sm pt-8 border-t">
          <p>gpi-central - Microfrontend de Estudio y Alistamiento</p>
          <p className="mt-1">Stack: React + TypeScript + MobX + Vite + Tailwind</p>
        </footer>
      </div>
    </div>
  );
});

export default DemoPage;
