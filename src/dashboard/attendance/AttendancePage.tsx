import { useState } from 'react';
import { DataTable } from '../../components/Table/DataTable';
import { TableRow } from '../../components/Table/TableRow';
import { Modal } from '../../components/Modal/Modal';
import { DashboardLayout, Navigation } from '../layout';
import {
  BanknotesIcon,
  CalendarIcon,
  FolderIcon,
  HomeIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

const columns = [
  { key: 'date', header: 'Fecha' },
  { key: 'status', header: 'Estado' },
  { key: 'patient', header: 'Paciente' },
  { key: 'package', header: 'Paquete' },
];

// TODO: Replace with actual types from Prisma
interface Attendance {
  id: number;
  date: string;
  status: 'show' | 'no_show';
  patient: string;
  package: string;
}


const navigation: Navigation[] = [
  { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
  { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: false },
  { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: false },
  { name: "Asistencias", to: "/dashboard/attendance", icon: CalendarIcon, current: true },
  { name: "Pagos", to: "/dashboard/payments", icon: BanknotesIcon, current: false },
];

export function AttendancePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAttendance, setSelectedAttendance] = useState<Attendance | null>(null);
  
  // TODO: Replace with actual data from API
  const attendances: Attendance[] = [];

  const handleAdd = () => {
    setSelectedAttendance(null);
    setIsModalOpen(true);
  };

  const handleEdit = (attendance: Attendance) => {
    setSelectedAttendance(attendance);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    // TODO: Implement delete functionality
    console.log('Delete attendance:', id);
  };

  return (
    <>
    <DashboardLayout navigation={navigation}>
    <div>
      <DataTable columns={columns} onAdd={handleAdd}>
        {attendances.map((attendance) => (
          <TableRow
            key={attendance.id}
            columns={[
              { key: 'date', value: attendance.date },
              { key: 'status', value: attendance.status },
              { key: 'patient', value: attendance.patient },
              { key: 'package', value: attendance.package },
            ]}
            onEdit={() => handleEdit(attendance)}
            onDelete={() => handleDelete(attendance.id)}
          />
        ))}
      </DataTable>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedAttendance ? 'Editar Asistencia' : 'Nueva Asistencia'}
      >
        <form className="space-y-4">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">
              Fecha
            </label>
            <input
              type="datetime-local"
              name="date"
              id="date"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
              Estado
            </label>
            <select
              name="status"
              id="status"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
              <option value="show">Asistió</option>
              <option value="no_show">No Asistió</option>
            </select>
          </div>
          <div>
            <label htmlFor="patient" className="block text-sm font-medium text-gray-700">
              Paciente
            </label>
            <select
              name="patient"
              id="patient"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
              {/* TODO: Add patient options from API */}
            </select>
          </div>
          <div>
            <label htmlFor="package" className="block text-sm font-medium text-gray-700">
              Paquete
            </label>
            <select
              name="package"
              id="package"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
              {/* TODO: Add package options from API */}
            </select>
          </div>
          <div className="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
            <button
              type="submit"
              className="inline-flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:col-start-2"
            >
              Guardar
            </button>
            <button
              type="button"
              className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:col-start-1 sm:mt-0"
              onClick={() => setIsModalOpen(false)}
            >
              Cancelar
            </button>
          </div>
        </form>
      </Modal>
    </div>

    </DashboardLayout>
    </>
    
  );
}
