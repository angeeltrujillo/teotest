import { z } from 'zod';

export const patientSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  lastName: z.string().min(1, 'El apellido es requerido'),
  schoolName: z.string().min(1, 'El nombre de la escuela es requerido'),
  birthDate: z.date(),
});

export const packageSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  price: z.number().min(0, 'El precio debe ser mayor a 0'),
  numSessions: z.number().min(1, 'El número de sesiones debe ser mayor a 0'),
});

export const attendanceSchema = z.object({
  date: z.date(),
  status: z.enum(['show', 'no_show']),
  patientPackageId: z.number(),
});

export const paymentSchema = z.object({
  amount: z.number().min(0, 'El monto debe ser mayor a 0'),
  date: z.date(),
  packageId: z.number(),
  patientId: z.number(),
});
