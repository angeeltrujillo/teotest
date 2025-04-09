import { useQuery } from 'wasp/client/operations';
import { DashboardLayout, Navigation } from '../layout';
import { getPatient, getPackages } from 'wasp/client/operations';
import {
  FolderIcon,
  HomeIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { useParams } from 'react-router-dom';
import { Package } from 'wasp/entities';
import { PatientWithRelations } from '../../types';
import { PatientInfo } from './components/detail/PatientInfo';
import { PatientTabs } from './components/detail/PatientTabs';

const navigation: Navigation[] = [
  { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
  { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: true },
  { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: false },
];

export function PatientDetailPage() {
  const { id } = useParams();
  const { data: patient, isLoading: patientLoading, error: patientError } = useQuery(getPatient, { id: parseInt(id!) }) as { data: PatientWithRelations | null, isLoading: boolean, error: Error | null };
  const { data: packages, isLoading: packagesLoading, error: packagesError } = useQuery(getPackages);

  if (patientLoading || packagesLoading) {
    return (
      <DashboardLayout navigation={navigation}>
        <div className="flex items-center justify-center h-screen">
          <div className="animate-pulse text-lg font-medium">Cargando...</div>
        </div>
      </DashboardLayout>
    );
  }
  
  if (patientError || packagesError) {
    return (
      <DashboardLayout navigation={navigation}>
        <div className="flex items-center justify-center h-screen">
          <div className="text-red-500 text-lg font-medium">
            Error: {patientError?.message || packagesError?.message}
          </div>
        </div>
      </DashboardLayout>
    );
  }
  
  if (!patient) {
    return (
      <DashboardLayout navigation={navigation}>
        <div className="flex items-center justify-center h-screen">
          <div className="text-lg font-medium">Paciente no encontrado</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout navigation={navigation}>
      <div className="container mx-auto h-screen">
        <div className="mb-8">
          <PatientInfo patient={patient} />
        </div>

        <div className="bg-white rounded-lg shadow">
          <PatientTabs patient={patient} packages={packages || []} />
        </div>
      </div>
    </DashboardLayout>
  );
}
