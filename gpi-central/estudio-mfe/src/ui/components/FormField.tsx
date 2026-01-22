import React from 'react';

export const FormField: React.FC<{
  label: string;
  children: React.ReactNode;
  hint?: string;
}> = ({ label, children, hint }) => (
  <label className="flex flex-col gap-2 text-sm text-gray-700">
    <div className="flex items-center justify-between">
      <span className="font-medium text-gray-900">{label}</span>
      {hint && <span className="text-xs text-gray-400">{hint}</span>}
    </div>
    {children}
  </label>
);

export default FormField;
