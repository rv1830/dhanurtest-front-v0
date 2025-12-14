"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { fetchAccountDetails, syncSocialAccount, disconnectSocialAccount } from "@/lib/auth-client"
import type { SocialAccountData } from "@/lib/auth-client"

interface SocialPlatformCardProps {
  platform: string
  icon: React.ReactNode
  color: string
  onConnect: () => void
}

export function SocialPlatformCard({ platform, icon, color, onConnect }: SocialPlatformCardProps) {
  const [data, setData] = useState<SocialAccountData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isSyncing, setIsSyncing] = useState(false)
  const [isDisconnecting, setIsDisconnecting] = useState(false)

  const loadData = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await fetchAccountDetails(platform)
      setData(result)
    } catch (err: any) {
      if (err.message.includes("404")) {
        setData(null)
      } else {
        setError(err.message)
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleSync = async () => {
    setIsSyncing(true)
    try {
      await syncSocialAccount(platform)
      await loadData()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsSyncing(false)
    }
  }

  const handleDisconnect = async () => {
    if (!confirm(`Are you sure you want to disconnect your ${platform} account?`)) {
      return
    }

    setIsDisconnecting(true)
    try {
      await disconnectSocialAccount(platform)
      setData(null)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsDisconnecting(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [platform])

  const isConnected = !!data

  return (
    <div
      className="group relative overflow-hidden rounded-lg border bg-card p-6 transition-all hover:shadow-lg"
      style={{ borderColor: isConnected ? color : undefined }}
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-lg"
            style={{ backgroundColor: `${color}15` }}
          >
            {icon}
          </div>
          <div>
            <h3 className="font-semibold capitalize">{platform}</h3>
            {isConnected && data && <p className="text-sm text-muted-foreground">{data.profileName || "Connected"}</p>}
          </div>
        </div>

        {isConnected && (
          <div className="flex h-6 w-6 items-center justify-center rounded-full" style={{ backgroundColor: color }}>
            <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      {isLoading && <div className="py-4 text-center text-sm text-muted-foreground">Loading...</div>}

      {!isLoading && isConnected && data && (
        <div className="mb-4 space-y-2 rounded-md bg-muted/50 p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Followers</span>
            <span className="font-medium">{data.followersCount?.toLocaleString() || "N/A"}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Last synced</span>
            <span className="font-medium">{new Date(data.lastSynced).toLocaleDateString()}</span>
          </div>
        </div>
      )}

      {error && !isConnected && (
        <div className="mb-4 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive">
          {error}
        </div>
      )}

      <div className="flex gap-2">
        {!isConnected ? (
          <Button onClick={onConnect} className="w-full" style={{ backgroundColor: color }}>
            Connect
          </Button>
        ) : (
          <>
            <Button onClick={handleSync} variant="outline" className="flex-1 bg-transparent" disabled={isSyncing}>
              {isSyncing ? "Syncing..." : "Sync"}
            </Button>
            <Button
              onClick={handleDisconnect}
              variant="outline"
              className="flex-1 bg-transparent"
              disabled={isDisconnecting}
            >
              {isDisconnecting ? "Disconnecting..." : "Disconnect"}
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
