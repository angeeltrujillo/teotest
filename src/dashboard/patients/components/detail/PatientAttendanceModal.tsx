import { FormEvent, useState } from "react";
import { PatientPackageWithRelations } from "../../../../types";
import { Button } from "../../../../components/ui/button";
import { Label } from "../../../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../components/ui/select";
import { Calendar } from "../../../../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../../../components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "../../../../lib/utils";
import { RadioGroup, RadioGroupItem } from "../../../../components/ui/radio-group";

interface PatientAttendanceModalProps {
  setOpen: (open: boolean) => void;
  patientId: number;
  patientPackages: PatientPackageWithRelations[];
}

export const PatientAttendanceModal = ({ setOpen, patientId, patientPackages }: PatientAttendanceModalProps) => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedPackage, setSelectedPackage] = useState<string>("");
  const [status, setStatus] = useState<"show" | "no_show">("show");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!selectedPackage) {
      newErrors.packageId = 'El paquete es requerido';
    }

    if (!date) {
      newErrors.date = 'La fecha es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Replace with your actual attendance creation function
      await createAttendance({
        patientId,
        patientPackageId: parseInt(selectedPackage),
        date: date as Date,
        status
      });
      setOpen(false);
    } catch (error) {
      console.error('Error creating attendance:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // This is a placeholder - you'll need to implement or import the actual function
  const createAttendance = async (data: any) => {
    // Implement your attendance creation logic here
    console.log('Creating attendance:', data);
    return Promise.resolve();
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="date" className="text-sm font-medium">
            Fecha
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground",
                  errors.date && "border-red-500 focus-visible:ring-red-500"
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
          {errors.date && <p className="text-sm text-red-500">{errors.date}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="packageId" className="text-sm font-medium">
            Paquete
          </Label>
          <Select
            value={selectedPackage}
            onValueChange={setSelectedPackage}
          >
            <SelectTrigger 
              className={cn(errors.packageId && "border-red-500 focus-visible:ring-red-500")}
            >
              <SelectValue placeholder="Selecciona un paquete" />
            </SelectTrigger>
            <SelectContent>
              {patientPackages.map((pkg) => (
                <SelectItem key={pkg.id} value={pkg.id.toString()}>
                  {pkg.package.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.packageId && <p className="text-sm text-red-500">{errors.packageId}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <div className="space-y-1">
          <Label className="text-sm font-medium">
            Estado
          </Label>
          <RadioGroup 
            value={status} 
            onValueChange={(value) => setStatus(value as "show" | "no_show")}
            className="flex space-x-4 mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="show" id="show" />
              <Label htmlFor="show">Asistió</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no_show" id="no_show" />
              <Label htmlFor="no_show">No asistió</Label>
            </div>
          </RadioGroup>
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
  );
};
