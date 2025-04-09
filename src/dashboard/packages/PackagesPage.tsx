import { useState } from 'react';
import { useQuery, getPackages } from 'wasp/client/operations';
import { DrawerComponent } from '../../components/Modal/Modal';
import { DashboardLayout, Navigation } from '../layout';
import {
  FolderIcon,
  HomeIcon,
  PlusIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { PackageTable } from './components/PackageTable';
import { PackageCreateModal } from './components/PackageCreateModal';


export function PackagesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { data: packages = [], isLoading, error } = useQuery(getPackages);

  const navigation: Navigation[] = [
    { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
    { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: false },
    { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: true },
  ];

  const handleAdd = () => {
    setIsModalOpen(true);
  };

  if (isLoading) return (
    <DashboardLayout navigation={navigation}>
      <div>Loading...</div>
    </DashboardLayout>
  )

  if (error) return (
    <DashboardLayout navigation={navigation}>
      <div>Error: {error.message}</div>
    </DashboardLayout>
  )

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
          <PackageTable packages={packages} />
          <DrawerComponent
            open={isModalOpen}
            setOpen={setIsModalOpen}
            title='Nuevo paquete'
          >
            <PackageCreateModal setOpen={setIsModalOpen} />
          </DrawerComponent>
        </div>
      </DashboardLayout>
    </>
  );
}
