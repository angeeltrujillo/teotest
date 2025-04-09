import { PatientWithRelations } from "../../../types";
import { PacientTableItem } from "./PatientTableItem";

interface PacientTableProps {
    patients: PatientWithRelations[]
  }

 
export function PatientTable({ patients }: PacientTableProps) {
  return (
    <table className="min-w-full divide-y divide-gray-300">
      <thead>
        <tr>
          <th
              scope="col"
              className="py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900"
            >
              Nombre
            </th>
            <th
              scope="col"
              className="hidden px-3 py-3.5 text-left text-sm font-semibold text-gray-900 sm:table-cell"
            >
              Edad
            </th>
            <th
              scope="col"
              className="hidden px-3 py-3.5 text-left text-sm font-semibold text-gray-900 sm:table-cell"
            >
              Escuela
            </th>
          <th scope="col" className="relative py-3.5 pr-4 pl-3 sm:pr-0">
            <span className="sr-only">Editar</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200 bg-white">
      {patients.map((patient) => (
        <PacientTableItem patient={patient} />
      ))}
      </tbody>
    </table>
  );
}