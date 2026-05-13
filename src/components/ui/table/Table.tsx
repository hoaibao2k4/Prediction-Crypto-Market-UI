import React  from 'react';
import { cn } from '@/utils/cn';

interface Column<T> {
  header: string;
  accessorKey: keyof T | string;
  cell?: (item: T) => React.ReactNode;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  className?: string;
}

export function Table<T>({ data, columns, className }: TableProps<T>) {
  return (
    <div className={cn("w-full overflow-x-auto rounded-xl border border-slate-800 bg-dark-card/50 backdrop-blur-md", className)}>
      <table className="w-full text-sm text-left text-slate-300">
        <thead className="text-xs uppercase bg-slate-900/80 text-slate-400 border-b border-slate-800">
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="px-6 py-4 font-medium tracking-wider whitespace-nowrap">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
            {data.map((row, i) => (
            <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
              {columns.map((col, j) => (
                <td key={j} className="px-6 py-4 whitespace-nowrap">
                  {col.cell ? col.cell(row) : (row[col.accessorKey as keyof T] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="px-6 py-12 text-center text-slate-500">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
