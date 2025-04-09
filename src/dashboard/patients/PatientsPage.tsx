import { useState, FormEvent } from 'react';
import { TableRow } from '../../components/Table/TableRow';
import { DrawerComponent } from '../../components/Modal/Modal';
import { DashboardLayout, Navigation } from '../layout';
import {
  FolderIcon,
  HomeIcon,
  PlusIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { useQuery, useAction, getPatients, createPatient, updatePatient, deletePatient } from 'wasp/client/operations';
import { Patient } from 'wasp/entities';
import { useNavigate } from 'react-router-dom';
import { AuthUser } from 'wasp/auth';
import { PatientTable } from './components/PatientTable';
import { PatientCreateModal } from './components/PatientCreateModal';


const navigation: Navigation[] = [
  { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
  { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: true },
  { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: false },
];


export function PatientsPage({ user }: { user: AuthUser }) {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  
  const navigate = useNavigate();

  const { data: patients, isLoading, error } = useQuery(getPatients);

  const createPatientFn = useAction(createPatient);
  const updatePatientFn = useAction(updatePatient);
  const deletePatientFn = useAction(deletePatient);

  const handleAdd = () => {
    setSelectedPatient(null);
    setIsModalOpen(true);
  };

  const handleEdit = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  const handleSave = async (patientData: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (selectedPatient) {
        await updatePatientFn({
          id: selectedPatient.id,
          name: patientData.name,
          lastName: patientData.lastName,
          birthDate: patientData.birthDate,
          schoolName: patientData.schoolName
        });
      } else {
        await createPatientFn(patientData);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error saving patient:', error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deletePatientFn({ id });
    } catch (error) {
      console.error('Error deleting patient:', error);
    }
  };

  const handleViewDetails = (id: number) => {
    navigate(`/dashboard/patients/${id}`);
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
              Pacientes
            </h1>
            <p className="mt-2 text-sm text-gray-700">
              Una lista de todos los pacientes, incluyendo nombre, apellido, edad y escuela.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <button
              type="button"
              className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              onClick={handleAdd}
            >
              <PlusIcon aria-hidden="true" className="mr-1.5 -ml-0.5 size-5" />
              Nuevo paciente
        </button>
      </div>
    </div>
        <div>
          <PatientTable patients={patients}  />
      <DrawerComponent
        open={isModalOpen}
        setOpen={setIsModalOpen}
        title={selectedPatient ? 'Editar paciente' : 'Nuevo paciente'}
      >
        <PatientCreateModal setOpen={setIsModalOpen} />
      </DrawerComponent>
    </div>

      </DashboardLayout>
    </>
    
  );
}
