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
  { key: 'name', header: 'Nombre' },
  { key: 'lastName', header: 'Apellido' },
  { key: 'age', header: 'Edad' },
  { key: 'schoolName', header: 'Escuela' },
];

const navigation: Navigation[] = [
  { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
  { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: true },
  { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: false },
  { name: "Asistencias", to: "/dashboard/attendance", icon: CalendarIcon, current: false },
  { name: "Pagos", to: "/dashboard/payments", icon: BanknotesIcon, current: false },
];


// TODO: Replace with actual types from Prisma
interface Patient {
  id: number;
  name: string;
  lastName: string;
  age: number;
  schoolName: string;
}

export function PatientsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  
  // TODO: Replace with actual data from API
  const patients: Patient[] = [
    {
      id: 1,
      name: "Juan",
      lastName: "Pérez",
      age: 10,
      schoolName: "Escuela 1",
    },
    {
      id: 2,
      name: "Ana",
      lastName: "García",
      age: 20,
      schoolName: "Escuela 2",
    },
  ];

  const handleAdd = () => {
    setSelectedPatient(null);
    setIsModalOpen(true);
  };

  const handleEdit = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    // TODO: Implement delete functionality
    console.log('Delete patient:', id);
  };

  return (
    <>
        <DashboardLayout navigation={navigation}>
        <div>
      <DataTable columns={columns} onAdd={handleAdd}>
        {patients.map((patient) => (
          <TableRow
            key={patient.id}
            columns={[
              { key: 'name', value: patient.name },
              { key: 'lastName', value: patient.lastName },
              { key: 'age', value: patient.age },
              { key: 'schoolName', value: patient.schoolName },
            ]}
            onEdit={() => handleEdit(patient)}
            onDelete={() => handleDelete(patient.id)}
          />
        ))}
      </DataTable>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedPatient ? 'Editar Paciente' : 'Nuevo Paciente'}
      >
        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Nombre
            </label>
            <input
              type="text"
              name="name"
              id="name"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
              Apellido
            </label>
            <input
              type="text"
              name="lastName"
              id="lastName"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-700">
              Edad
            </label>
            <input
              type="number"
              name="age"
              id="age"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700">
              Escuela
            </label>
            <input
              type="text"
              name="schoolName"
              id="schoolName"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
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
