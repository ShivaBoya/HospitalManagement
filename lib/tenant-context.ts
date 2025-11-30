// Multi-tenancy context utilities

import type { User } from "./types"

// Extract tenant ID from various sources
export function getTenantIdFromRequest(headers: Headers): string | null {
  return headers.get("x-tenant-id")
}

export function getTenantIdFromToken(token: string): string | null {
  try {
    const payload = JSON.parse(atob(token))
    return payload.tenantId || null
  } catch {
    return null
  }
}

// Validate tenant isolation
export function validateTenantAccess(user: User, resourceTenantId: string): boolean {
  // Super admin can access all tenants
  if (user.roles.includes("SUPER_ADMIN" as any)) {
    return true
  }

  // Regular users can only access their own tenant
  return user.tenantId === resourceTenantId
}

// Generate tenant-specific IDs
export function generatePatientId(tenantId: string, sequence: number): string {
  return `${tenantId}-P-${sequence.toString().padStart(6, "0")}`
}

export function generatePrescriptionId(tenantId: string, sequence: number): string {
  return `${tenantId}-RX-${sequence.toString().padStart(6, "0")}`
}

// Namespace Redis keys by tenant
export function getTenantRedisKey(tenantId: string, key: string): string {
  return `tenant:${tenantId}:${key}`
}
