"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PERMISSIONS } from "@/lib/permissions"
import { Calendar } from "@/components/icons"

export default function AppointmentsPage() {
  return (
    <AuthGuard requiredPermissions={[PERMISSIONS.APPOINTMENT_READ]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Appointments</h1>
            <p className="text-muted-foreground">Manage patient appointments and scheduling</p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Appointment Module</CardTitle>
                  <CardDescription>Coming soon - Schedule and manage patient appointments</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                This module will include calendar views, appointment booking, reminders, and scheduling management.
              </p>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
