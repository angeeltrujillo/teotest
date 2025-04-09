import { HttpError } from 'wasp/server'
import { PatientPackage } from 'wasp/entities';
import type { GetPatientPackage, GetPatientPackages, CreatePatientPackage, UpdatePatientPackage, DeletePatientPackage } from 'wasp/server/operations';


export const getPatientPackages: GetPatientPackages<void, PatientPackage[]> = async (args, context) => {
  if (!context.user) { throw new HttpError(401) }
  
  return context.entities.PatientPackage.findMany({
    where: { package: { userId: context.user.id } },
    include: { package: true }
  })
}

type GetPatientPackageInput = { id: number };
export const getPatientPackage: GetPatientPackage<GetPatientPackageInput, PatientPackage> = async ({ id }, context) => {
  if (!context.user) { throw new HttpError(401) }

  const patientPackage = await context.entities.PatientPackage.findUnique({
    where: { id },
    include: { package: true }
  })

  if (!patientPackage) { throw new HttpError(404) }
  if (patientPackage.package.userId !== context.user.id) { throw new HttpError(403) }

  return patientPackage
}
type CreatePatientPackageInput =  Omit<PatientPackage, 'id' | 'createdAt' | 'updatedAt'>;

export const createPatientPackage: CreatePatientPackage<CreatePatientPackageInput, PatientPackage> = async ({ patientId, packageId, discount, startDate, expirationDate }, context) => {
  if (!context.user) { throw new HttpError(401) }

  return context.entities.PatientPackage.create({
    data: {
      patient: { connect: { id: patientId } },
      package: { connect: { id: packageId } },
      discount,
      startDate,
      expirationDate
    }
  })
}

type UpdatePatientPackageInput =  PatientPackage;

export const updatePatientPackage: UpdatePatientPackage<UpdatePatientPackageInput, PatientPackage> = async ({ id, discount, startDate, expirationDate }, context) => {
  if (!context.user) { throw new HttpError(401) }

  const patientPackage = await context.entities.PatientPackage.findUnique({ where: { id }, include: { package: true } })
  if (!patientPackage) { throw new HttpError(404) }
  if (patientPackage.package.userId !== context.user.id) { throw new HttpError(403) }

  return context.entities.PatientPackage.update({
    where: { id },
    data: { discount, startDate, expirationDate }
  })
}

type DeletePatientPackageInput = { id: number };
export const deletePatientPackage: DeletePatientPackage<DeletePatientPackageInput, PatientPackage> = async ({ id }, context) => {
  if (!context.user) { throw new HttpError(401) }

  const patientPackage = await context.entities.PatientPackage.findUnique({ where: { id }, include: { package: true } })
  if (!patientPackage) { throw new HttpError(404) }
  if (patientPackage.package.userId !== context.user.id) { throw new HttpError(403) }

  return context.entities.PatientPackage.delete({ where: { id } })
}