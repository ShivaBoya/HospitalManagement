// Authentication utilities

import type { TokenPayload } from "./types"

/* --------------------------------------------------
   SAFE BASE64 HELPERS (WORKS IN NODE + BROWSER)
-------------------------------------------------- */
function encodeBase64(str: string): string {
  if (typeof window !== "undefined") {
    return btoa(unescape(encodeURIComponent(str)))
  }
  return Buffer.from(str, "utf8").toString("base64")
}

function decodeBase64(str: string): string {
  if (typeof window !== "undefined") {
    return decodeURIComponent(escape(atob(str)))
  }
  return Buffer.from(str, "base64").toString("utf8")
}

/* --------------------------------------------------
   ACCESS TOKEN (1 hour)
-------------------------------------------------- */
export function createAccessToken(
  payload: Omit<TokenPayload, "iat" | "exp">
): string {
  const now = Math.floor(Date.now() / 1000)

  const token: TokenPayload = {
    ...payload,
    iat: now,
    exp: now + 3600, // 1 hour
  }

  return encodeBase64(JSON.stringify(token))
}

/* --------------------------------------------------
   REFRESH TOKEN (7 days)
-------------------------------------------------- */
export function createRefreshToken(
  payload: Omit<TokenPayload, "iat" | "exp">
): string {
  const now = Math.floor(Date.now() / 1000)

  const token: TokenPayload = {
    ...payload,
    iat: now,
    exp: now + 604800, // 7 days
  }

  return encodeBase64(JSON.stringify(token))
}

/* --------------------------------------------------
   DECODE TOKEN
-------------------------------------------------- */
export function decodeToken(token: string): TokenPayload | null {
  try {
    const json = decodeBase64(token)
    const decoded = JSON.parse(json)

    // Expired token
    if (decoded.exp < Math.floor(Date.now() / 1000)) {
      return null
    }

    return decoded as TokenPayload
  } catch (e) {
    return null
  }
}

/* --------------------------------------------------
   PERMISSION HELPERS
-------------------------------------------------- */
export function hasPermission(
  userPermissions: string[],
  requiredPermission: string
): boolean {
  return userPermissions.includes(requiredPermission)
}

export function hasAnyPermission(
  userPermissions: string[],
  requiredPermissions: string[]
): boolean {
  return requiredPermissions.some((p) => userPermissions.includes(p))
}

export function hasAllPermissions(
  userPermissions: string[],
  requiredPermissions: string[]
): boolean {
  return requiredPermissions.every((p) => userPermissions.includes(p))
}

/* --------------------------------------------------
   PASSWORD VALIDATION
-------------------------------------------------- */
export function validatePassword(
  password: string
): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (password.length < 8) errors.push("Password must be at least 8 characters")
  if (!/[A-Z]/.test(password)) errors.push("At least one uppercase letter required")
  if (!/[a-z]/.test(password)) errors.push("At least one lowercase letter required")
  if (!/\d/.test(password)) errors.push("At least one digit required")
  if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password))
    errors.push("At least one special character required")

  return { valid: errors.length === 0, errors }
}

/* --------------------------------------------------
   PASSWORD HASHING (mock)
-------------------------------------------------- */
export async function hashPassword(password: string): Promise<string> {
  return encodeBase64(password) // mock hashing
}

export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return encodeBase64(password) === hash
}
