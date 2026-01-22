import React from 'react';

const NotificationsPage: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Notificaciones</h2>
      <p className="text-sm text-gray-600 mt-2">Historial y plantillas de notificaciones.</p>
      <div className="mt-4 grid gap-4">
        <div className="rounded-xl border bg-white p-4">Historial de notificaciones</div>
        <div className="rounded-xl border bg-white p-4">Plantillas de correo</div>
      </div>
    </div>
  );
};

export default NotificationsPage;
