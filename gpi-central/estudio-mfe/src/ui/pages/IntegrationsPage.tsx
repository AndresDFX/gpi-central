import React from 'react';

const IntegrationsPage: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Integraciones</h2>
      <p className="text-sm text-gray-600 mt-2">Gestión de integraciones externas (Nuwee, email, CRM).</p>
      <div className="mt-4 grid gap-4">
        <div className="rounded-xl border bg-white p-4">Nuwee: estado de conexión y logs</div>
        <div className="rounded-xl border bg-white p-4">Email: configuración SMTP</div>
        <div className="rounded-xl border bg-white p-4">CRM: configuración de webhooks</div>
      </div>
    </div>
  );
};

export default IntegrationsPage;
