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
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockPatients, mockUsers, mockPrescriptions } from "@/lib/mock-data"
import type { Prescription } from "@/lib/types"
import { PERMISSIONS } from "@/lib/permissions"
import { Plus, Search, Eye, Trash2, FileText, PillIcon } from "@/components/icons"

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions)
  const [searchQuery, setSearchQuery] = useState("")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null)

  const [newPrescription, setNewPrescription] = useState({
    patientId: "",
    diagnosis: "",
    notes: "",
    medicines: [] as any[],
  })

  const [currentMedicine, setCurrentMedicine] = useState({
    name: "",
    dosage: "",
    frequency: "",
    duration: "",
    instructions: "",
  })

  const currentUser = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "{}") : {}

  const filteredPrescriptions = prescriptions.filter((prescription) => {
    const patient = mockPatients.find((p) => p.id === prescription.patientId)
    const patientName = patient ? `${patient.firstName} ${patient.lastName}` : ""

    return (
      prescription.prescriptionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patientName.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  const handleAddMedicine = () => {
    if (currentMedicine.name && currentMedicine.dosage && currentMedicine.frequency && currentMedicine.duration) {
      setNewPrescription({
        ...newPrescription,
        medicines: [...newPrescription.medicines, { ...currentMedicine }],
      })
      setCurrentMedicine({
        name: "",
        dosage: "",
        frequency: "",
        duration: "",
        instructions: "",
      })
    }
  }

  const handleRemoveMedicine = (index: number) => {
    setNewPrescription({
      ...newPrescription,
      medicines: newPrescription.medicines.filter((_, i) => i !== index),
    })
  }

  const handleCreatePrescription = () => {
    const tenantId = currentUser.tenantId
    const nextSequence = prescriptions.length + 1
    const prescriptionId = `${tenantId}-RX-${nextSequence}`

    const prescription: Prescription = {
      id: `rx-${Date.now()}`,
      prescriptionId,
      tenantId,
      patientId: newPrescription.patientId,
      doctorId: currentUser.id,
      medicines: newPrescription.medicines,
      diagnosis: newPrescription.diagnosis,
      notes: newPrescription.notes,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setPrescriptions([...prescriptions, prescription])
    setIsCreateDialogOpen(false)
    setNewPrescription({
      patientId: "",
      diagnosis: "",
      notes: "",
      medicines: [],
    })
  }

  const getPatientInfo = (patientId: string) => {
    const patient = mockPatients.find((p) => p.id === patientId)
    return patient ? `${patient.firstName} ${patient.lastName}` : "Unknown"
  }

  const getDoctorInfo = (doctorId: string) => {
    const doctor = mockUsers.find((u) => u.id === doctorId)
    return doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : "Unknown"
  }

  return (
    <AuthGuard requiredPermissions={[PERMISSIONS.PRESCRIPTION_READ]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Prescription Management</h1>
              <p className="text-muted-foreground">Create and manage patient prescriptions</p>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Prescription
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Prescription</DialogTitle>
                  <DialogDescription>Add medicines and instructions for the patient</DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="patientId">Select Patient</Label>
                    <Select
                      value={newPrescription.patientId}
                      onValueChange={(value) => setNewPrescription({ ...newPrescription, patientId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a patient" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockPatients.map((patient) => (
                          <SelectItem key={patient.id} value={patient.id}>
                            {patient.patientId} - {patient.firstName} {patient.lastName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="diagnosis">Diagnosis</Label>
                    <Input
                      id="diagnosis"
                      placeholder="Enter diagnosis"
                      value={newPrescription.diagnosis}
                      onChange={(e) => setNewPrescription({ ...newPrescription, diagnosis: e.target.value })}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>Medicines</Label>
                      <Badge variant="secondary">{newPrescription.medicines.length} medicine(s) added</Badge>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Add Medicine</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="medicineName">Medicine Name</Label>
                            <Input
                              id="medicineName"
                              placeholder="e.g., Aspirin"
                              value={currentMedicine.name}
                              onChange={(e) => setCurrentMedicine({ ...currentMedicine, name: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="dosage">Dosage</Label>
                            <Input
                              id="dosage"
                              placeholder="e.g., 75mg"
                              value={currentMedicine.dosage}
                              onChange={(e) => setCurrentMedicine({ ...currentMedicine, dosage: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="frequency">Frequency</Label>
                            <Input
                              id="frequency"
                              placeholder="e.g., Once daily"
                              value={currentMedicine.frequency}
                              onChange={(e) => setCurrentMedicine({ ...currentMedicine, frequency: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="duration">Duration</Label>
                            <Input
                              id="duration"
                              placeholder="e.g., 30 days"
                              value={currentMedicine.duration}
                              onChange={(e) => setCurrentMedicine({ ...currentMedicine, duration: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="instructions">Instructions</Label>
                          <Input
                            id="instructions"
                            placeholder="e.g., Take after breakfast"
                            value={currentMedicine.instructions}
                            onChange={(e) => setCurrentMedicine({ ...currentMedicine, instructions: e.target.value })}
                          />
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleAddMedicine}
                          className="w-full bg-transparent"
                        >
                          <Plus className="mr-2 h-4 w-4" />
                          Add to Prescription
                        </Button>
                      </CardContent>
                    </Card>

                    {newPrescription.medicines.length > 0 && (
                      <div className="rounded-lg border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Medicine</TableHead>
                              <TableHead>Dosage</TableHead>
                              <TableHead>Frequency</TableHead>
                              <TableHead>Duration</TableHead>
                              <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {newPrescription.medicines.map((medicine, index) => (
                              <TableRow key={index}>
                                <TableCell className="font-medium">{medicine.name}</TableCell>
                                <TableCell>{medicine.dosage}</TableCell>
                                <TableCell>{medicine.frequency}</TableCell>
                                <TableCell>{medicine.duration}</TableCell>
                                <TableCell>
                                  <Button variant="ghost" size="icon" onClick={() => handleRemoveMedicine(index)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any special instructions or follow-up notes..."
                      value={newPrescription.notes}
                      onChange={(e) => setNewPrescription({ ...newPrescription, notes: e.target.value })}
                      rows={3}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreatePrescription}
                    disabled={!newPrescription.patientId || newPrescription.medicines.length === 0}
                  >
                    Create Prescription
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats Card */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Prescriptions</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{prescriptions.length}</div>
                <p className="text-xs text-muted-foreground">All time prescriptions</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">This Month</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {
                    prescriptions.filter((p) => {
                      const date = new Date(p.createdAt)
                      const now = new Date()
                      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
                    }).length
                  }
                </div>
                <p className="text-xs text-muted-foreground">Prescriptions this month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Medicines</CardTitle>
                <PillIcon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {prescriptions.length > 0
                    ? (prescriptions.reduce((sum, p) => sum + p.medicines.length, 0) / prescriptions.length).toFixed(1)
                    : "0"}
                </div>
                <p className="text-xs text-muted-foreground">Per prescription</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Prescription History</CardTitle>
              <CardDescription>View all patient prescriptions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by prescription ID or patient name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Prescription ID</TableHead>
                        <TableHead>Patient</TableHead>
                        <TableHead>Doctor</TableHead>
                        <TableHead>Medicines</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPrescriptions.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                            No prescriptions found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredPrescriptions.map((prescription) => (
                          <TableRow key={prescription.id}>
                            <TableCell className="font-mono text-sm">{prescription.prescriptionId}</TableCell>
                            <TableCell className="font-medium">{getPatientInfo(prescription.patientId)}</TableCell>
                            <TableCell className="text-muted-foreground">
                              {getDoctorInfo(prescription.doctorId)}
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary">{prescription.medicines.length} medicine(s)</Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {new Date(prescription.createdAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="icon" onClick={() => setSelectedPrescription(prescription)}>
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Prescription Details Dialog */}
        {selectedPrescription && (
          <Dialog open={!!selectedPrescription} onOpenChange={() => setSelectedPrescription(null)}>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Prescription Details</DialogTitle>
                <DialogDescription>{selectedPrescription.prescriptionId}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">Patient</Label>
                    <p className="text-sm font-medium">{getPatientInfo(selectedPrescription.patientId)}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Doctor</Label>
                    <p className="text-sm font-medium">{getDoctorInfo(selectedPrescription.doctorId)}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Diagnosis</Label>
                    <p className="text-sm font-medium">{selectedPrescription.diagnosis || "-"}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Date</Label>
                    <p className="text-sm font-medium">
                      {new Date(selectedPrescription.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Medicines</Label>
                  <div className="space-y-3">
                    {selectedPrescription.medicines.map((medicine, index) => (
                      <Card key={index}>
                        <CardContent className="pt-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-xs text-muted-foreground">Medicine</Label>
                              <p className="text-sm font-medium">{medicine.name}</p>
                            </div>
                            <div>
                              <Label className="text-xs text-muted-foreground">Dosage</Label>
                              <p className="text-sm font-medium">{medicine.dosage}</p>
                            </div>
                            <div>
                              <Label className="text-xs text-muted-foreground">Frequency</Label>
                              <p className="text-sm font-medium">{medicine.frequency}</p>
                            </div>
                            <div>
                              <Label className="text-xs text-muted-foreground">Duration</Label>
                              <p className="text-sm font-medium">{medicine.duration}</p>
                            </div>
                            {medicine.instructions && (
                              <div className="col-span-2">
                                <Label className="text-xs text-muted-foreground">Instructions</Label>
                                <p className="text-sm font-medium">{medicine.instructions}</p>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {selectedPrescription.notes && (
                  <div>
                    <Label className="text-xs text-muted-foreground">Additional Notes</Label>
                    <p className="text-sm font-medium mt-1">{selectedPrescription.notes}</p>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </DashboardLayout>
    </AuthGuard>
  )
}
