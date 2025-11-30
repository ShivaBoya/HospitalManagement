"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { mockPatients, mockPrescriptions, mockUsers, mockTenants } from "@/lib/mock-data"
import { PERMISSIONS } from "@/lib/permissions"
import { HeartPulse, Users, FileText, Activity, TrendingUp, Calendar, Clock, ArrowRight } from "@/components/icons"
import Link from "next/link"
import { SystemRole } from "@/lib/types"

export default function DashboardPage() {
  const currentUser = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "{}") : {}

  const tenant = mockTenants.find((t) => t.id === currentUser.tenantId)

  // Calculate stats
  const totalPatients = mockPatients.filter((p) => p.tenantId === currentUser.tenantId).length
  const opdPatients = mockPatients.filter((p) => p.tenantId === currentUser.tenantId && p.patientType === "OPD").length
  const ipdPatients = mockPatients.filter((p) => p.tenantId === currentUser.tenantId && p.patientType === "IPD").length
  const totalStaff = mockUsers.filter((u) => u.tenantId === currentUser.tenantId).length
  const totalPrescriptions = mockPrescriptions.filter((p) => p.tenantId === currentUser.tenantId).length

  // Recent patients
  const recentPatients = mockPatients
    .filter((p) => p.tenantId === currentUser.tenantId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  // Recent prescriptions
  const recentPrescriptions = mockPrescriptions
    .filter((p) => p.tenantId === currentUser.tenantId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  const getPatientInfo = (patientId: string) => {
    const patient = mockPatients.find((p) => p.id === patientId)
    return patient ? `${patient.firstName} ${patient.lastName}` : "Unknown"
  }

  const getDoctorInfo = (doctorId: string) => {
    const doctor = mockUsers.find((u) => u.id === doctorId)
    return doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : "Unknown"
  }

  const calculateAge = (dateOfBirth: Date) => {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }

    return age
  }

  const getRoleBasedGreeting = () => {
    const role = currentUser.roles?.[0]
    switch (role) {
      case SystemRole.DOCTOR:
        return "Ready to see patients today?"
      case SystemRole.NURSE:
        return "Ready to provide care?"
      case SystemRole.PHARMACIST:
        return "Ready to fulfill prescriptions?"
      case SystemRole.RECEPTIONIST:
        return "Ready to assist patients?"
      case SystemRole.HOSPITAL_ADMIN:
        return "Manage your hospital operations"
      default:
        return "Welcome to your dashboard"
    }
  }

  return (
    <AuthGuard requiredPermissions={[PERMISSIONS.DASHBOARD_VIEW]}>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Welcome back, {currentUser.firstName}</h1>
              <p className="text-muted-foreground">{getRoleBasedGreeting()}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="px-3 py-1">
                <Activity className="mr-2 h-3 w-3" />
                {tenant?.name}
              </Badge>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
                <HeartPulse className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalPatients}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-success">+{Math.floor(totalPatients * 0.12)}</span> from last month
                </p>
                <div className="mt-3 flex gap-2 text-xs">
                  <Badge variant="secondary" className="bg-success/10 text-success">
                    OPD: {opdPatients}
                  </Badge>
                  <Badge variant="secondary" className="bg-destructive/10 text-destructive">
                    IPD: {ipdPatients}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Staff Members</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalStaff}</div>
                <p className="text-xs text-muted-foreground mt-1">Active hospital personnel</p>
                <div className="mt-3">
                  <Badge variant="secondary">
                    Doctors: {mockUsers.filter((u) => u.roles.includes(SystemRole.DOCTOR)).length}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Prescriptions</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalPrescriptions}</div>
                <p className="text-xs text-muted-foreground mt-1">Total issued prescriptions</p>
                <div className="mt-3">
                  <Badge variant="secondary">This month: {totalPrescriptions}</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground mt-1">Scheduled for today</p>
                <div className="mt-3 flex items-center gap-1 text-xs text-accent">
                  <Clock className="h-3 w-3" />
                  <span>Next: 10:30 AM</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks for your role</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {currentUser.roles?.includes(SystemRole.DOCTOR) && (
                  <>
                    <Link href="/dashboard/prescriptions">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <FileText className="mr-2 h-4 w-4" />
                        Create Prescription
                      </Button>
                    </Link>
                    <Link href="/dashboard/patients">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <HeartPulse className="mr-2 h-4 w-4" />
                        View Patients
                      </Button>
                    </Link>
                  </>
                )}
                {currentUser.roles?.includes(SystemRole.RECEPTIONIST) && (
                  <>
                    <Link href="/dashboard/patients">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Users className="mr-2 h-4 w-4" />
                        Register Patient
                      </Button>
                    </Link>
                    <Link href="/dashboard/appointments">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Calendar className="mr-2 h-4 w-4" />
                        Book Appointment
                      </Button>
                    </Link>
                  </>
                )}
                {currentUser.roles?.includes(SystemRole.HOSPITAL_ADMIN) && (
                  <>
                    <Link href="/dashboard/users">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Users className="mr-2 h-4 w-4" />
                        Manage Users
                      </Button>
                    </Link>
                    <Link href="/dashboard/reports">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <TrendingUp className="mr-2 h-4 w-4" />
                        View Reports
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Recent Patients */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Patients</CardTitle>
                    <CardDescription>Latest patient registrations</CardDescription>
                  </div>
                  <Link href="/dashboard/patients">
                    <Button variant="ghost" size="sm">
                      View all
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPatients.map((patient) => (
                    <div key={patient.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-medium">
                          {patient.firstName[0]}
                          {patient.lastName[0]}
                        </div>
                        <div>
                          <p className="text-sm font-medium">
                            {patient.firstName} {patient.lastName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {calculateAge(patient.dateOfBirth)}Y • {patient.gender} • {patient.bloodGroup}
                          </p>
                        </div>
                      </div>
                      <Badge
                        className={
                          patient.patientType === "IPD"
                            ? "bg-destructive/10 text-destructive"
                            : "bg-success/10 text-success"
                        }
                        variant="secondary"
                      >
                        {patient.patientType}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Prescriptions */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Prescriptions</CardTitle>
                    <CardDescription>Latest issued prescriptions</CardDescription>
                  </div>
                  <Link href="/dashboard/prescriptions">
                    <Button variant="ghost" size="sm">
                      View all
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPrescriptions.map((prescription) => (
                    <div key={prescription.id} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium font-mono">{prescription.prescriptionId}</p>
                        <p className="text-xs text-muted-foreground">
                          {getPatientInfo(prescription.patientId)} • {getDoctorInfo(prescription.doctorId)}
                        </p>
                      </div>
                      <Badge variant="secondary">{prescription.medicines.length} med(s)</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
              <CardDescription>Hospital management system health</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                  <div>
                    <p className="text-sm font-medium">Database</p>
                    <p className="text-xs text-muted-foreground">Operational</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                  <div>
                    <p className="text-sm font-medium">API</p>
                    <p className="text-xs text-muted-foreground">Healthy</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                  <div>
                    <p className="text-sm font-medium">Storage</p>
                    <p className="text-xs text-muted-foreground">85% Available</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                  <div>
                    <p className="text-sm font-medium">Backup</p>
                    <p className="text-xs text-muted-foreground">Last: 2h ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
