interface DataTableProps {
  columns: {
    key: string;
    header: string;
  }[];
  children: React.ReactNode;
  onAdd?: () => void;
}

export function DataTable({ columns, children, onAdd }: DataTableProps) {
  return (
    <table className="min-w-full divide-y divide-gray-300 bg-white rounded-md">
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={column.key}
              scope="col"
              className="py-3.5 pr-3 pl-3 text-left text-sm font-semibold text-gray-900"
              >
              {column.header}
            </th>
          ))}
          <th scope="col" className="relative py-3.5 pr-4 pl-3 sm:pr-0">
            <span className="sr-only">Editar</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200 bg-white">
        {children}
      </tbody>
    </table>
  );
}
