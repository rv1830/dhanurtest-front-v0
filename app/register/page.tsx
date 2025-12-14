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
import { register } from "@/lib/auth-client"
import { useAuth } from "@/hooks/use-auth"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { refreshAuth } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Validation
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      setIsLoading(false)
      return
    }

    console.log('\n=== 📝 REGISTRATION ATTEMPT ===');
    console.log('Email:', email);
    console.log('API URL:', process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000');
    console.log('Cookies before registration:', document.cookie);

    try {
      const response = await register(email, password)
      
      console.log('✅ Registration Response:', response);
      console.log('🍪 Cookies after registration:', document.cookie);
      
      // Refresh auth to update context
      await refreshAuth()

      // 🚨 REDIRECT LOGIC
      console.log('📍 Determining redirect...');
      console.log('- redirectTo:', response.redirectTo);
      console.log('- profileComplete:', response.profileComplete);

      // 1. Use redirectTo if provided by backend
      if (response.redirectTo) {
        console.log('✅ Redirecting to:', response.redirectTo);
        router.push(response.redirectTo)
        return;
      }

      // 2. Default: Go to profile setup (new users always need profile)
      console.log('✅ Redirecting to: /profile-setup');
      router.push("/profile-setup")

    } catch (err: any) {
      console.error('❌ Registration Error:', err);
      setError(err.message || "Registration failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard title="Create your account" description="Get started with Dhanur today">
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
            <Label htmlFor="password">Password</Label>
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

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
          {isLoading ? "Creating account..." : "Create account"}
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

      <OAuthButtons mode="signup" />

      <div className="mt-6 text-center text-sm">
        <span className="text-muted-foreground">Already have an account? </span>
        <Link href="/login" className="font-medium hover:underline">
          Sign in
        </Link>
      </div>
    </AuthCard>
  )
}