import React from 'react';

const NavLink: React.FC<{ href?: string; children: React.ReactNode }> = ({ href = '#', children }) => (
  <a href={href} className="block px-4 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100">
    {children}
  </a>
);

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 shrink-0 bg-white border-r">
      <div className="px-4 py-5">
        <div className="text-xs text-gray-500 uppercase font-semibold">Navegación</div>
        <nav className="mt-3 space-y-1">
          <NavLink href="#">Estudios</NavLink>
          <NavLink href="#">Integraciones</NavLink>
          <NavLink href="#">Notificaciones</NavLink>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
