"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardStats } from "@/components/dashboard-stats"
import { Button } from "@/components/ui/button"

export default function BrandDashboardPage() {
  const stats = [
    { label: "Active Campaigns", value: "0", change: "+0% from last month", trend: "up" as const },
    { label: "Total Influencers", value: "0", change: "+0 this week", trend: "up" as const },
    { label: "Total Reach", value: "0", change: "0% engagement", trend: "up" as const },
    { label: "Budget Spent", value: "$0", change: "$0 remaining", trend: "up" as const },
  ]

  return (
    <ProtectedRoute requireUserType>
      <div className="min-h-screen bg-background">
        <DashboardHeader />

        <main className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h2 className="mb-2 text-3xl font-bold">Brand Dashboard</h2>
            <p className="text-muted-foreground">Manage your campaigns and track influencer collaborations</p>
          </div>

          <DashboardStats stats={stats} />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold">Quick Actions</h3>
              <div className="space-y-3">
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Create New Campaign
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  Find Influencers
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
                  <h4 className="mb-1 font-medium">Create your first campaign</h4>
                  <p className="text-sm text-muted-foreground">Set up a campaign to start finding influencers</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg border border-border p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-medium">Browse influencer profiles</h4>
                  <p className="text-sm text-muted-foreground">Discover influencers that match your brand</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg border border-border p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-medium">Track campaign performance</h4>
                  <p className="text-sm text-muted-foreground">Monitor engagement and ROI in real-time</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
