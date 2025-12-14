// --- src/app/social/callback/[platform]/page.tsx (FINAL & VERIFIED) ---

"use client"

import { useEffect } from "react"
import { useSearchParams, useRouter, useParams } from "next/navigation"
import { verifyState, retrievePkceVerifier } from "@/lib/oauth-helpers"

export default function SocialCallbackPage() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const params = useParams()

    const code = searchParams.get("code")
    const state = searchParams.get("state")
    const error = searchParams.get("error")
    const platform = params.platform as string

    useEffect(() => {
        const handleCallback = async () => {
            console.log("--- [v4] Final Callback Start ---")

            if (error || !code) {
                console.error("[v4] OAuth error:", error || "Code missing")
                alert(`OAuth failed: ${error || "Code missing"}`)
                router.push("/login")
                return
            }

            // Verify CSRF state
            if (!verifyState(state)) {
                console.error("[v4] State mismatch - possible CSRF attack")
                alert("Security verification failed. Please try again.")
                router.push("/login")
                return
            }

            // Get PKCE verifier (for platforms like Snapchat/Twitter)
            let codeVerifier = ""
            if (platform === "snapchat" || platform === "twitter") {
                const verifier = retrievePkceVerifier(platform)
                if (!verifier) {
                    console.error("[v4] PKCE verifier missing for", platform)
                    alert(`Login failed: Security code missing for ${platform}`)
                    router.push("/login")
                    return
                }
                codeVerifier = verifier
            }

            // Build backend URL
            const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
            let backendUrl = ""
            
            // 🔑 CRITICAL FIX: Check the intent using the state
            if (state && (state.startsWith('signup:') || state.startsWith('login:'))) {
                // This is primary AUTH. Correct the endpoint to /api/auth.
                console.log(`[v4] 🎯 Correcting to AUTH route: /api/auth/${platform}/callback`);
                backendUrl = `${API_BASE}/api/auth/${platform}/callback?code=${code}&state=${state}`
            } else {
                // This is secondary Social Data Sync. Use /api/social.
                console.log(`[v4] 🎯 Using SOCIAL route: /api/social/callback/${platform}`);
                backendUrl = `${API_BASE}/api/social/callback/${platform}?code=${code}&state=${state}`
            }

            if (codeVerifier) {
                backendUrl += `&code_verifier=${codeVerifier}`
            }

            console.log("[v4] Final Redirecting to Backend:", backendUrl)
            window.location.replace(backendUrl)
        }

        handleCallback()
    }, [code, state, error, platform, router])

    return (
        <div className="flex min-h-screen items-center justify-center bg-background">
            <div className="text-center">
                <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                <h2 className="mb-2 text-xl font-semibold">Processing OAuth Callback...</h2>
                <p className="text-sm text-muted-foreground">Please wait while we securely connect your account</p>
            </div>
        </div>
    )
}