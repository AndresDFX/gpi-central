import React from 'react';

const Topbar: React.FC = () => {
  return (
    <div className="flex items-center justify-between bg-white px-4 py-3 border-b">
      <div className="flex items-center gap-3">
        <div className="text-lg font-bold">GPI Central</div>
        <div className="text-sm text-gray-500">| Tablero operativo</div>
      </div>
      <div className="flex items-center gap-3">
        <input
          placeholder="Buscar..."
          className="rounded-full border border-gray-200 px-3 py-1 text-sm focus:outline-none"
        />
        <button className="rounded-full bg-gray-100 px-3 py-1 text-sm">Perfil</button>
      </div>
    </div>
  );
};

export default Topbar;
