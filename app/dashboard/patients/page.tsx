"use client";

import { useState } from "react";
import { AuthGuard } from "@/components/auth-guard";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Gender, BloodGroup, PatientType } from "@/lib/types";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockPatients } from "@/lib/mock-data";
import type { Patient } from "@/lib/types";
import { PERMISSIONS } from "@/lib/permissions";
import {
  UserPlus,
  Search,
  Eye,
  MoreVertical,
  Download,
  HeartPulse,
  Bed,
} from "@/components/icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [searchQuery, setSearchQuery] = useState("");
  const [patientTypeFilter, setPatientTypeFilter] = useState<string>("ALL");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const [newPatient, setNewPatient] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "MALE",
    bloodGroup: "A+",
    address: "",
    contact: "",
    email: "",
    emergencyContact: "",
    emergencyContactName: "",
    patientType: "OPD",
    department: "",
  });

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.contact.includes(searchQuery);

    const matchesType =
      patientTypeFilter === "ALL" || patient.patientType === patientTypeFilter;

    return matchesSearch && matchesType;
  });

  const opdPatients = filteredPatients.filter((p) => p.patientType === "OPD");
  const ipdPatients = filteredPatients.filter((p) => p.patientType === "IPD");

  const handleCreatePatient = () => {
    const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
    const tenantId = currentUser.tenantId;

    const nextSequence = patients.length + 1;
    const patientId = `patient-${tenantId}-${nextSequence}`;

    const patient: Patient = {
      id: `patient-${Date.now()}`,
      patientId,
      tenantId,
      firstName: newPatient.firstName,
      lastName: newPatient.lastName,
      dateOfBirth: new Date(newPatient.dateOfBirth),
      gender: newPatient.gender as Gender,
      bloodGroup: newPatient.bloodGroup as BloodGroup,
      address: newPatient.address,
      contact: newPatient.contact,
      email: newPatient.email,
      emergencyContact: newPatient.emergencyContact,
      emergencyContactName: newPatient.emergencyContactName,
      patientType: newPatient.patientType as PatientType,
      department: newPatient.department,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setPatients([...patients, patient]);
    setIsCreateDialogOpen(false);
    setNewPatient({
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "MALE",
      bloodGroup: "A+",
      address: "",
      contact: "",
      email: "",
      emergencyContact: "",
      emergencyContactName: "",
      patientType: "OPD",
      department: "",
    });
  };

  const calculateAge = (dateOfBirth: Date) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  const PatientTable = ({ patients }: { patients: Patient[] }) => (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Patient ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Age/Gender</TableHead>
            <TableHead>Blood Group</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {patients.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={8}
                className="text-center text-muted-foreground py-8"
              >
                No patients found
              </TableCell>
            </TableRow>
          ) : (
            patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell className="font-mono text-sm">
                  {patient.patientId}
                </TableCell>
                <TableCell className="font-medium">
                  {patient.firstName} {patient.lastName}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {calculateAge(patient.dateOfBirth)}Y / {patient.gender}
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{patient.bloodGroup}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {patient.contact}
                </TableCell>
                <TableCell>{patient.department || "-"}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      patient.patientType === "IPD"
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-success text-success-foreground"
                    }
                    variant="secondary"
                  >
                    {patient.patientType}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => setSelectedPatient(patient)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Download Records
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <AuthGuard requiredPermissions={[PERMISSIONS.PATIENT_READ]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Patient Management
              </h1>
              <p className="text-muted-foreground">
                Register and manage patient records
              </p>
            </div>
            <Dialog
              open={isCreateDialogOpen}
              onOpenChange={setIsCreateDialogOpen}
            >
              <DialogTrigger asChild>
                <Button>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Register Patient
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Register New Patient</DialogTitle>
                  <DialogDescription>
                    Enter patient details to create a new medical record
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={newPatient.firstName}
                        onChange={(e) =>
                          setNewPatient({
                            ...newPatient,
                            firstName: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={newPatient.lastName}
                        onChange={(e) =>
                          setNewPatient({
                            ...newPatient,
                            lastName: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={newPatient.dateOfBirth}
                        onChange={(e) =>
                          setNewPatient({
                            ...newPatient,
                            dateOfBirth: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <Select
                        value={newPatient.gender}
                        onValueChange={(value) =>
                          setNewPatient({ ...newPatient, gender: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MALE">Male</SelectItem>
                          <SelectItem value="FEMALE">Female</SelectItem>
                          <SelectItem value="OTHER">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bloodGroup">Blood Group</Label>
                      <Select
                        value={newPatient.bloodGroup}
                        onValueChange={(value) =>
                          setNewPatient({ ...newPatient, bloodGroup: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            "A+",
                            "A-",
                            "B+",
                            "B-",
                            "AB+",
                            "AB-",
                            "O+",
                            "O-",
                          ].map((bg) => (
                            <SelectItem key={bg} value={bg}>
                              {bg}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={newPatient.address}
                      onChange={(e) =>
                        setNewPatient({
                          ...newPatient,
                          address: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contact">Contact Number</Label>
                      <Input
                        id="contact"
                        value={newPatient.contact}
                        onChange={(e) =>
                          setNewPatient({
                            ...newPatient,
                            contact: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email (Optional)</Label>
                      <Input
                        id="email"
                        type="email"
                        value={newPatient.email}
                        onChange={(e) =>
                          setNewPatient({
                            ...newPatient,
                            email: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactName">
                        Emergency Contact Name
                      </Label>
                      <Input
                        id="emergencyContactName"
                        value={newPatient.emergencyContactName}
                        onChange={(e) =>
                          setNewPatient({
                            ...newPatient,
                            emergencyContactName: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">
                        Emergency Contact Number
                      </Label>
                      <Input
                        id="emergencyContact"
                        value={newPatient.emergencyContact}
                        onChange={(e) =>
                          setNewPatient({
                            ...newPatient,
                            emergencyContact: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="patientType">Patient Type</Label>
                      <Select
                        value={newPatient.patientType}
                        onValueChange={(value) =>
                          setNewPatient({ ...newPatient, patientType: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="OPD">OPD (Outpatient)</SelectItem>
                          <SelectItem value="IPD">IPD (Inpatient)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Input
                        id="department"
                        value={newPatient.department}
                        onChange={(e) =>
                          setNewPatient({
                            ...newPatient,
                            department: e.target.value,
                          })
                        }
                        placeholder="e.g., Cardiology"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setIsCreateDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleCreatePatient}>
                    Register Patient
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Patients
                </CardTitle>
                <HeartPulse className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{patients.length}</div>
                <p className="text-xs text-muted-foreground">
                  Active patient records
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  OPD Patients
                </CardTitle>
                <HeartPulse className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{opdPatients.length}</div>
                <p className="text-xs text-muted-foreground">
                  Outpatient department
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  IPD Patients
                </CardTitle>
                <Bed className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{ipdPatients.length}</div>
                <p className="text-xs text-muted-foreground">
                  Inpatient department
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Patient Records</CardTitle>
              <CardDescription>
                View and manage all patient information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, ID, or contact..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select
                    value={patientTypeFilter}
                    onValueChange={setPatientTypeFilter}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Types</SelectItem>
                      <SelectItem value="OPD">OPD</SelectItem>
                      <SelectItem value="IPD">IPD</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>

                <Tabs defaultValue="all" className="space-y-4">
                  <TabsList>
                    <TabsTrigger value="all">
                      All Patients ({filteredPatients.length})
                    </TabsTrigger>
                    <TabsTrigger value="opd">
                      OPD ({opdPatients.length})
                    </TabsTrigger>
                    <TabsTrigger value="ipd">
                      IPD ({ipdPatients.length})
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="all">
                    <PatientTable patients={filteredPatients} />
                  </TabsContent>
                  <TabsContent value="opd">
                    <PatientTable patients={opdPatients} />
                  </TabsContent>
                  <TabsContent value="ipd">
                    <PatientTable patients={ipdPatients} />
                  </TabsContent>
                </Tabs>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patient Details Dialog */}
        {selectedPatient && (
          <Dialog
            open={!!selectedPatient}
            onOpenChange={() => setSelectedPatient(null)}
          >
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Patient Details</DialogTitle>
                <DialogDescription>
                  Complete information for {selectedPatient.firstName}{" "}
                  {selectedPatient.lastName}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Patient ID
                    </Label>
                    <p className="font-mono text-sm font-medium">
                      {selectedPatient.patientId}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Patient Type
                    </Label>
                    <p className="text-sm font-medium">
                      {selectedPatient.patientType}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Age / Gender
                    </Label>
                    <p className="text-sm font-medium">
                      {calculateAge(selectedPatient.dateOfBirth)} Years /{" "}
                      {selectedPatient.gender}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Blood Group
                    </Label>
                    <p className="text-sm font-medium">
                      {selectedPatient.bloodGroup}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Contact
                    </Label>
                    <p className="text-sm font-medium">
                      {selectedPatient.contact}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Email
                    </Label>
                    <p className="text-sm font-medium">
                      {selectedPatient.email || "-"}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <Label className="text-xs text-muted-foreground">
                      Address
                    </Label>
                    <p className="text-sm font-medium">
                      {selectedPatient.address}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Emergency Contact
                    </Label>
                    <p className="text-sm font-medium">
                      {selectedPatient.emergencyContactName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {selectedPatient.emergencyContact}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Department
                    </Label>
                    <p className="text-sm font-medium">
                      {selectedPatient.department || "-"}
                    </p>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </DashboardLayout>
    </AuthGuard>
  );
}
