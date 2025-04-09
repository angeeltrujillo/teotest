import { FormEvent, useState } from "react";
import { Package } from "wasp/entities";
import { createPatientPackage } from "wasp/client/operations";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../components/ui/select";
import { Calendar } from "../../../../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../../../components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "../../../../lib/utils";

interface PatientPackageModalProps {
  setOpen: (open: boolean) => void;
  patientId: number;
  packages: Package[];
}

export const PatientPackageModal = ({ setOpen, patientId, packages }: PatientPackageModalProps) => {
  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [expirationDate, setExpirationDate] = useState<Date | undefined>(new Date());
  const [selectedPackage, setSelectedPackage] = useState<string>("");
  const [discount, setDiscount] = useState<string>("0");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!selectedPackage) {
      newErrors.packageId = 'El paquete es requerido';
    }

    if (!startDate) {
      newErrors.startDate = 'La fecha de inicio es requerida';
    }

    if (!expirationDate) {
      newErrors.expirationDate = 'La fecha de expiración es requerida';
    }

    if (startDate && expirationDate && startDate > expirationDate) {
      newErrors.expirationDate = 'La fecha de expiración debe ser posterior a la fecha de inicio';
    }

    if (isNaN(parseFloat(discount)) || parseFloat(discount) < 0) {
      newErrors.discount = 'El descuento debe ser un número mayor o igual a 0';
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
      await createPatientPackage({
        patientId,
        packageId: parseInt(selectedPackage),
        discount: parseFloat(discount),
        startDate: startDate as Date,
        expirationDate: expirationDate as Date,
      });
      setOpen(false);
    } catch (error) {
      console.error('Error creating patient package:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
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
              {packages.map((pkg) => (
                <SelectItem key={pkg.id} value={pkg.id.toString()}>
                  {pkg.name} - ${pkg.price}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.packageId && <p className="text-sm text-red-500">{errors.packageId}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="discount" className="text-sm font-medium">
            Descuento
          </Label>
          <Input
            type="number"
            id="discount"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            className={cn(errors.discount && "border-red-500 focus-visible:ring-red-500")}
            placeholder="Ingrese el descuento"
            min="0"
            step="0.01"
          />
          {errors.discount && <p className="text-sm text-red-500">{errors.discount}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="startDate" className="text-sm font-medium">
            Fecha de inicio
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !startDate && "text-muted-foreground",
                  errors.startDate && "border-red-500 focus-visible:ring-red-500"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate ? format(startDate, "dd/MM/yyyy") : "Seleccione una fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={setStartDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {errors.startDate && <p className="text-sm text-red-500">{errors.startDate}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="expirationDate" className="text-sm font-medium">
            Fecha de expiración
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !expirationDate && "text-muted-foreground",
                  errors.expirationDate && "border-red-500 focus-visible:ring-red-500"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {expirationDate ? format(expirationDate, "dd/MM/yyyy") : "Seleccione una fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={expirationDate}
                onSelect={setExpirationDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {errors.expirationDate && <p className="text-sm text-red-500">{errors.expirationDate}</p>}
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
