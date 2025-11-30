"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { decodeToken } from "@/lib/auth"

interface AuthGuardProps {
  children: React.ReactNode
  requiredPermissions?: string[]
}

export function AuthGuard({ children, requiredPermissions = [] }: AuthGuardProps) {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("access_token")

    if (!token) {
      router.push("/login")
      return
    }

    const payload = decodeToken(token)

    if (!payload) {
      localStorage.removeItem("access_token")
      localStorage.removeItem("refresh_token")
      router.push("/login")
      return
    }

    // Check permissions
    if (requiredPermissions.length > 0) {
      const hasPermission = requiredPermissions.every((permission) => payload.permissions.includes(permission))

      if (!hasPermission) {
        router.push("/unauthorized")
        return
      }
    }

    setIsAuthorized(true)
    setIsLoading(false)
  }, [router, requiredPermissions])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthorized) {
    return null
  }

  return <>{children}</>
}
