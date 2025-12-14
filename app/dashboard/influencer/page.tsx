"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardStats } from "@/components/dashboard-stats"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function InfluencerDashboardPage() {
  const stats = [
    { label: "Connected Platforms", value: "0", change: "Connect your accounts", trend: "up" as const },
    { label: "Total Followers", value: "0", change: "Across all platforms", trend: "up" as const },
    { label: "Active Campaigns", value: "0", change: "+0 this month", trend: "up" as const },
    { label: "Earnings", value: "$0", change: "$0 pending", trend: "up" as const },
  ]

  return (
    <ProtectedRoute requireUserType>
      <div className="min-h-screen bg-background">
        <DashboardHeader />

        <main className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h2 className="mb-2 text-3xl font-bold">Influencer Dashboard</h2>
            <p className="text-muted-foreground">
              Connect your social accounts and discover collaboration opportunities
            </p>
          </div>

          <DashboardStats stats={stats} />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold">Quick Actions</h3>
              <div className="space-y-3">
                <Link href="/dashboard/influencer/connect">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                      />
                    </svg>
                    Connect Social Accounts
                  </Button>
                </Link>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  Browse Opportunities
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  View Analytics
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="h-2 w-2 rounded-full bg-muted" />
                  <p>No recent activity</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-border bg-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-semibold">Get Started</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 rounded-lg border border-border p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  1
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-medium">Connect your social media accounts</h4>
                  <p className="text-sm text-muted-foreground">
                    Link Instagram, YouTube, TikTok, and more to showcase your reach
                  </p>
                  <Link href="/dashboard/influencer/connect">
                    <Button size="sm" className="mt-2">
                      Connect Now
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg border border-border p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-medium">Complete your profile</h4>
                  <p className="text-sm text-muted-foreground">
                    Add your bio, categories, and collaboration preferences
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg border border-border p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-medium">Start collaborating with brands</h4>
                  <p className="text-sm text-muted-foreground">Browse opportunities and apply to campaigns</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
