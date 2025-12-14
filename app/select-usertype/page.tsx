"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { selectUserType } from "@/lib/auth-client"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"

export default function SelectUserTypePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [selectedType, setSelectedType] = useState<"BRAND" | "INFLUENCER" | null>(null)
  const router = useRouter()
  const { refreshAuth } = useAuth()

  // Debug: Check cookies on mount
  useEffect(() => {
    console.log('\n=== 🎭 SELECT USERTYPE PAGE LOADED ===');
    console.log('🍪 Cookies on mount:', document.cookie);
    
    // Test auth status
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/auth/check-status`, {
      credentials: 'include'
    })
    .then(r => {
      console.log('✅ Auth check response status:', r.status);
      return r.json();
    })
    .then(d => console.log('✅ Auth check data:', d))
    .catch(e => console.error('❌ Auth check failed:', e));
  }, []);

  const handleSubmit = async () => {
    if (!selectedType) {
      setError("Please select an account type")
      return
    }

    setIsLoading(true)
    setError("")

    console.log('\n=== 🎭 SELECTING USER TYPE ===');
    console.log('Selected:', selectedType);
    console.log('🍪 Cookies before request:', document.cookie);

    try {
      const response = await selectUserType(selectedType)
      
      console.log('✅ User type response:', response);
      console.log('🍪 Cookies after selection:', document.cookie);

      // Refresh auth context
      await refreshAuth()

      const dashboardPath = selectedType === "BRAND" 
        ? "/dashboard/brand/connect" 
        : "/dashboard/influencer/connect"
      
      console.log('✅ Redirecting to:', dashboardPath);
      router.push(dashboardPath)
      
    } catch (err: any) {
      console.error('❌ User type selection error:', err);
      setError(err.message || "Failed to set account type. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Choose Your Account Type</h1>
          <p className="text-lg text-muted-foreground">Select how you want to use Dhanur</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <button
            onClick={() => setSelectedType("BRAND")}
            className={`group relative overflow-hidden rounded-xl border-2 p-8 text-left transition-all ${
              selectedType === "BRAND"
                ? "border-primary bg-primary/5 shadow-lg"
                : "border-border bg-card hover:border-primary/50 hover:shadow-md"
            }`}
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>

            <h3 className="mb-3 text-2xl font-bold">Brand</h3>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Find and collaborate with influencers to promote your products and services
            </p>

            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span>Discover top influencers</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span>Manage marketing campaigns</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span>Track ROI and performance</span>
              </li>
            </ul>

            {selectedType === "BRAND" && (
              <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-primary shadow-lg">
                <svg className="h-4 w-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </button>

          <button
            onClick={() => setSelectedType("INFLUENCER")}
            className={`group relative overflow-hidden rounded-xl border-2 p-8 text-left transition-all ${
              selectedType === "INFLUENCER"
                ? "border-primary bg-primary/5 shadow-lg"
                : "border-border bg-card hover:border-primary/50 hover:shadow-md"
            }`}
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>

            <h3 className="mb-3 text-2xl font-bold">Influencer</h3>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Connect with brands and monetize your social media presence
            </p>

            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span>Connect social accounts</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span>Browse brand opportunities</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span>Earn from collaborations</span>
              </li>
            </ul>

            {selectedType === "INFLUENCER" && (
              <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-primary shadow-lg">
                <svg className="h-4 w-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-center text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="mt-8 text-center">
          <Button onClick={handleSubmit} disabled={!selectedType || isLoading} size="lg" className="min-w-[200px]">
            {isLoading ? "Setting up..." : "Continue to Dashboard"}
          </Button>
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>Step 2 of 2 - Account Type Selection</p>
        </div>
      </div>
    </div>
  )
}