import type { TableProps } from "@shared/types/types";
import React from "react";

const Table = <T extends object>({
  data,
  columns,
  className = "",
}: TableProps<T>) => {
  return (
    <div className="overflow-x-auto">
      <table className={`w-full border-collapse ${className}`}>
        <thead>
          <tr className="bg-gray-100">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className="text-black p-4 text-center font-medium border-b border-gray-200"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
            >
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  className="p-4 text-black text-center border-b border-gray-200"
                >
                  {col.render
                    ? col.render(row[col.key as keyof T], row)
                    : (row[col.key as keyof T] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
