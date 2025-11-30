// Dynamic menu configuration based on permissions

import type { MenuItem } from "./types"
import { PERMISSIONS } from "./permissions"

export const menuConfig: MenuItem[] = [
  {
    label: "Dashboard",
    permission: PERMISSIONS.DASHBOARD_VIEW,
    icon: "LayoutDashboard",
    path: "/dashboard",
  },
  {
    label: "Patients",
    permission: PERMISSIONS.PATIENT_READ,
    icon: "HeartPulse",
    children: [
      {
        label: "Register Patient",
        permission: PERMISSIONS.PATIENT_CREATE,
        path: "/dashboard/patients",
      },
      {
        label: "OPD Patients",
        permission: PERMISSIONS.PATIENT_READ,
        path: "/dashboard/patients?type=OPD",
      },
      {
        label: "IPD Patients",
        permission: PERMISSIONS.PATIENT_READ,
        path: "/dashboard/patients?type=IPD",
      },
    ],
  },
  {
    label: "Prescriptions",
    permission: PERMISSIONS.PRESCRIPTION_READ,
    icon: "Pill",
    children: [
      {
        label: "Create Prescription",
        permission: PERMISSIONS.PRESCRIPTION_CREATE,
        path: "/dashboard/prescriptions",
      },
      {
        label: "View All",
        permission: PERMISSIONS.PRESCRIPTION_READ,
        path: "/dashboard/prescriptions",
      },
    ],
  },
  {
    label: "Appointments",
    permission: PERMISSIONS.APPOINTMENT_READ,
    icon: "Calendar",
    path: "/dashboard/appointments",
  },
  {
    label: "User Management",
    permission: PERMISSIONS.USER_READ,
    icon: "Users",
    children: [
      {
        label: "All Users",
        permission: PERMISSIONS.USER_READ,
        path: "/dashboard/users",
      },
      {
        label: "Roles & Permissions",
        permission: PERMISSIONS.ROLE_READ,
        path: "/dashboard/roles",
      },
    ],
  },
  {
    label: "Pharmacy",
    permission: PERMISSIONS.PHARMACY_VIEW,
    icon: "Pill",
    path: "/dashboard/pharmacy",
  },
  {
    label: "Reports",
    permission: PERMISSIONS.REPORTS_VIEW,
    icon: "FileText",
    path: "/dashboard/reports",
  },
  {
    label: "Settings",
    permission: PERMISSIONS.HOSPITAL_SETTINGS,
    icon: "Settings",
    children: [
      {
        label: "Hospital Profile",
        permission: PERMISSIONS.HOSPITAL_UPDATE,
        path: "/dashboard/settings/hospital",
      },
      {
        label: "System Settings",
        permission: PERMISSIONS.HOSPITAL_SETTINGS,
        path: "/dashboard/settings",
      },
    ],
  },
]
