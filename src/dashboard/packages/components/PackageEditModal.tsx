import { FormEvent, useState } from "react";
import { Package } from "wasp/entities";
import { Label } from "../../../components/ui/label";
import { Input } from "../../../components/ui/input";
import { cn } from "../../../lib/utils";
import { Button } from "../../../components/ui/button";
import { updatePackage } from "wasp/client/operations";
import { PackageDeleteAlert } from "./PackageDeleteAlert"

interface PackageEditModalProps {
  setOpen: (open: boolean) => void;
  package: Package;
}

export const PackageEditModal = ({ setOpen, package: pkg }: PackageEditModalProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const validateForm = (formData: FormData): boolean => {
    const newErrors: Record<string, string> = {};
    
    const name = formData.get('name') as string;
    if (!name || name.trim() === '') {
      newErrors.name = 'El nombre es requerido';
    }
    
    const price = formData.get('price') as string;
    if (!price || isNaN(Number(price)) || Number(price) <= 0) {
      newErrors.price = 'El precio debe ser un número mayor a 0';
    }
    
    const numSessions = formData.get('numSessions') as string;
    if (!numSessions || isNaN(Number(numSessions)) || Number(numSessions) <= 0) {
      newErrors.numSessions = 'El número de sesiones debe ser un número mayor a 0';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <>
      {showDeleteModal && (
        <div className="relative z-20">
          <PackageDeleteAlert
            onClose={() => setShowDeleteModal(false)}
            setOpenEditModal={() => setOpen(false)}
            packageId={pkg.id}
          />
        </div>
      )}
       
      <form className="space-y-6" onSubmit={async (e: FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);
        
        if (!validateForm(formData)) {
          return;
        }
        
        setIsSubmitting(true);
        
        try {
          const packageData = {
            id: pkg.id,
            name: formData.get('name') as string,
            price: Number(formData.get('price')),
            numSessions: Number(formData.get('numSessions')),
            createdAt: pkg.createdAt,
            updatedAt: new Date()
          };
          
          await updatePackage({ ...packageData });
          setOpen(false);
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
              defaultValue={pkg.name}
              className={cn(errors.name && "border-red-500 focus-visible:ring-red-500")}
              placeholder="Ingrese el nombre del paquete"
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
          </div>
        </div>
  
        <div className="space-y-2">
          <div className="space-y-1">
            <Label htmlFor="price" className="text-sm font-medium">
              Precio
            </Label>
            <Input
              type="number"
              name="price"
              id="price"
              defaultValue={pkg.price}
              className={cn(errors.price && "border-red-500 focus-visible:ring-red-500")}
              placeholder="Ingrese el precio"
              min="0"
              step="0.01"
            />
            {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
          </div>
        </div>
  
        <div className="space-y-2">
          <div className="space-y-1">
            <Label htmlFor="numSessions" className="text-sm font-medium">
              Número de Sesiones
            </Label>
            <Input
              type="number"
              name="numSessions"
              id="numSessions"
              defaultValue={pkg.numSessions}
              className={cn(errors.numSessions && "border-red-500 focus-visible:ring-red-500")}
              placeholder="Ingrese el número de sesiones"
              min="1"
              step="1"
            />
            {errors.numSessions && <p className="text-sm text-red-500">{errors.numSessions}</p>}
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
            type="button"
            variant="destructive"
            onClick={() => setShowDeleteModal(true)}
          >
            Eliminar
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Guardando..." : "Guardar"}
          </Button>
        </div>
      </form>
    </>
  )
}
