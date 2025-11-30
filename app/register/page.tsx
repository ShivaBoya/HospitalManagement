"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { Activity, Check } from "@/components/icons"

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const [hospitalData, setHospitalData] = useState({
    name: "",
    address: "",
    contact: "",
    licenseNumber: "",
    adminEmail: "",
    adminPhone: "",
    adminFirstName: "",
    adminLastName: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Validate all fields
    if (
      !hospitalData.name ||
      !hospitalData.address ||
      !hospitalData.contact ||
      !hospitalData.licenseNumber ||
      !hospitalData.adminEmail ||
      !hospitalData.adminPhone ||
      !hospitalData.adminFirstName ||
      !hospitalData.adminLastName
    ) {
      setError("Please fill in all required fields")
      setIsLoading(false)
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(hospitalData.adminEmail)) {
      setError("Please enter a valid email address")
      setIsLoading(false)
      return
    }

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setSuccess(true)
    }, 2000)
  }

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success text-success-foreground">
              <Check className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl">Registration Successful!</CardTitle>
            <CardDescription>Your hospital has been successfully registered</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-muted p-4 text-left">
              <p className="text-sm font-medium mb-2">What happens next?</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 mt-0.5 text-success" />
                  <span>Verification email sent to {hospitalData.adminEmail}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 mt-0.5 text-success" />
                  <span>Admin account will be activated within 24 hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 mt-0.5 text-success" />
                  <span>You'll receive login credentials via email</span>
                </li>
              </ul>
            </div>
            <Button onClick={() => router.push("/login")} className="w-full">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary">
            <Activity className="h-6 w-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl font-bold">Hospital Registration</CardTitle>
          <CardDescription>Register your hospital for the multi-tenant SaaS platform</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                  step === 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                1
              </div>
              <div className={`h-1 w-12 rounded ${step === 2 ? "bg-primary" : "bg-muted"}`} />
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                  step === 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                2
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Hospital Name *</Label>
                  <Input
                    id="name"
                    placeholder="City General Hospital"
                    value={hospitalData.name}
                    onChange={(e) => setHospitalData({ ...hospitalData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Hospital Address *</Label>
                  <Textarea
                    id="address"
                    placeholder="123 Medical Center Dr, New York, NY 10001"
                    value={hospitalData.address}
                    onChange={(e) => setHospitalData({ ...hospitalData, address: e.target.value })}
                    rows={3}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact">Contact Number *</Label>
                    <Input
                      id="contact"
                      placeholder="+1-555-0100"
                      value={hospitalData.contact}
                      onChange={(e) => setHospitalData({ ...hospitalData, contact: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="licenseNumber">License Number *</Label>
                    <Input
                      id="licenseNumber"
                      placeholder="HOS-NY-2024-001"
                      value={hospitalData.licenseNumber}
                      onChange={(e) => setHospitalData({ ...hospitalData, licenseNumber: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <Button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full"
                  disabled={
                    !hospitalData.name || !hospitalData.address || !hospitalData.contact || !hospitalData.licenseNumber
                  }
                >
                  Next: Admin Details
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="adminFirstName">Admin First Name *</Label>
                    <Input
                      id="adminFirstName"
                      placeholder="John"
                      value={hospitalData.adminFirstName}
                      onChange={(e) => setHospitalData({ ...hospitalData, adminFirstName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adminLastName">Admin Last Name *</Label>
                    <Input
                      id="adminLastName"
                      placeholder="Doe"
                      value={hospitalData.adminLastName}
                      onChange={(e) => setHospitalData({ ...hospitalData, adminLastName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adminEmail">Admin Email *</Label>
                  <Input
                    id="adminEmail"
                    type="email"
                    placeholder="admin@hospital.com"
                    value={hospitalData.adminEmail}
                    onChange={(e) => setHospitalData({ ...hospitalData, adminEmail: e.target.value })}
                    required
                  />
                  <p className="text-xs text-muted-foreground">Verification email will be sent to this address</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adminPhone">Admin Phone *</Label>
                  <Input
                    id="adminPhone"
                    placeholder="+1-555-0100"
                    value={hospitalData.adminPhone}
                    onChange={(e) => setHospitalData({ ...hospitalData, adminPhone: e.target.value })}
                    required
                  />
                </div>

                <div className="rounded-lg bg-muted p-4">
                  <p className="text-sm font-medium mb-2">Next Steps:</p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Email verification will be sent</li>
                    <li>• Hospital admin account will be created</li>
                    <li>• Temporary password will be provided</li>
                    <li>• Access granted within 24 hours</li>
                  </ul>
                </div>

                <div className="flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                    Back
                  </Button>
                  <Button type="submit" className="flex-1" disabled={isLoading}>
                    {isLoading ? "Registering..." : "Complete Registration"}
                  </Button>
                </div>
              </div>
            )}
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <a href="/login" className="text-primary hover:underline">
              Sign in
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
