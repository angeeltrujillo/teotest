import { FormEvent, useState } from "react";
import { createPatient } from "wasp/client/operations";
import { Patient } from "wasp/entities";
import { useAuth } from "wasp/client/auth";
import { Button } from "../../../components/ui/button";
import { Calendar } from "../../../components/ui/calendar";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../../../components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "../../../lib/utils";

const handleSave = async (patientData: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    await createPatient(patientData);
    return { success: true };
  } catch (error) {
    console.error('Error creating patient:', error);
    return { success: false, error };
  }
};

interface PatientCreateModalProps {
    setOpen: (open: boolean) => void;
}

export const PatientCreateModal = ({ setOpen }: PatientCreateModalProps) => {
  const { data: user } = useAuth();
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const validateForm = (formData: FormData): boolean => {
    const newErrors: Record<string, string> = {};
    
    const name = formData.get('name') as string;
    if (!name || name.trim() === '') {
      newErrors.name = 'El nombre es requerido';
    }
    
    const lastName = formData.get('lastName') as string;
    if (!lastName || lastName.trim() === '') {
      newErrors.lastName = 'El apellido es requerido';
    }
    
    if (!date) {
      newErrors.birthDate = 'La fecha de nacimiento es requerida';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const calculateAge = (birthDate: Date): number => {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };
  
  return (
    <form className="space-y-6" onSubmit={async (e: FormEvent) => {
      e.preventDefault();
      const form = e.target as HTMLFormElement;
      const formData = new FormData(form);
      
      if (!validateForm(formData)) {
        return;
      }
      
      setIsSubmitting(true);
      
      try {
        const age = date ? calculateAge(date) : 0;
        
        const patientData = {
          name: formData.get('name') as string,
          lastName: formData.get('lastName') as string,
          age,
          birthDate: date as Date,
          schoolName: formData.get('schoolName') as string
        };
        
        const result = await handleSave({
          ...patientData,
          userId: user?.id!
        });
        
        if (result.success) {
          setOpen(false);
        }
      } catch (error) {
        console.error('Error submitting form:', error);
      } finally {
        setIsSubmitting(false);
      }
    }}>
      <div className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="name" className="text-sm font-medium">
            Nombre
          </Label>
          <Input
            type="text"
            name="name"
            id="name"
            className={cn(errors.name && "border-red-500 focus-visible:ring-red-500")}
            placeholder="Ingrese el nombre"
          />
          {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="lastName" className="text-sm font-medium">
            Apellido
          </Label>
          <Input
            type="text"
            name="lastName"
            id="lastName"
            className={cn(errors.lastName && "border-red-500 focus-visible:ring-red-500")}
            placeholder="Ingrese el apellido"
          />
          {errors.lastName && <p className="text-sm text-red-500">{errors.lastName}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="birthDate" className="text-sm font-medium">
            Fecha de Nacimiento
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground",
                  errors.birthDate && "border-red-500 focus-visible:ring-red-500"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "dd/MM/yyyy") : "Seleccione una fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <input type="hidden" name="birthDate" value={date ? date.toISOString() : ''} />
          {errors.birthDate && <p className="text-sm text-red-500">{errors.birthDate}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="schoolName" className="text-sm font-medium">
            Escuela
          </Label>
          <Input
            type="text"
            name="schoolName"
            id="schoolName"
            placeholder="Ingrese el nombre de la escuela (opcional)"
          />
        </div>
      </div>
      <div className="flex justify-end space-x-4 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => setOpen(false)}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Guardando..." : "Guardar"}
        </Button>
      </div>
    </form>
  )
}
