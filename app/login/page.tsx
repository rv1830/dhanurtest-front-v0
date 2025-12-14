"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { AuthCard } from "@/components/ui/auth-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { OAuthButtons } from "@/components/ui/oauth-buttons"
import { login } from "@/lib/auth-client"
import { useAuth } from "@/hooks/use-auth"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { refreshAuth } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    console.log('\n=== 🔐 LOGIN ATTEMPT ===');
    console.log('Email:', email);
    console.log('API URL:', process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000');
    console.log('Cookies before login:', document.cookie);

    try {
      const response = await login(email, password)
      
      console.log('✅ Login Response:', response);
      console.log('🍪 Cookies after login:', document.cookie);
      
      // Refresh auth to update context
      await refreshAuth()

      // 🚨 REDIRECT LOGIC (Priority Order)
      console.log('📍 Determining redirect...');
      console.log('- redirectTo:', response.redirectTo);
      console.log('- profileComplete:', response.profileComplete);
      console.log('- userType:', response.userType);
      console.log('- onboardingComplete:', response.onboardingComplete);

      // 1. Use redirectTo if provided by backend
      if (response.redirectTo) {
        console.log('✅ Redirecting to:', response.redirectTo);
        router.push(response.redirectTo)
        return;
      }

      // 2. Check profile completion
      if (response.profileComplete === false) {
        console.log('✅ Redirecting to: /profile-setup');
        router.push("/profile-setup")
        return;
      }

      // 3. Check userType selection
      if (response.userType === null) {
        console.log('✅ Redirecting to: /select-usertype');
        router.push("/select-usertype")
        return;
      }

      // 4. Default: Go to dashboard
      const dashboardPath =
        response.userType === "BRAND"
          ? "/dashboard/brand/connect"
          : response.userType === "INFLUENCER"
            ? "/dashboard/influencer/connect"
            : "/dashboard"
      
      console.log('✅ Redirecting to:', dashboardPath);
      router.push(dashboardPath)

    } catch (err: any) {
      console.error('❌ Login Error:', err);
      setError(err.message || "Login failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard title="Welcome back" description="Sign in to your Dhanur account">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="/forgot-password" className="text-sm text-muted-foreground hover:text-foreground">
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {error && (
          <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
        </div>
      </div>

      <OAuthButtons mode="login" />

      <div className="mt-6 text-center text-sm">
        <span className="text-muted-foreground">Don't have an account? </span>
        <Link href="/register" className="font-medium hover:underline">
          Sign up
        </Link>
      </div>

      <div className="mt-4 text-center">
        <Link href="/login-otp" className="text-sm text-muted-foreground hover:text-foreground">
          Sign in with phone number
        </Link>
      </div>
    </AuthCard>
  )
}