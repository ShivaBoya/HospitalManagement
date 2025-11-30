🏥 Hospital Management System (HMS) — Multi-Tenant SaaS Platform
Modern, Scalable, Cloud-Enabled Healthcare Management

A full-stack multi-tenant Hospital Management System (HMS) designed for real-world SaaS deployment.
Built using Next.js + TypeScript + Tailwind CSS, with RBAC/ABAC, OAuth2-style authentication, tenant isolation, and end-to-end patient, user, and prescription management.

📌 Table of Contents

Overview

Features

Tech Stack

System Architecture

Multi-Tenancy

Authentication & Authorization

User Roles & Demo Credentials

Modules

Installation

Environment Variables

Running the Project

Security & Compliance

⭐ Overview

The Hospital Management System (HMS) is a cloud-native multi-tenant SaaS platform designed to help hospitals of all sizes digitize operations quickly and securely.

It enables:

✔️ Hospital self-registration
✔️ Tenant-level data isolation
✔️ User management & RBAC/ABAC
✔️ Patient management (OPD/IPD)
✔️ Prescription workflows
✔️ Dynamic menu rendering based on permissions

🚀 Features
✅ 1. Multi-Tenancy

Schema per hospital (tenant)

Tenant-aware routing & middleware

Tenant ID embedded in JWT

Redis & DB namespace: tenant:{TENANT_ID}:*

✅ 2. Hospital Self-Registration

License number validation

Auto-create tenant ID (UUID)

Hospital admin auto-created

Verification email workflow

Status: PENDING → VERIFIED → ACTIVE

✅ 3. Secure Authentication

OAuth2-like login

Access Token (1 hour)

Refresh Token (7 days)

JWT payload includes:

userId, tenantId, roles, permissions

✅ 4. Role-Based Access Control (RBAC)

System roles:

Role	Scope
SUPER_ADMIN	Platform-wide
HOSPITAL_ADMIN	Hospital-level admin
DOCTOR	Manages patient care
NURSE	Vitals & patient support
PHARMACIST	Handles prescriptions
RECEPTIONIST	Patient registration
✅ 5. Attribute-Based Access Control (ABAC)

Attribute evaluation:

User attributes: department, specialization, shift

Resource attributes: patient_department, confidentiality_level

Example:
Doctor can view patients only from their department.

✅ 6. Patient Management

OPD/IPD categorization

Patient ID format:

{tenantId}-P-{000001}


Photo upload

Search by Name, ID, Phone, Email

Pagination (20/page)

Export CSV/PDF

✅ 7. Prescription Management

Doctor creates prescriptions

Medicines: name, dosage, duration

Templates for common prescriptions

ID format:

{tenantId}-RX-{000001}

✅ 8. Dynamic Menu Rendering

UI menu generated from permission tree:

{
  "Patients": {
    "permission": "PATIENT:READ",
    "children": {
      "Register": { "permission": "PATIENT:CREATE" },
      "OPD": { "permission": "PATIENT:READ" }
    }
  }
}

🛠 Tech Stack
Frontend

Next.js 14

React 18

TypeScript

Tailwind CSS

Radix UI + ShadCN Components

Zustand (optional)

Axios

Backend (Recommended Options)
Option 1: Node.js

Node.js 20+

Express.js

MongoDB Atlas (schema-per-tenant)

Redis 7

JWT + Passport.js

Nodemailer

Docker

Option 2: Java

Spring Boot 3.2

Spring Security

MySQL/PostgreSQL

Redis

Docker

DevOps

Nginx

Docker / Docker Compose

GitHub Actions / Jenkins

🧱 System Architecture
┌──────────────────────┐
│  Next.js Frontend     │
│  - TypeScript         │
│  - RBAC/ABAC Controls │
└───────────┬──────────┘
            │ JWT
┌───────────▼────────────┐
│ Backend API (Node/Java)│
│ - Multi-tenancy         │
│ - Auth / RBAC / ABAC    │
│ - Patient Module        │
│ - Prescription Module   │
└───────────┬────────────┘
            │
┌───────────▼──────────────┐
│ Database                  │
│ - Tenant Schemas          │
│ - Patients, Users, Rx     │
└───────────────────────────┘

👥 User Roles & Demo Credentials

Use these for UI login.

🔥 SUPER ADMIN
Email: super.admin@platform.hms
Password: Admin@123

🏥 Hospital Admin
Email: admin@cityhospital.com
Password: Admin@123

🩺 Doctor
Email: john.doe@cityhospital.com
Password: Doctor@123

👩‍⚕️ Nurse
Email: jane.smith@cityhospital.com
Password: Nurse@123

💊 Pharmacist
Email: mike.johnson@cityhospital.com
Password: Pharma@123

📦 Modules Included
✔ Authentication Module

Login / Logout

Refresh Tokens

Password policies

Forgot Password (OTP)

✔ Multi-Tenancy Module

Tenant middleware

Schema switching

Tenant-aware queries

✔ User Management Module

User creation

Role assignment

Password reset workflows

✔ Patient Module

Patient creation

OPD/IPD support

Search, filters, pagination

Export

✔ Prescription Module

Medicine list

Templates

PDF export

🏗 Installation
1. Clone the Repository
git clone https://github.com/ShivaBoya/HospitalManagement
cd hms-saas
Deployed Link https://hospital-management-two-mocha.vercel.app/login

2. Install Dependencies
npm install

🔧 Environment Variables

Create .env.local:

NEXT_PUBLIC_API_URL=http://localhost:5000
JWT_SECRET=your-secret-key
EMAIL_HOST=smtp.yourservice.com
EMAIL_USER=no-reply@hms.com
EMAIL_PASS=*****
MONGO_URI=your-mongo-uri
REDIS_URL=redis://localhost:6379

▶ Running the Project
Start Frontend
npm run dev

Start Backend (Node)
node server.js

Start Backend (Java)
mvn spring-boot:run

🔐 Security & Compliance

✔ OWASP Top 10 compliant
✔ Encrypted passwords
✔ Strong password policy
✔ Token invalidation on password reset
✔ Tenant-isolated data access
✔ Audit logging recommended

📘 Guidelines for Developers

Do not paste AI-generated code blindly.

Understand every feature before submitting.

You must be able to explain any module in an interview.

Debug and extend features independently.

Use AI tools responsibly.

🎉 Conclusion

This HMS SaaS platform provides:

✔ Scalable multi-tenancy
✔ Secure RBAC/ABAC
✔ Full patient lifecycle management
✔ Real-world hospital workflows
✔ Modern UI powered by Next.js + Tailwind