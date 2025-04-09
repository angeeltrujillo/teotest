import { Package, Patient, PatientPackage, Attendance, Payment } from 'wasp/entities'

export type PatientPackageWithRelations = PatientPackage & {
  package: Package;
  patient: Patient;
}

export type PatientWithRelations = Patient & {
  patientPackages: PatientPackageWithRelations[];
  attendances: Attendance[];
  payments: Payment[];
  packages: Package[];
}
