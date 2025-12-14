"use client"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"

export function DashboardHeader() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-sm font-bold text-primary-foreground">
            D
          </div>
          <h1 className="text-xl font-bold">Dhanur</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium">{user?.email || user?.phoneNumber}</p>
            <p className="text-xs text-muted-foreground capitalize">{user?.userType?.toLowerCase()} Account</p>
          </div>

          <Button variant="outline" size="sm" onClick={logout} className="bg-transparent">
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
