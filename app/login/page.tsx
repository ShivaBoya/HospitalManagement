"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { mockUsers } from "@/lib/mock-data"
import { createAccessToken, createRefreshToken, comparePassword } from "@/lib/auth"
import { Activity } from "@/components/icons"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [tenantId, setTenantId] = useState("tenant-001")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      // Find user by username and tenant
      const user = mockUsers.find((u) => u.username === username && u.tenantId === tenantId)

      if (!user) {
        setError("Invalid username or tenant")
        setIsLoading(false)
        return
      }

      // Verify password
      const isValid = await comparePassword(password, user.passwordHash)

      if (!isValid) {
        setError("Invalid password")
        setIsLoading(false)
        return
      }

      // Check user status
      if (user.status !== "ACTIVE") {
        setError("Account is not active")
        setIsLoading(false)
        return
      }

      // Create tokens
      const accessToken = createAccessToken({
        userId: user.id,
        tenantId: user.tenantId,
        roles: user.roles,
        permissions: user.permissions,
      })

      const refreshToken = createRefreshToken({
        userId: user.id,
        tenantId: user.tenantId,
        roles: user.roles,
        permissions: user.permissions,
      })

      // Store tokens
      localStorage.setItem("access_token", accessToken)
      localStorage.setItem("refresh_token", refreshToken)
      localStorage.setItem("user", JSON.stringify(user))

      // Redirect to dashboard
      router.push("/dashboard")
    } catch (err) {
      setError("An error occurred during login")
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary">
            <Activity className="h-6 w-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl font-bold">Hospital Management System</CardTitle>
          <CardDescription>Sign in to access your hospital dashboard</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Tenant Selector */}
            <div className="space-y-2">
              <Label htmlFor="tenantId">Hospital</Label>
              <select
                id="tenantId"
                value={tenantId}
                onChange={(e) => setTenantId(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="tenant-001">City General Hospital</option>
                <option value="tenant-002">Metro Medical Center</option>
              </select>
            </div>

            {/* Username */}
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="john.admin@citygeneralhospital"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-sm text-primary hover:underline">
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>

            {/* DEMO CREDENTIALS */}
            <div className="mt-4 rounded-md bg-muted p-3 text-xs text-muted-foreground">
              <p className="font-medium">Login Credentials</p>

              <p className="mt-1">Super Admin: <b>super.admin@platform.hms</b> / <b>Admin@123</b></p>
              <p>Hospital Admin: <b>admin@cityhospital.com</b> / <b>Admin@123</b></p>
              <p>Doctor: <b>john.doe@cityhospital.com</b> / <b>Doctor@123</b></p>
              <p>Nurse: <b>jane.smith@cityhospital.com</b> / <b>Nurse@123</b></p>
              <p>Pharmacist: <b>mike.johnson@cityhospital.com</b> / <b>Pharma@123</b></p>
            </div>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <a href="/register" className="text-primary hover:underline">
              Register your hospital
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
