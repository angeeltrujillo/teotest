import { useState, useEffect } from 'react';
import { getPatients, getPackages, useQuery, getAttendances, createAttendance, updateAttendance, deleteAttendance } from 'wasp/client/operations';
import { DataTable } from '../../components/Table/DataTable';
import { TableRow } from '../../components/Table/TableRow';
import { DrawerComponent } from '../../components/Modal/Modal';
import { DashboardLayout, type Navigation } from '../layout';
import {
  BanknotesIcon,
  CalendarIcon,
  FolderIcon,
  HomeIcon,
  PlusIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import type { Attendance, Patient, PatientPackage, Package } from 'wasp/entities';

type AttendanceFormData = {
  date: string;
  status: 'show' | 'no_show';
  patientPackageId: number;
};

type PatientWithPackages = Patient & {
  patientPackages: PatientPackageWithRelations[];
};

type PatientPackageWithRelations = {
  id: number;
  packageId: number;
  patientId: number;
  discount: number;
  startDate: Date;
  expirationDate: Date;
  createdAt: Date;
  updatedAt: Date;
  patient: Patient;
  package: Package;
};

type AttendanceWithRelations = Attendance & {
  patientPackage: PatientPackageWithRelations;
};
const columns = [
  { key: 'date', header: 'Fecha' },
  { key: 'status', header: 'Estado' },
  { key: 'patient', header: 'Paciente' },
  { key: 'package', header: 'Paquete' },
  { key: 'expiration', header: 'Expira' },
];

const navigation: Navigation[] = [
  { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
  { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: false },
  { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: false },
  { name: "Asistencias", to: "/dashboard/attendance", icon: CalendarIcon, current: true },
  { name: "Pagos", to: "/dashboard/payments", icon: BanknotesIcon, current: false },
];

export function AttendancePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAttendance, setSelectedAttendance] = useState<AttendanceWithRelations | null>(null);
  
  const { data: attendances = [], isLoading: isLoadingAttendances, error: attendancesError } = useQuery(getAttendances);
  const { data: patients = [], isLoading: isLoadingPatients } = useQuery(getPatients);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [availablePatientPackages, setAvailablePatientPackages] = useState<PatientPackageWithRelations[]>([]);


  const [formData, setFormData] = useState<AttendanceFormData>({
    date: new Date().toISOString().slice(0, 16),
    status: 'show' as 'show' | 'no_show',
    patientPackageId: 0,
  });

  useEffect(() => {
    if (selectedAttendance) {
      setFormData({
        date: new Date(selectedAttendance.date).toISOString().slice(0, 16),
        status: selectedAttendance.status as 'show' | 'no_show',
        patientPackageId: selectedAttendance.patientPackage.id,
      });
      setSelectedPatient(selectedAttendance.patientPackage.patient);
      setAvailablePatientPackages([selectedAttendance.patientPackage]);
    } else {
      setFormData({
        date: new Date().toISOString().slice(0, 16),
        status: 'show' as const,
        patientPackageId: 0,
      });
      setSelectedPatient(null);
      setAvailablePatientPackages([]);
    }
  }, [selectedAttendance]);

  const handleAdd = () => {
    setSelectedAttendance(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (selectedAttendance) {
        await updateAttendance({
          id: selectedAttendance.id,
          ...formData,
          date: new Date(formData.date),
        });
      } else {
        await createAttendance({
          ...formData,
          date: new Date(formData.date),
        });
      }
      setIsModalOpen(false);
    } catch (error: any) {
      console.error('Error:', error.message);
    }
  };

  const handleEdit = (attendance: AttendanceWithRelations) => {
    setSelectedAttendance(attendance);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta asistencia?')) {
      try {
        await deleteAttendance({ id });
      } catch (error: any) {
        console.error('Error:', error.message);
      }
    }
  };

  return (
    <>
    <DashboardLayout navigation={navigation}>
    <div className="border-b border-gray-200 pb-5 sm:flex sm:items-center sm:justify-between">
          <div className="sm:flex-auto">
            <h1 className="text-base font-semibold text-gray-900">
              Asistencias
            </h1>
            <p className="mt-2 text-sm text-gray-700">
              Una lista de todos los asistencias, incluyendo nombre, apellido, edad y escuela.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <button
              type="button"
              className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              onClick={handleAdd}
            >
              <PlusIcon aria-hidden="true" className="mr-1.5 -ml-0.5 size-5" />
              Nueva asistencia
        </button>
      </div>
    </div>
    <div>
      <DataTable 
        columns={columns} 
        onAdd={handleAdd}
      >
        {(attendances as AttendanceWithRelations[])?.map((attendance) => (
          <TableRow
            key={attendance.id}
            columns={[
              { key: 'date', value: new Date(attendance.date).toLocaleString() },
              { key: 'status', value: attendance.status === 'show' ? 'Asistió' : 'No Asistió' },
              { key: 'patient', value: `${attendance.patientPackage.patient.name} ${attendance.patientPackage.patient.lastName}` },
              { key: 'package', value: attendance.patientPackage.package.name },
              { key: 'expiration', value: new Date(attendance.patientPackage.expirationDate).toLocaleDateString() },
            ]}
            onEdit={() => handleEdit(attendance)}
            onDelete={() => handleDelete(attendance.id)}
          />
        ))}
      </DataTable>

      <DrawerComponent
        open={isModalOpen}
        setOpen={() => setIsModalOpen(false)}
        title={selectedAttendance ? 'Editar Asistencia' : 'Nueva Asistencia'}
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">
              Fecha
            </label>
            <input
              type="datetime-local"
              name="date"
              id="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
              Estado
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as AttendanceFormData['status'] })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            >
              <option value="show">Asistió</option>
              <option value="no_show">No Asistió</option>
            </select>
          </div>
          <div>
            <label htmlFor="patientId" className="block text-sm font-medium text-gray-700">
              Paciente
            </label>
            <select
              id="patientId"
              name="patientId"
              value={selectedPatient?.id || 0}
              onChange={(e) => {
                const patient = patients.find((p: Patient) => p.id === parseInt(e.target.value));
                setSelectedPatient(patient || null);
                setFormData({ ...formData, patientPackageId: 0 });
                if (patient) {
                  setAvailablePatientPackages(patient.patientPackages || []);
                } else {
                  setAvailablePatientPackages([]);
                }
              }}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            >
              <option value="0">Selecciona un paciente</option>
              {patients?.map((patient: Patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name} {patient.lastName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="patientPackageId" className="block text-sm font-medium text-gray-700">
              Paquete
            </label>
            <select
              id="patientPackageId"
              name="patientPackageId"
              value={formData.patientPackageId}
              onChange={(e) => setFormData({ ...formData, patientPackageId: parseInt(e.target.value) })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
              disabled={!selectedPatient}
            >
              <option value="0">Selecciona un paquete</option>
              {availablePatientPackages.map((pp: PatientPackageWithRelations) => (
                <option key={pp.id} value={pp.id}>
                  {pp.package.name} (Expira: {new Date(pp.expirationDate).toLocaleDateString()})
                </option>
              ))}
            </select>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              className="mr-2 inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              onClick={() => setIsModalOpen(false)}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              disabled={isLoadingPatients}
            >
              {selectedAttendance ? 'Actualizar' : 'Crear'}
            </button>
          </div>
            <select
              name="status"
              id="status"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
              <option value="show">Asistió</option>
              <option value="no_show">No Asistió</option>
            </select>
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
      </DrawerComponent>
    </div>

    </DashboardLayout>
    </>
    
  );
}
