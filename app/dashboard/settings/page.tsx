"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PERMISSIONS } from "@/lib/permissions"
import { Settings } from "@/components/icons"

export default function SettingsPage() {
  return (
    <AuthGuard requiredPermissions={[PERMISSIONS.HOSPITAL_SETTINGS]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Hospital Settings</h1>
            <p className="text-muted-foreground">Configure hospital information and preferences</p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Settings className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Settings Module</CardTitle>
                  <CardDescription>Coming soon - Hospital configuration and preferences</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                This module will include hospital profile, system preferences, integrations, and security settings.
              </p>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
