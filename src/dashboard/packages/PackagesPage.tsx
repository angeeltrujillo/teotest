import { useState, FormEvent } from 'react';
import { useQuery } from 'wasp/client/operations';
import { getPackages, getPackage, createPackage, updatePackage, deletePackage } from 'wasp/client/operations';
import type { Package } from 'wasp/entities';
import { DataTable } from '../../components/Table/DataTable';
import { TableRow } from '../../components/Table/TableRow';
import { DrawerComponent } from '../../components/Modal/Modal';
import { DashboardLayout, Navigation } from '../layout';
import {
  BanknotesIcon,
  CalendarIcon,
  FolderIcon,
  HomeIcon,
  PlusIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
const columns = [
  { key: 'name', header: 'Nombre' },
  { key: 'price', header: 'Precio' },
  { key: 'numSessions', header: 'Sesiones' },
];


export function PackagesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  
  const { data: packages = [], isLoading, error } = useQuery(getPackages);

  const navigation: Navigation[] = [
    { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
    { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: false },
    { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: true },
  ];

  const handleAdd = () => {
    setSelectedPackage(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const packageData = {
      name: formData.get('name') as string,
      price: Number(formData.get('price')),
      numSessions: Number(formData.get('numSessions')),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    try {
      if (selectedPackage) {
        await updatePackage({ ...selectedPackage, ...packageData });
      } else {
        await createPackage(packageData);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error saving package:', error);
    }
  };

  const handleEdit = async (pkg: Package) => {
    try {
      const fullPackage = await getPackage({ id: pkg.id });
      if (fullPackage) {
        setSelectedPackage(fullPackage as Package);
        setIsModalOpen(true);
      }
    } catch (error) {
      console.error('Error fetching package:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Estás seguro de que deseas eliminar este paquete?')) {
      try {
        await deletePackage({ id });
      } catch (error) {
        console.error('Error deleting package:', error);
      }
    }
  };

  return (
    <>
    <DashboardLayout navigation={navigation}>
    <div className="border-b border-gray-200 pb-5 sm:flex sm:items-center sm:justify-between">
          <div className="sm:flex-auto">
            <h1 className="text-base font-semibold text-gray-900">
              Paquetes
            </h1>
            <p className="mt-2 text-sm text-gray-700">
              Una lista de todos los paquetes, incluyendo nombre, precio, sesiones.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <button
              type="button"
              className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              onClick={handleAdd}
            >
              <PlusIcon aria-hidden="true" className="mr-1.5 -ml-0.5 size-5" />
              Nuevo paquete
        </button>
      </div>
    </div>
    <div>
      <DataTable columns={columns} onAdd={handleAdd}>
        {packages.map((pkg: Package) => (
          <TableRow
            key={pkg.id}
            columns={[
              { key: 'name', value: pkg.name },
              { key: 'price', value: pkg.price },
              { key: 'numSessions', value: pkg.numSessions },
            ]}
            onEdit={() => handleEdit(pkg)}
            onDelete={() => handleDelete(pkg.id)}
          />
        ))}
      </DataTable>

      <DrawerComponent
        open={isModalOpen}
        setOpen={() => setIsModalOpen(false)}
        title={selectedPackage ? 'Editar paquete' : 'Nuevo paquete'}
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Nombre
            </label>
            <input
              type="text"
              name="name"
              id="name"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              defaultValue={selectedPackage?.name}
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
              defaultValue={selectedPackage?.price}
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
              defaultValue={selectedPackage?.numSessions}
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
      </DrawerComponent>
    </div>
    </DashboardLayout>
    </>
  );
}
