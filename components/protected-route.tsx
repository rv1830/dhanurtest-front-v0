"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"

interface ProtectedRouteProps {
  children: React.ReactNode
  requireUserType?: boolean
  requireProfileComplete?: boolean
}

export function ProtectedRoute({
  children,
  requireUserType = false,
  requireProfileComplete = false,
}: ProtectedRouteProps) {
  const { user, isLoading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push("/login")
      } else if (requireProfileComplete && !user?.profileComplete && !user?.name) {
        router.push("/profile-setup")
      } else if (requireUserType && user?.userType === null) {
        router.push("/select-usertype")
      }
    }
  }, [isLoading, isAuthenticated, user, requireUserType, requireProfileComplete, router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  if (requireProfileComplete && !user?.profileComplete && !user?.name) {
    return null
  }

  if (requireUserType && user?.userType === null) {
    return null
  }

  return <>{children}</>
}
