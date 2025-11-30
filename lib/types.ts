// Core type definitions for the HMS

export type TenantStatus = "PENDING" | "VERIFIED" | "ACTIVE" | "SUSPENDED" | "INACTIVE"
export type UserStatus = "ACTIVE" | "INACTIVE" | "LOCKED" | "PASSWORD_EXPIRED"
export type PatientType = "OPD" | "IPD"
export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-"
export type Gender = "MALE" | "FEMALE" | "OTHER"

// System Roles
export enum SystemRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  HOSPITAL_ADMIN = "HOSPITAL_ADMIN",
  DOCTOR = "DOCTOR",
  NURSE = "NURSE",
  PHARMACIST = "PHARMACIST",
  RECEPTIONIST = "RECEPTIONIST",
}

// Permission format: RESOURCE:ACTION
export type Permission = string

// Tenant/Hospital
export interface Tenant {
  id: string
  name: string
  address: string
  contact: string
  licenseNumber: string
  adminEmail: string
  adminPhone: string
  domain: string
  status: TenantStatus
  createdAt: Date
  updatedAt: Date
}

// User
export interface User {
  id: string
  tenantId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  username: string
  passwordHash: string
  department?: string
  specialization?: string
  shift?: string
  roles: SystemRole[]
  permissions: Permission[]
  status: UserStatus
  lastPasswordChange?: Date
  passwordHistory?: string[]
  createdAt: Date
  updatedAt: Date
}

// Role
export interface Role {
  id: string
  tenantId: string
  name: string
  displayName: string
  permissions: Permission[]
  isSystem: boolean
  createdAt: Date
  updatedAt: Date
}

// Patient
export interface Patient {
  id: string
  patientId: string // Format: tenantId-P-sequenceNumber
  tenantId: string
  firstName: string
  lastName: string
  dateOfBirth: Date
  gender: Gender
  bloodGroup: BloodGroup
  address: string
  contact: string
  email?: string
  emergencyContact: string
  emergencyContactName: string
  photoUrl?: string
  patientType: PatientType
  department?: string
  assignedDoctor?: string
  createdAt: Date
  updatedAt: Date
}

// Prescription
export interface Prescription {
  id: string
  prescriptionId: string // Format: tenantId-RX-sequential
  tenantId: string
  patientId: string
  doctorId: string
  medicines: Medicine[]
  diagnosis?: string
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface Medicine {
  name: string
  dosage: string
  frequency: string
  duration: string
  instructions?: string
}

// JWT Token Payload
export interface TokenPayload {
  userId: string
  tenantId: string
  roles: SystemRole[]
  permissions: Permission[]
  iat: number
  exp: number
}

// Menu Item
export interface MenuItem {
  label: string
  permission: Permission
  icon?: string
  path?: string
  children?: MenuItem[]
}

// ABAC Attributes
export interface UserAttributes {
  department?: string
  specialization?: string
  shift?: string
}

export interface ResourceAttributes {
  patientDepartment?: string
  confidentialityLevel?: string
}
