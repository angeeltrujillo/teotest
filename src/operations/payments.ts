import { paymentSchema } from '../validation/schemas';
import { HttpError } from 'wasp/server';

export const getPayments = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  return context.entities.Payment.findMany({
    where: {
      userId: context.user.id
    },
    orderBy: { createdAt: 'desc' },
    include: { 
      patient: true, 
      package: true 
    }
  });
};

export const getPayment = async ({ id }: { id: number }, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const payment = await context.entities.Payment.findFirst({
    where: {
      id,
      userId: context.user.id
    },
    include: { 
      patient: true, 
      package: true 
    }
  });

  if (!payment) {
    throw new HttpError(404, 'Pago no encontrado');
  }

  return payment;
};

export const createPayment = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const validatedData = paymentSchema.parse(args);

  // Verify patient belongs to user
  const patient = await context.entities.Patient.findFirst({
    where: {
      id: validatedData.patientId,
      userId: context.user.id,
    },
  });

  if (!patient) {
    throw new HttpError(404, 'Paciente no encontrado');
  }

  // Verify package belongs to patient
  const pkg = await context.entities.Package.findFirst({
    where: {
      id: validatedData.packageId,
      patientId: validatedData.patientId,
    },
  });

  if (!pkg) {
    throw new HttpError(404, 'Paquete no encontrado');
  }

  // Calculate total paid for this package
  const totalPaid = await context.entities.Payment.aggregate({
    where: {
      packageId: validatedData.packageId,
    },
    _sum: {
      amount: true,
    },
  });

  const remainingAmount = pkg.price - (totalPaid._sum.amount || 0);

  // Verify payment amount doesn't exceed remaining amount
  if (validatedData.amount > remainingAmount) {
    throw new HttpError(400, `El monto del pago excede el saldo pendiente (${remainingAmount})`);
  }

  return context.entities.Payment.create({
    data: {
      ...validatedData,
      userId: context.user.id
    },
    include: { 
      patient: true, 
      package: true 
    }
  });
};

export const updatePayment = async ({ id, ...data }: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const payment = await context.entities.Payment.findFirst({
    where: {
      id,
      userId: context.user.id
    }
  });

  if (!payment) {
    throw new HttpError(404, 'Pago no encontrado');
  }

  const validatedData = paymentSchema.parse(data);

  // Verify patient belongs to user
  const patient = await context.entities.Patient.findFirst({
    where: {
      id: validatedData.patientId,
      userId: context.user.id,
    },
  });

  if (!patient) {
    throw new HttpError(404, 'Paciente no encontrado');
  }

  // Verify package belongs to user
  const pkg = await context.entities.Package.findFirst({
    where: {
      id: validatedData.packageId,
      userId: context.user.id
    },
  });

  if (!pkg) {
    throw new HttpError(404, 'Paquete no encontrado');
  }

  // Calculate total paid for this package (excluding current payment)
  const totalPaid = await context.entities.Payment.aggregate({
    where: {
      packageId: validatedData.packageId,
      id: { not: id },
      userId: context.user.id
    },
    _sum: {
      amount: true,
    },
  });

  const remainingAmount = pkg.price - (totalPaid._sum.amount || 0);

  // Verify payment amount doesn't exceed remaining amount
  if (validatedData.amount > remainingAmount) {
    throw new HttpError(400, `El monto del pago excede el saldo pendiente (${remainingAmount})`);
  }

  return context.entities.Payment.update({
    where: { id },
    data: validatedData,
    include: { 
      patient: true, 
      package: true 
    }
  });
};

export const deletePayment = async ({ id }: { id: number }, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const payment = await context.entities.Payment.findFirst({
    where: {
      id,
      userId: context.user.id
    }
  });

  if (!payment) {
    throw new HttpError(404, 'Pago no encontrado');
  }

  await context.entities.Payment.delete({
    where: { id }
  });

  return { success: true };
};
