import { attendanceSchema } from '../validation/schemas';
import { HttpError } from 'wasp/server';

export const getAttendances = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  return context.entities.Attendance.findMany({
    where: { userId: context.user.id },
    orderBy: { date: 'desc' },
    include: {
      patientPackage: {
        include: {
          patient: true,
          package: true
        }
      }
    },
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
      patientPackage: {
        include: {
          patient: true,
          package: true
        }
      }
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

  // Verify patientPackage exists and belongs to user
  const patientPackage = await context.entities.PatientPackage.findFirst({
    where: { 
      id: validatedData.patientPackageId,
      userId: context.user.id
    },
    include: {
      patient: true,
      package: true
    }
  });

  if (!patientPackage) {
    throw new HttpError(404, 'Paquete del paciente no encontrado');
  }

  return context.entities.Attendance.create({
    data: {
      date: validatedData.date,
      status: validatedData.status,
      userId: context.user.id,
      patientPackageId: patientPackage.id
    },
    include: {
      patientPackage: {
        include: {
          patient: true,
          package: true
        }
      }
    }
  });
};

export const updateAttendance = async ({ id, ...data }: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  // Verify the attendance belongs to the user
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

  // Verify patientPackage exists and belongs to user
  const patientPackage = await context.entities.PatientPackage.findFirst({
    where: { 
      id: validatedData.patientPackageId,
      userId: context.user.id
    },
    include: {
      patient: true,
      package: true
    }
  });

  if (!patientPackage) {
    throw new HttpError(404, 'Paquete del paciente no encontrado');
  }

  return context.entities.Attendance.update({
    where: { id },
    data: {
      date: validatedData.date,
      status: validatedData.status,
      patientPackageId: patientPackage.id
    },
    include: {
      patientPackage: {
        include: {
          patient: true,
          package: true
        }
      }
    }
  });
};

export const deleteAttendance = async ({ id }: { id: number }, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  // Verify the attendance belongs to the user
  const attendance = await context.entities.Attendance.findFirst({
    where: { 
      id,
      userId: context.user.id
    }
  });

  if (!attendance) {
    throw new HttpError(404, 'Asistencia no encontrada');
  }

  return context.entities.Attendance.delete({
    where: { id }
  });
};
