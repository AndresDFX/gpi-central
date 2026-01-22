import React from 'react';

const Modal: React.FC<{ title?: string; open: boolean; onClose: () => void; children?: React.ReactNode }> = ({ title, open, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="text-sm text-gray-500">Cerrar</button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
