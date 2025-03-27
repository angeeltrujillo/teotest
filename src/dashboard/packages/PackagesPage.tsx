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
  { key: 'price', header: 'Precio' },
  { key: 'numSessions', header: 'Sesiones' },
  { key: 'discount', header: 'Descuento' },
  { key: 'startDate', header: 'Inicio' },
  { key: 'expirationDate', header: 'Vencimiento' },
];

// TODO: Replace with actual types from Prisma
interface Package {
  id: number;
  name: string;
  price: number;
  numSessions: number;
  discount: number;
  startDate: string;
  expirationDate: string;
}

export function PackagesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  
  // TODO: Replace with actual data from API
  const packages: Package[] = [
    {
      id: 1,
      name: "Paquete 1",
      price: 100,
      numSessions: 10,
      discount: 0,
      startDate: "2025-03-27",
      expirationDate: "2025-04-27",
    },
    {
      id: 2,
      name: "Paquete 2",
      price: 200,
      numSessions: 20,
      discount: 10,
      startDate: "2025-03-27",
      expirationDate: "2025-04-27",
    },
  ];

  const navigation: Navigation[] = [
    { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
    { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: false },
    { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: true },
    { name: "Asistencias", to: "/dashboard/attendance", icon: CalendarIcon, current: false },
    { name: "Pagos", to: "/dashboard/payments", icon: BanknotesIcon, current: false },
  ];

  const handleAdd = () => {
    setSelectedPackage(null);
    setIsModalOpen(true);
  };

  const handleEdit = (pkg: Package) => {
    setSelectedPackage(pkg);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    // TODO: Implement delete functionality
    console.log('Delete package:', id);
  };

  return (
    <>
    <DashboardLayout navigation={navigation}>
    <div>
      <DataTable columns={columns} onAdd={handleAdd}>
        {packages.map((pkg) => (
          <TableRow
            key={pkg.id}
            columns={[
              { key: 'name', value: pkg.name },
              { key: 'price', value: pkg.price },
              { key: 'numSessions', value: pkg.numSessions },
              { key: 'discount', value: pkg.discount },
              { key: 'startDate', value: pkg.startDate },
              { key: 'expirationDate', value: pkg.expirationDate },
            ]}
            onEdit={() => handleEdit(pkg)}
            onDelete={() => handleDelete(pkg.id)}
          />
        ))}
      </DataTable>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedPackage ? 'Editar Paquete' : 'Nuevo Paquete'}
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
            <label htmlFor="price" className="block text-sm font-medium text-gray-700">
              Precio
            </label>
            <input
              type="number"
              name="price"
              id="price"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="numSessions" className="block text-sm font-medium text-gray-700">
              Número de Sesiones
            </label>
            <input
              type="number"
              name="numSessions"
              id="numSessions"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="discount" className="block text-sm font-medium text-gray-700">
              Descuento
            </label>
            <input
              type="number"
              name="discount"
              id="discount"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
              Fecha de Inicio
            </label>
            <input
              type="date"
              name="startDate"
              id="startDate"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="expirationDate" className="block text-sm font-medium text-gray-700">
              Fecha de Vencimiento
            </label>
            <input
              type="date"
              name="expirationDate"
              id="expirationDate"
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
