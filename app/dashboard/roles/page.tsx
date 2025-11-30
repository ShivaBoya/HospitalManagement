"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import type { Role } from "@/lib/types"
import { PERMISSIONS } from "@/lib/permissions"
import { Shield, Plus, Edit, Trash2 } from "@/components/icons"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([
    {
      id: "role-001",
      tenantId: "tenant-001",
      name: "DOCTOR",
      displayName: "Doctor",
      permissions: Object.values(PERMISSIONS).filter(
        (p) => p.includes("PATIENT") || p.includes("PRESCRIPTION") || p.includes("DASHBOARD"),
      ),
      isSystem: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "role-002",
      tenantId: "tenant-001",
      name: "NURSE",
      displayName: "Nurse",
      permissions: Object.values(PERMISSIONS).filter((p) => p.includes("PATIENT:READ") || p.includes("DASHBOARD")),
      isSystem: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ])

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newRole, setNewRole] = useState({
    name: "",
    displayName: "",
    permissions: [] as string[],
  })

  const permissionCategories = {
    Dashboard: Object.values(PERMISSIONS).filter((p) => p.includes("DASHBOARD")),
    Patients: Object.values(PERMISSIONS).filter((p) => p.includes("PATIENT")),
    Prescriptions: Object.values(PERMISSIONS).filter((p) => p.includes("PRESCRIPTION")),
    Users: Object.values(PERMISSIONS).filter((p) => p.includes("USER")),
    Roles: Object.values(PERMISSIONS).filter((p) => p.includes("ROLE")),
    Hospital: Object.values(PERMISSIONS).filter((p) => p.includes("HOSPITAL")),
    Pharmacy: Object.values(PERMISSIONS).filter((p) => p.includes("PHARMACY")),
    Appointments: Object.values(PERMISSIONS).filter((p) => p.includes("APPOINTMENT")),
    Reports: Object.values(PERMISSIONS).filter((p) => p.includes("REPORTS")),
  }

  const handleCreateRole = () => {
    const role: Role = {
      id: `role-${Date.now()}`,
      tenantId: "tenant-001",
      name: newRole.name.toUpperCase().replace(/\s+/g, "_"),
      displayName: newRole.displayName,
      permissions: newRole.permissions,
      isSystem: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setRoles([...roles, role])
    setIsCreateDialogOpen(false)
    setNewRole({ name: "", displayName: "", permissions: [] })
  }

  const togglePermission = (permission: string) => {
    setNewRole((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter((p) => p !== permission)
        : [...prev.permissions, permission],
    }))
  }

  return (
    <AuthGuard requiredPermissions={[PERMISSIONS.ROLE_READ]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Role Management</h1>
              <p className="text-muted-foreground">Define and manage custom roles with specific permissions</p>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Role
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh]">
                <DialogHeader>
                  <DialogTitle>Create Custom Role</DialogTitle>
                  <DialogDescription>
                    Define a new role with specific permissions for your hospital staff
                  </DialogDescription>
                </DialogHeader>
                <ScrollArea className="max-h-[60vh] pr-4">
                  <div className="space-y-6 py-4">
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="roleName">Role Name</Label>
                        <Input
                          id="roleName"
                          placeholder="e.g., Lab Technician"
                          value={newRole.displayName}
                          onChange={(e) =>
                            setNewRole({
                              ...newRole,
                              displayName: e.target.value,
                              name: e.target.value.toUpperCase().replace(/\s+/g, "_"),
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Label>Permissions</Label>
                      {Object.entries(permissionCategories).map(([category, permissions]) => (
                        <div key={category} className="space-y-3">
                          <h4 className="font-medium text-sm">{category}</h4>
                          <div className="grid gap-3 pl-4">
                            {permissions.map((permission) => (
                              <div key={permission} className="flex items-center space-x-2">
                                <Checkbox
                                  id={permission}
                                  checked={newRole.permissions.includes(permission)}
                                  onCheckedChange={() => togglePermission(permission)}
                                />
                                <Label htmlFor={permission} className="text-sm font-normal cursor-pointer">
                                  {permission}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollArea>
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateRole}
                    disabled={!newRole.displayName || newRole.permissions.length === 0}
                  >
                    Create Role
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => (
              <Card key={role.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Shield className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{role.displayName}</CardTitle>
                        <CardDescription className="text-xs">
                          {role.isSystem ? "System Role" : "Custom Role"}
                        </CardDescription>
                      </div>
                    </div>
                    {!role.isSystem && (
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-medium mb-2">Permissions ({role.permissions.length})</div>
                      <ScrollArea className="h-[120px]">
                        <div className="flex flex-wrap gap-1">
                          {role.permissions.slice(0, 10).map((permission) => (
                            <Badge key={permission} variant="secondary" className="text-xs">
                              {permission.split(":")[1]}
                            </Badge>
                          ))}
                          {role.permissions.length > 10 && (
                            <Badge variant="secondary" className="text-xs">
                              +{role.permissions.length - 10} more
                            </Badge>
                          )}
                        </div>
                      </ScrollArea>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
