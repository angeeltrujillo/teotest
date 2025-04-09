import { useState } from 'react';
import { DataTable } from '../../components/Table/DataTable';
import { TableRow } from '../../components/Table/TableRow';
import { DrawerComponent } from '../../components/Modal/Modal';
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
  { key: 'amount', header: 'Monto' },
  { key: 'paymentMethod', header: 'Método de Pago' },
  { key: 'billable', header: 'Facturable' },
  { key: 'patient', header: 'Paciente' },
  { key: 'package', header: 'Paquete' },
];

const navigation: Navigation[] = [
  { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: false },
  { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: false },
  { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: false },
  { name: "Asistencias", to: "/dashboard/attendance", icon: CalendarIcon, current: false },
  { name: "Pagos", to: "/dashboard/payments", icon: BanknotesIcon, current: true },
];

// TODO: Replace with actual types from Prisma
interface Payment {
  id: number;
  date: string;
  amount: number;
  paymentMethod: string;
  billable: boolean;
  patient: string;
  package: string;
}

export function PaymentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  
  // TODO: Replace with actual data from API
  const payments: Payment[] = [];

  const handleAdd = () => {
    setSelectedPayment(null);
    setIsModalOpen(true);
  };

  const handleEdit = (payment: Payment) => {
    setSelectedPayment(payment);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    // TODO: Implement delete functionality
    console.log('Delete payment:', id);
  };

  return (
    <>
    <DashboardLayout navigation={navigation}>
    <div>
      <DataTable columns={columns} onAdd={handleAdd}>
        {payments.map((payment) => (
          <TableRow
            key={payment.id}
            columns={[
              { key: 'date', value: payment.date },
              { key: 'amount', value: payment.amount },
              { key: 'paymentMethod', value: payment.paymentMethod },
              { key: 'billable', value: payment.billable ? 'Sí' : 'No' },
              { key: 'patient', value: payment.patient },
              { key: 'package', value: payment.package },
            ]}
            onEdit={() => handleEdit(payment)}
            onDelete={() => handleDelete(payment.id)}
          />
        ))}
      </DataTable>

      <DrawerComponent
        open={isModalOpen}
        setOpen={() => setIsModalOpen(false)}
        title={selectedPayment ? 'Editar Pago' : 'Nuevo Pago'}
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
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
              Monto
            </label>
            <input
              type="number"
              name="amount"
              id="amount"
              step="0.01"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-700">
              Método de Pago
            </label>
            <select
              name="paymentMethod"
              id="paymentMethod"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
              <option value="cash">Efectivo</option>
              <option value="card">Tarjeta</option>
              <option value="transfer">Transferencia</option>
            </select>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              name="billable"
              id="billable"
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="billable" className="ml-2 block text-sm text-gray-900">
              Facturable
            </label>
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
      </DrawerComponent>
    </div>
    </DashboardLayout>
    </>
  );
}
