import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../../../components/ui/tabs";
import { Button } from "../../../../components/ui/button";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { PatientWithRelations, PatientPackageWithRelations } from "../../../../types";
import { Package, Attendance, Payment } from "wasp/entities";
import { PlusIcon } from "@heroicons/react/24/outline";
import { DrawerComponent } from "../../../../components/Modal/Modal";
import { PatientPackageModal } from "./PatientPackageModal";
import { PatientAttendanceModal } from "./PatientAttendanceModal";
import { PatientPaymentModal } from "./PatientPaymentModal";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../../components/ui/table";

interface PatientTabsProps {
  patient: PatientWithRelations;
  packages: Package[];
}

export const PatientTabs = ({ patient, packages }: PatientTabsProps) => {
  const [activeTab, setActiveTab] = useState("packages");
  const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="packages">Paquetes</TabsTrigger>
          <TabsTrigger value="attendances">Asistencias</TabsTrigger>
          <TabsTrigger value="payments">Pagos</TabsTrigger>
        </TabsList>

        <TabsContent value="packages" className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Paquetes</h2>
            <Button onClick={() => setIsPackageModalOpen(true)}>
              <PlusIcon className="h-5 w-5 mr-2" />
              Agregar paquete
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Sesiones</TableHead>
                  <TableHead>Descuento</TableHead>
                  <TableHead>Fecha Inicio</TableHead>
                  <TableHead>Fecha Fin</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patient.patientPackages && patient.patientPackages.length > 0 ? (
                  patient.patientPackages.map((patientPkg: PatientPackageWithRelations) => (
                    <TableRow key={patientPkg.id}>
                      <TableCell className="font-medium">{patientPkg.package.name}</TableCell>
                      <TableCell>${patientPkg.package.price}</TableCell>
                      <TableCell>{patientPkg.package.numSessions}</TableCell>
                      <TableCell>${patientPkg.discount}</TableCell>
                      <TableCell>{format(new Date(patientPkg.startDate), 'dd/MM/yyyy', { locale: es })}</TableCell>
                      <TableCell>{format(new Date(patientPkg.expirationDate), 'dd/MM/yyyy', { locale: es })}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                      No hay paquetes registrados
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="attendances" className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Asistencias</h2>
            <Button onClick={() => setIsAttendanceModalOpen(true)}>
              <PlusIcon className="h-5 w-5 mr-2" />
              Agregar asistencia
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Paquete</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patient.attendances && patient.attendances.length > 0 ? (
                  patient.attendances.map((attendance: Attendance) => (
                    <TableRow key={attendance.id}>
                      <TableCell className="font-medium">
                        {format(new Date(attendance.date), 'dd/MM/yyyy', { locale: es })}
                      </TableCell>
                      <TableCell>
                        {patient.patientPackages?.find(pp => pp.id === attendance.patientPackageId)?.package.name || 
                          `Paquete ${attendance.patientPackageId}`}
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs ${attendance.status === 'show' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {attendance.status === 'show' ? 'Asistió' : 'No asistió'}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center py-6 text-muted-foreground">
                      No hay asistencias registradas
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="payments" className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Pagos</h2>
            <Button onClick={() => setIsPaymentModalOpen(true)}>
              <PlusIcon className="h-5 w-5 mr-2" />
              Agregar pago
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Paquete</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patient.payments && patient.payments.length > 0 ? (
                  patient.payments.map((payment: Payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">
                        {format(new Date(payment.date), 'dd/MM/yyyy', { locale: es })}
                      </TableCell>
                      <TableCell>${payment.amount}</TableCell>
                      <TableCell>
                        {patient.patientPackages?.find(pp => pp.id === payment.packageId)?.package.name || 
                          `Paquete ${payment.packageId}`}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center py-6 text-muted-foreground">
                      No hay pagos registrados
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <DrawerComponent
        open={isPackageModalOpen}
        setOpen={setIsPackageModalOpen}
        title="Nuevo Paquete"
      >
        <PatientPackageModal 
          setOpen={setIsPackageModalOpen} 
          patientId={patient.id} 
          packages={packages} 
        />
      </DrawerComponent>

      <DrawerComponent
        open={isAttendanceModalOpen}
        setOpen={setIsAttendanceModalOpen}
        title="Nueva Asistencia"
      >
        <PatientAttendanceModal 
          setOpen={setIsAttendanceModalOpen} 
          patientId={patient.id} 
          patientPackages={patient.patientPackages || []} 
        />
      </DrawerComponent>

      <DrawerComponent
        open={isPaymentModalOpen}
        setOpen={setIsPaymentModalOpen}
        title="Nuevo Pago"
      >
        <PatientPaymentModal 
          setOpen={setIsPaymentModalOpen} 
          patientId={patient.id} 
          patientPackages={patient.patientPackages || []} 
        />
      </DrawerComponent>
    </div>
  );
};
