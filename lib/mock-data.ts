// Mock data for development and testing

import {
  type Tenant,
  type User,
  type Patient,
  SystemRole,
  type Prescription,
} from "./types"
import { getUserPermissions } from "./permissions"

// -------------------------------
//   MOCK TENANTS
// -------------------------------
export const mockTenants: Tenant[] = [
  {
    id: "tenant-001",
    name: "City Hospital",
    address: "123 Health Street, New York, NY 10001",
    contact: "+1-555-0100",
    licenseNumber: "HOS-NY-2024-001",
    adminEmail: "admin@cityhospital.com",
    adminPhone: "+1-555-1000",
    domain: "cityhospital",
    status: "ACTIVE",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
]

// -------------------------------
//   MOCK USERS
// -------------------------------
export const mockUsers: User[] = [
  // SUPER ADMIN
  {
    id: "user-superadmin",
    tenantId: "tenant-001",
    firstName: "Super",
    lastName: "Admin",
    email: "super.admin@platform.hms",
    phone: "+1-555-9999",
    username: "super.admin@platform.hms",
    passwordHash: btoa("Admin@123"),
    roles: [SystemRole.SUPER_ADMIN],
    permissions: getUserPermissions([SystemRole.SUPER_ADMIN]),
    status: "ACTIVE",
    createdAt: new Date(),
    updatedAt: new Date(),
  },

  // HOSPITAL ADMIN
  {
    id: "user-admin",
    tenantId: "tenant-001",
    firstName: "Hospital",
    lastName: "Admin",
    email: "admin@cityhospital.com",
    phone: "+1-555-0101",
    username: "admin@cityhospital.com",
    passwordHash: btoa("Admin@123"),
    department: "Administration",
    roles: [SystemRole.HOSPITAL_ADMIN],
    permissions: getUserPermissions([SystemRole.HOSPITAL_ADMIN]),
    status: "ACTIVE",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },

  // DOCTOR
  {
    id: "user-doctor",
    tenantId: "tenant-001",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@cityhospital.com",
    phone: "+1-555-0200",
    username: "john.doe@cityhospital.com",
    passwordHash: btoa("Doctor@123"),
    department: "Cardiology",
    specialization: "Cardiologist",
    roles: [SystemRole.DOCTOR],
    permissions: getUserPermissions([SystemRole.DOCTOR]),
    status: "ACTIVE",
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-05"),
  },

  // NURSE
  {
    id: "user-nurse",
    tenantId: "tenant-001",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@cityhospital.com",
    phone: "+1-555-0300",
    username: "jane.smith@cityhospital.com",
    passwordHash: btoa("Nurse@123"),
    department: "Emergency",
    shift: "Morning",
    roles: [SystemRole.NURSE],
    permissions: getUserPermissions([SystemRole.NURSE]),
    status: "ACTIVE",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },

  // PHARMACIST
  {
    id: "user-pharmacist",
    tenantId: "tenant-001",
    firstName: "Mike",
    lastName: "Johnson",
    email: "mike.johnson@cityhospital.com",
    phone: "+1-555-0400",
    username: "mike.johnson@cityhospital.com",
    passwordHash: btoa("Pharma@123"),
    department: "Pharmacy",
    roles: [SystemRole.PHARMACIST],
    permissions: getUserPermissions([SystemRole.PHARMACIST]),
    status: "ACTIVE",
    createdAt: new Date("2024-01-12"),
    updatedAt: new Date("2024-01-12"),
  },
]

// -------------------------------
//   MOCK PATIENTS
// -------------------------------
export const mockPatients: Patient[] = [
  {
    id: "patient-001",
    patientId: "tenant-001-P-000001",
    tenantId: "tenant-001",
    firstName: "Robert",
    lastName: "Williams",
    dateOfBirth: new Date("1985-05-15"),
    gender: "MALE",
    bloodGroup: "A+",
    address: "789 Oak Street, New York, NY 10002",
    contact: "+1-555-1001",
    email: "robert.williams@email.com",
    emergencyContact: "+1-555-1002",
    emergencyContactName: "Mary Williams (Wife)",
    patientType: "OPD",
    department: "Cardiology",
    assignedDoctor: "user-doctor",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
  {
    id: "patient-002",
    patientId: "tenant-001-P-000002",
    tenantId: "tenant-001",
    firstName: "Jennifer",
    lastName: "Davis",
    dateOfBirth: new Date("1992-08-22"),
    gender: "FEMALE",
    bloodGroup: "B+",
    address: "321 Pine Avenue, New York, NY 10003",
    contact: "+1-555-2001",
    email: "jennifer.davis@email.com",
    emergencyContact: "+1-555-2002",
    emergencyContactName: "James Davis (Husband)",
    patientType: "IPD",
    department: "Emergency",
    assignedDoctor: "user-doctor",
    createdAt: new Date("2024-02-05"),
    updatedAt: new Date("2024-02-05"),
  },
]

// -------------------------------
//   MOCK PRESCRIPTIONS
// -------------------------------
export const mockPrescriptions: Prescription[] = [
  {
    id: "rx-001",
    prescriptionId: "tenant-001-RX-000001",
    tenantId: "tenant-001",
    patientId: "patient-001",
    doctorId: "user-doctor",
    medicines: [
      {
        name: "Aspirin",
        dosage: "75mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Take after breakfast",
      },
      {
        name: "Atorvastatin",
        dosage: "20mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Take before bedtime",
      },
    ],
    diagnosis: "Hypertension",
    notes: "Regular follow-up required",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
]
