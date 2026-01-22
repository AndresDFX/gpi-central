import React, { useEffect, useState } from 'react';
import { Card, Table } from '../components';

type Study = {
  id: string;
  property_reference?: string;
  propertyName?: string;
  tenant?: { firstName?: string; lastName?: string };
  notes?: string;
};

const StudiesListPage: React.FC = () => {
  const [data, setData] = useState<Study[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch('/api/studies')
      .then((r) => r.json())
      .then((d) => setData(d))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Listado de estudios</h2>
      <Card>
        {loading ? (
          <div className="text-sm text-gray-500">Cargando...</div>
        ) : (
          <Table
            columns={[
              { key: 'id', title: 'ID' },
              { key: 'property_reference', title: 'Referencia' },
              { key: 'propertyName', title: 'Inmueble' },
              { key: 'tenant', title: 'Inquilino', render: (row) => `${row.tenant?.firstName ?? ''} ${row.tenant?.lastName ?? ''}` },
              { key: 'notes', title: 'Notas' },
            ]}
            data={data}
          />
        )}
      </Card>
    </div>
  );
};

export default StudiesListPage;
