"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PERMISSIONS } from "@/lib/permissions"
import { TrendingUp } from "@/components/icons"

export default function ReportsPage() {
  return (
    <AuthGuard requiredPermissions={[PERMISSIONS.REPORTS_VIEW]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>
            <p className="text-muted-foreground">View hospital performance metrics and analytics</p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Reports Module</CardTitle>
                  <CardDescription>Coming soon - Comprehensive hospital analytics and reporting</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                This module will include patient statistics, revenue reports, staff performance, and custom report
                generation.
              </p>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
