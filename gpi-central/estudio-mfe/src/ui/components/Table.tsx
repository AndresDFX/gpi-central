import React from 'react';

type Column<T> = { key: keyof T; title: string; render?: (row: T) => React.ReactNode };

export default function Table<T extends Record<string, any>>({ columns, data }: { columns: Column<T>[]; data: T[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={String(c.key)} className="text-left px-4 py-2 text-sm text-gray-500 border-b">
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="odd:bg-white even:bg-slate-50">
              {columns.map((c) => (
                <td key={String(c.key)} className="px-4 py-3 text-sm text-gray-700 border-b align-top">
                  {c.render ? c.render(row) : String(row[c.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
