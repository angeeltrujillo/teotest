import { EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

interface TableRowProps {
  columns: {
    key: string;
    value: string | number | boolean;
  }[];
  onEdit?: () => void;
  onDelete?: () => void;
  onClick?: () => void;
}

export function TableRow({ columns, onEdit, onDelete, onClick }: TableRowProps) {
  return (
    <>
      <tr>
        {columns.map((column) => (
          <td key={column.key} className="w-full max-w-0 py-4 pr-3 pl-4 text-sm font-medium text-gray-900 sm:w-auto sm:max-w-none whitespace-nowrap">
            <div className="flex items-center">
              {column.value.toString()}
            </div>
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
        {onClick && (
          <button
            onClick={onClick}
            className="text-indigo-600 hover:text-indigo-900"
          >
            <EyeIcon className="h-5 w-5" />
          </button>
        )}
      </td>
      </tr>
    </>
  )
}