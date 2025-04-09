import { patientSchema } from '../validation/schemas';
import { HttpError } from 'wasp/server';

export const getPatients = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  return context.entities.Patient.findMany({
    where: { userId: context.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      patientPackages: {
        include: {
          package: true
        }
      }
    }
  });
};

export const getPatient = async ({ id }: { id: number }, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const patient = await context.entities.Patient.findFirst({
    where: { 
      id,
      userId: context.user.id
    },
    include: {
      payments: true,
      patientPackages: { include: { package: true }}
    }
  });

  if (!patient) {
    throw new HttpError(404, 'Paciente no encontrado');
  }

  return patient;
};

export const createPatient = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }
  console.log(args);
  const validatedData = patientSchema.parse(args);

  return context.entities.Patient.create({
    data: {
      ...validatedData,
      userId: context.user.id,
    },
    include: {
      payments: true,
      patientPackages: { include: { package: true }}
    }
  });
};

export const updatePatient = async ({ id, ...data }: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  // Verify the patient belongs to the user
  const patient = await context.entities.Patient.findFirst({
    where: { 
      id,
      userId: context.user.id
    }
  });

  if (!patient) {
    throw new HttpError(404, 'Paciente no encontrado');
  }

  const validatedData = patientSchema.parse(data);

  return context.entities.Patient.update({
    where: { id },
    data: validatedData,
    include: {
      payments: true,
      patientPackages: { include: { package: true }}
    }
  });
};

export const deletePatient = async ({ id }: { id: number }, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  // Verify the patient belongs to the user
  const patient = await context.entities.Patient.findFirst({
    where: { 
      id,
      userId: context.user.id
    }
  });

  if (!patient) {
    throw new HttpError(404, 'Paciente no encontrado');
  }

  await context.entities.Patient.delete({
    where: { id }
  });
};


