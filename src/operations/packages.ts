import { packageSchema } from '../validation/schemas';
import { HttpError } from 'wasp/server';
import { Package } from 'wasp/entities';
import type { GetPackage, GetPackages, CreatePackage, UpdatePackage, DeletePackage } from 'wasp/server/operations';

export const getPackages: GetPackages<void, Package[]> = async (args, context) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  return context.entities.Package.findMany({
    where: {
      userId: context.user.id
    },
    orderBy: { createdAt: 'desc' },
    include: { 
      payments: true,
      patientPackages: true
    }
  });
};

export const getPackage: GetPackage = async ({ id }, context) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const pkg = await context.entities.Package.findFirst({
    where: {
      id,
      userId: context.user.id
    },
    include: {
      payments: true,
      patientPackages: true
    }
  });

  if (!pkg) {
    throw new HttpError(404, 'Paquete no encontrado');
  }

  return pkg;
};

type CreatePackageInput = Omit<Package, 'id' | 'userId' | 'payments' | 'attendances' | 'patients' | 'createdAt' | 'updatedAt'>;

export const createPackage: CreatePackage<CreatePackageInput, Package> = async (args, context) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const validatedData = packageSchema.parse(args);
  console.log(validatedData);
  // Verify patient belongs to user
  const patient = await context.entities.Patient.findFirst({
    where: {
      userId: context.user.id,
    },
  });

  if (!patient) {
    throw new HttpError(404, 'Paciente no encontrado');
  }

  return context.entities.Package.create({
    data: {
      ...validatedData,
      userId: context.user.id
    },
    include: {
      payments: true,
      patientPackages: true
    }
  });
};

type UpdatePackageInput = Omit<Package, 'userId' | 'payments' | 'patientPackages' | 'patients'>;

export const updatePackage: UpdatePackage<UpdatePackageInput, Package> = async ({ id, ...data }, context) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const pkg = await context.entities.Package.findFirst({
    where: {
      id,
      userId: context.user.id
    }
  });

  if (!pkg) {
    throw new HttpError(404, 'Paquete no encontrado');
  }

  const validatedData = packageSchema.parse(data);

  // Verify patient belongs to user
  const patient = await context.entities.Patient.findFirst({
    where: {
      userId: context.user.id,
    },
  });

  if (!patient) {
    throw new HttpError(404, 'Paciente no encontrado');
  }

  return context.entities.Package.update({
    where: { id },
    data: validatedData,
    include: {
      payments: true,
      patientPackages: true
    }
  });
};

export const deletePackage: DeletePackage = async ({ id }, context) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const pkg = await context.entities.Package.findFirst({
    where: {
      id,
      userId: context.user.id
    }
  });

  if (!pkg) {
    throw new HttpError(404, 'Paquete no encontrado');
  }

  await context.entities.Package.delete({
    where: { id }
  });

  return;
};
