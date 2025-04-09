import { DrawerComponent } from "../../../components/Modal/Modal";
import { calculateAge } from "../../../lib/date-utils";
import { PatientWithRelations } from "../../../types";
import { PatientEditModal } from "./PatientEditModal";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface PacientTableItemProps {
    patient: PatientWithRelations
}

export const PacientTableItem = ({ patient }: PacientTableItemProps) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  
  const handleRowClick = () => {
    navigate(`/dashboard/patients/${patient.id}`);
  };

    return (
        <>
          <tr key={patient.id} className="hover:bg-gray-100 cursor-pointer" onClick={handleRowClick}> 
            <td className="w-full max-w-0 py-4 pr-3 pl-4 text-sm font-medium text-gray-900 sm:w-auto sm:max-w-none whitespace-nowrap">
              <div className="flex items-center">
                <span className="inline-flex size-11 mr-3 items-center justify-center rounded-full bg-gray-500">
                    <span className="text-xl font-medium text-white">
                      {patient.name.charAt(0).toUpperCase()}
                    </span>
                </span>
                <div>
                  {`${patient.name} ${patient.lastName}`}
                </div>
              </div>
            </td>
            <td className="hidden px-3 py-4 text-sm text-gray-500 lg:table-cell">
              {calculateAge(patient.birthDate)}
            </td>
            <td className="hidden px-3 py-4 text-sm text-gray-500 sm:table-cell">
              {patient.schoolName}
            </td>
            <td className="py-4 pr-4 pl-3 text-right text-sm font-medium sm:pr-0">
              <a
                href="#"
                className="text-indigo-600 hover:text-indigo-900 pr-2"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(true);
                }}
              >
                Editar<span className="sr-only">, {patient.name}</span>
              </a>
            </td>
          </tr>
          <DrawerComponent open={open} setOpen={setOpen} title="Editar paciente">
            <PatientEditModal patient={patient} setOpen={setOpen} />
          </DrawerComponent>
        </>
      );
}
