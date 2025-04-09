import { format } from "date-fns";
import { es } from "date-fns/locale";
import { PatientWithRelations } from "../../../../types";
import { calculateAge } from "../../../../lib/date-utils";
import { Card, CardContent } from "../../../../components/ui/card";
import { CalendarDaysIcon, AcademicCapIcon, UserIcon } from "@heroicons/react/24/outline";

interface PatientInfoProps {
  patient: PatientWithRelations;
}

export const PatientInfo = ({ patient }: PatientInfoProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100">
          <span className="text-2xl font-medium text-indigo-600">
            {patient.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {patient.name} {patient.lastName}
          </h1>
          <p className="text-sm text-gray-500">
            Paciente #{patient.id}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center p-6">
            <UserIcon className="h-8 w-8 text-indigo-500 mr-4" />
            <div>
              <p className="text-sm font-medium text-gray-500">Edad</p>
              <p className="text-lg font-semibold">{calculateAge(patient.birthDate)} años</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <CalendarDaysIcon className="h-8 w-8 text-indigo-500 mr-4" />
            <div>
              <p className="text-sm font-medium text-gray-500">Fecha de nacimiento</p>
              <p className="text-lg font-semibold">{format(new Date(patient.birthDate), 'PPP', { locale: es })}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <AcademicCapIcon className="h-8 w-8 text-indigo-500 mr-4" />
            <div>
              <p className="text-sm font-medium text-gray-500">Escuela</p>
              <p className="text-lg font-semibold">{patient.schoolName || 'No especificada'}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
