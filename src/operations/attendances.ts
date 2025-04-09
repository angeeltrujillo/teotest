import { attendanceSchema } from '../validation/schemas';
import { HttpError } from 'wasp/server';

export const getAttendances = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  return context.entities.Attendance.findMany({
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

export const getAttendance = async ({ id }: { id: number }, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const attendance = await context.entities.Attendance.findFirst({
    where: {
      id,
      userId: context.user.id
    },
    include: { 
      patient: true, 
      package: true 
    }
  });

  if (!attendance) {
    throw new HttpError(404, 'Asistencia no encontrada');
  }

  return attendance;
};

export const createAttendance = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const validatedData = attendanceSchema.parse(args);

  // Verify patient belongs to user
  const patient = await context.entities.Patient.findFirst({
    where: {
      id: validatedData.patientPackageId,
      userId: context.user.id,
    },
  });

  if (!patient) {
    throw new HttpError(404, 'Paciente no encontrado');
  }

  // Verify package belongs to user
  const pkg = await context.entities.Package.findFirst({
    where: {
      id: validatedData.patientPackageId,
      userId: context.user.id
    },
  });

  if (!pkg) {
    throw new HttpError(404, 'Paquete no encontrado');
  }

  // Verify package is not expired
  if (pkg.expirationDate < new Date()) {
    throw new HttpError(400, 'El paquete ha expirado');
  }

  // Verify package has available sessions
  const attendances = await context.entities.Attendance.count({
    where: {
      patientPackageId: validatedData.patientPackageId,
      userId: context.user.id
    },
  });

  if (attendances >= pkg.numSessions) {
    throw new HttpError(400, 'El paquete no tiene sesiones disponibles');
  }

  return context.entities.Attendance.create({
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

export const updateAttendance = async ({ id, ...data }: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const attendance = await context.entities.Attendance.findFirst({
    where: {
      id,
      userId: context.user.id
    }
  });

  if (!attendance) {
    throw new HttpError(404, 'Asistencia no encontrada');
  }

  const validatedData = attendanceSchema.parse(data);

  // Verify patient belongs to user
  const patient = await context.entities.Patient.findFirst({
    where: {
      id: validatedData.patientPackageId,
      userId: context.user.id,
    },
  });

  if (!patient) {
    throw new HttpError(404, 'Paciente no encontrado');
  }

  // Verify package belongs to user
  const pkg = await context.entities.Package.findFirst({
    where: {
      id: validatedData.patientPackageId,
      userId: context.user.id
    },
  });

  if (!pkg) {
    throw new HttpError(404, 'Paquete no encontrado');
  }

  return context.entities.Attendance.update({
    where: { id },
    data: validatedData,
    include: { 
      patient: true, 
      package: true 
    }
  });
};

export const deleteAttendance = async ({ id }: { id: number }, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const attendance = await context.entities.Attendance.findFirst({
    where: {
      id,
      userId: context.user.id
    }
  });

  if (!attendance) {
    throw new HttpError(404, 'Asistencia no encontrada');
  }

  await context.entities.Attendance.delete({
    where: { id }
  });

  return { success: true };
};
