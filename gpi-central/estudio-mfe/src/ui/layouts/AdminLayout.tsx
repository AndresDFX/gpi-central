import React from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { Link } from 'react-router-dom';

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Topbar />
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        </div>
      </div>
      <nav className="flex gap-4 text-sm text-gray-600">
        <Link to="/" className="hover:underline">Tablero</Link>
        <Link to="/studies" className="hover:underline">Estudios</Link>
        <Link to="/integrations" className="hover:underline">Integraciones</Link>
        <Link to="/notifications" className="hover:underline">Notificaciones</Link>
      </nav>
    </div>
  );
};

export default AdminLayout;
