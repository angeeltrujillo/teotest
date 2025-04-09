import { useQuery } from 'wasp/client/operations';
import { DashboardLayout, Navigation } from '../layout';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { getPatient, getPackages, createPatientPackage} from 'wasp/client/operations';
import {
  BanknotesIcon,
  CalendarIcon,
  FolderIcon,
  HomeIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { DataTable } from '../../components/Table/DataTable';
import { TableRow } from '../../components/Table/TableRow';
import { useState } from 'react';
import { DrawerComponent } from '../../components/Modal/Modal';
import { useParams } from 'react-router-dom';
import { Package, Attendance, Payment, PatientPackage } from 'wasp/entities';
import { PatientWithRelations, PatientPackageWithRelations } from '../../types';

const navigation: Navigation[] = [
  { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
  { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: true },
  { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: false },
  { name: "Asistencias", to: "/dashboard/attendance", icon: CalendarIcon, current: false },
  { name: "Pagos", to: "/dashboard/payments", icon: BanknotesIcon, current: false },
];

const packageColumns = [
  { key: 'name', header: 'Nombre' },
  { key: 'price', header: 'Precio' },
  { key: 'numSessions', header: 'Sesiones' },
  { key: 'discount', header: 'Descuento' },
  { key: 'startDate', header: 'Fecha Inicio' },
  { key: 'expirationDate', header: 'Fecha Fin' },
];

const attendanceColumns = [
  { key: 'date', header: 'Fecha' },
  { key: 'package', header: 'Paquete' },
];

const paymentColumns = [
  { key: 'date', header: 'Fecha' },
  { key: 'amount', header: 'Monto' },
  { key: 'package', header: 'Paquete' },
];

export function PatientDetailPage() {
  const { id } = useParams();
  const { data: patient, isLoading: patientLoading, error: patientError } = useQuery(getPatient, { id: parseInt(id!) }) as { data: PatientWithRelations | null, isLoading: boolean, error: Error | null };
  const { data: packages, isLoading: packagesLoading, error: packagesError } = useQuery(getPackages);
  const [activeTab, setActiveTab] = useState<'packages' | 'attendances' | 'payments'>('packages');
  const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  if (patientLoading || packagesLoading) return <div>Cargando...</div>;
  if (patientError) return <div>Error: {patientError.message}</div>;
  if (packagesError) return <div>Error: {packagesError.message}</div>;
  if (!patient) return <div>Paciente no encontrado</div>;

  const handleAddPackage = () => {
    setIsPackageModalOpen(true);
  };

  const handleAddAttendance = () => {
    setIsAttendanceModalOpen(true);
  };

  const handleAddPayment = () => {
    setIsPaymentModalOpen(true);
  };

  const handlePackageSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      await createPatientPackage({
        patientId: parseInt(id!),
        packageId: parseInt(formData.get('packageId') as string),
        discount: parseFloat(formData.get('discount') as string),
        startDate: new Date(formData.get('startDate') as string),
        expirationDate: new Date(formData.get('expirationDate') as string),
      });
      setIsPackageModalOpen(false);
    } catch (error) {
      console.error('Error creating patient package:', error);
    }
  };

  return (
    <DashboardLayout navigation={navigation}>
      <div className="min-h-full">
        <div className="bg-white shadow">
          <div className="px-4 sm:px-6 lg:mx-auto lg:max-w-6xl lg:px-8">
            <div className="py-6">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:leading-9">
                {patient.name} {patient.lastName}
              </h1>
              <div className="mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-6">
                <div className="mt-2 flex items-center text-sm text-gray-500">
                  <span className="mr-1.5">Edad:</span> 'Something'
                </div>
                <div className="mt-2 flex items-center text-sm text-gray-500">
                  <span className="mr-1.5">Escuela:</span> {patient.schoolName}
                </div>
                <div className="mt-2 flex items-center text-sm text-gray-500">
                  <span className="mr-1.5">Fecha de nacimiento:</span>
                  {format(new Date(patient.birthDate), 'PPP', { locale: es })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="sm:hidden">
            <select
              className="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value as typeof activeTab)}
            >
              <option value="packages">Paquetes</option>
              <option value="attendances">Asistencias</option>
              <option value="payments">Pagos</option>
            </select>
          </div>
          <div className="hidden sm:block">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                <button
                  onClick={() => setActiveTab('packages')}
                  className={`${
                    activeTab === 'packages'
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  } whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium`}
                >
                  Paquetes
                </button>
                <button
                  onClick={() => setActiveTab('attendances')}
                  className={`${
                    activeTab === 'attendances'
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  } whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium`}
                >
                  Asistencias
                </button>
                <button
                  onClick={() => setActiveTab('payments')}
                  className={`${
                    activeTab === 'payments'
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  } whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium`}
                >
                  Pagos
                </button>
              </nav>
            </div>
          </div>

          <div className="mt-8 px-4 sm:px-6 lg:px-8">
            {activeTab === 'packages' && (
              <>
                <div className="sm:flex sm:items-center">
                  <div className="sm:flex-auto">
                    <h2 className="text-base font-semibold leading-6 text-gray-900">
                      Paquetes
                    </h2>
                  </div>
                  <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                    <button
                      type="button"
                      onClick={handleAddPackage}
                      className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                    >
                      Agregar paquete
                    </button>
                  </div>
                </div>
                <DataTable columns={packageColumns}>
                  {patient.patientPackages?.map((patientPkg: PatientPackageWithRelations) => (
                    <TableRow
                      key={patientPkg.id}
                      columns={[
                        { key: 'name', value: patientPkg.package.name },
                        { key: 'price', value: patientPkg.package.price },
                        { key: 'numSessions', value: patientPkg.package.numSessions },
                        { key: 'discount', value: patientPkg.discount },
                        { key: 'startDate', value: format(new Date(patientPkg.startDate), 'Pp', { locale: es }) },
                        { key: 'expirationDate', value: format(new Date(patientPkg.expirationDate), 'Pp', { locale: es }) },
                      ]}
                    />
                  ))}
                </DataTable>
              </>
            )}

            {activeTab === 'attendances' && (
              <>
                <div className="sm:flex sm:items-center">
                  <div className="sm:flex-auto">
                    <h2 className="text-base font-semibold leading-6 text-gray-900">
                      Asistencias
                    </h2>
                  </div>
                  <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                    <button
                      type="button"
                      onClick={handleAddAttendance}
                      className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                    >
                      Agregar asistencia
                    </button>
                  </div>
                </div>
                <DataTable columns={attendanceColumns}>
                  {patient.attendances?.map((attendance: Attendance) => (
                    <TableRow
                      key={attendance.id}
                      columns={[
                        { key: 'date', value: format(new Date(attendance.date), 'Pp', { locale: es }) },
                        { key: 'package', value: `Paquete ${attendance.patientPackageId}` },
                      ]}
                    />
                  ))}
                </DataTable>
              </>
            )}

            {activeTab === 'payments' && (
              <>
                <div className="sm:flex sm:items-center">
                  <div className="sm:flex-auto">
                    <h2 className="text-base font-semibold leading-6 text-gray-900">
                      Pagos
                    </h2>
                  </div>
                  <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                    <button
                      type="button"
                      onClick={handleAddPayment}
                      className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                    >
                      Agregar pago
                    </button>
                  </div>
                </div>
                <DataTable columns={paymentColumns}>
                  {patient.payments?.map((payment: Payment) => (
                    <TableRow
                      key={payment.id}
                      columns={[
                        { key: 'date', value: format(new Date(payment.date), 'Pp', { locale: es }) },
                        { key: 'amount', value: payment.amount },
                        { key: 'package', value: `Paquete ${payment.packageId}` },
                      ]}
                    />
                  ))}
                </DataTable>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Package Modal */}
      <DrawerComponent
        open={isPackageModalOpen}
        setOpen={setIsPackageModalOpen}
        title="Nuevo Paquete"
      >
        <form className="space-y-4" onSubmit={handlePackageSubmit}>
          <div>
            <label htmlFor="packageId" className="block text-sm font-medium text-gray-700">
              Paquete
            </label>
            <select
              id="packageId"
              name="packageId"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            >
              <option value="">Selecciona un paquete</option>
              {packages?.map((pkg: Package) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.name} - ${pkg.price}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="discount" className="block text-sm font-medium text-gray-700">
              Descuento
            </label>
            <input
              type="number"
              name="discount"
              id="discount"
              step="0.01"
              min="0"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            />
          </div>
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
              Fecha de inicio
            </label>
            <input
              type="date"
              name="startDate"
              id="startDate"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            />
          </div>
          <div>
            <label htmlFor="expirationDate" className="block text-sm font-medium text-gray-700">
              Fecha de expiración
            </label>
            <input
              type="date"
              name="expirationDate"
              id="expirationDate"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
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
              onClick={() => setIsPackageModalOpen(false)}
            >
              Cancelar
            </button>
          </div>
        </form>
      </DrawerComponent>

      {/* Attendance Modal */}
      <DrawerComponent
        open={isAttendanceModalOpen}
        setOpen={setIsAttendanceModalOpen}
        title="Nueva Asistencia"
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
            <label htmlFor="packageId" className="block text-sm font-medium text-gray-700">
              Paquete
            </label>
            <select
              id="packageId"
              name="packageId"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
              {packages?.map((pkg: Package) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.name}
                </option>
              ))}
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
              onClick={() => setIsAttendanceModalOpen(false)}
            >
              Cancelar
            </button>
          </div>
        </form>
      </DrawerComponent>

      {/* Payment Modal */}
      <DrawerComponent
        open={isPaymentModalOpen}
        setOpen={setIsPaymentModalOpen}
        title="Nuevo Pago"
      >
        <form className="space-y-4">
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
              Monto
            </label>
            <input
              type="number"
              name="amount"
              id="amount"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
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
            <label htmlFor="packageId" className="block text-sm font-medium text-gray-700">
              Paquete
            </label>
            <select
              id="packageId"
              name="packageId"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
              {packages?.map((pkg: Package) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.name}
                </option>
              ))}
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
              onClick={() => setIsPaymentModalOpen(false)}
            >
              Cancelar
            </button>
          </div>
        </form>
      </DrawerComponent>
    </DashboardLayout>
  );
}
