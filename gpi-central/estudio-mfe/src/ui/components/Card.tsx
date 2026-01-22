import React from 'react';

const Card: React.FC<{ title?: string; children?: React.ReactNode }> = ({ title, children }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
    {title && <div className="text-sm text-gray-500 mb-2">{title}</div>}
    <div>{children}</div>
  </div>
);

export default Card;
