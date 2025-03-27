import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

interface TableRowProps {
  columns: {
    key: string;
    value: string | number | boolean;
  }[];
  onEdit?: () => void;
  onDelete?: () => void;
}

export function TableRow({ columns, onEdit, onDelete }: TableRowProps) {
  return (
    <tr className="border-t border-gray-200">
      {columns.map((column) => (
        <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          {column.value.toString()}
        </td>
      ))}
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        {onEdit && (
          <button
            onClick={onEdit}
            className="text-indigo-600 hover:text-indigo-900 mr-4"
          >
            <PencilIcon className="h-5 w-5" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={onDelete}
            className="text-red-600 hover:text-red-900"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        )}
      </td>
    </tr>
  );
}
