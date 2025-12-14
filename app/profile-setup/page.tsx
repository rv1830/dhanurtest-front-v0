"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ProfileSetupPage() {
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { refreshAuth } = useAuth()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      setError("Name is required")
      return
    }
    if (!formData.phoneNumber.trim()) {
      setError("Phone number is required")
      return
    }
    if (!formData.dateOfBirth) {
      setError("Date of birth is required")
      return
    }
    if (!formData.gender) {
      setError("Gender is required")
      return
    }

    setIsLoading(true)
    setError("")

    console.log('\n=== 👤 PROFILE SETUP ===');
    console.log('Data:', formData);
    console.log('🍪 Cookies before request:', document.cookie);

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
      const response = await fetch(`${API_URL}/api/auth/profile-setup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // 👈 CRITICAL
        body: JSON.stringify(formData),
      })

      console.log('📨 Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Profile setup failed")
      }

      const data = await response.json()
      console.log('✅ Profile setup response:', data);
      console.log('🍪 Cookies after profile setup:', document.cookie);

      // 🚨 IMPORTANT: Refresh auth context before navigation
      await refreshAuth()

      // Use router.push instead of window.location.href
      if (data.redirectTo) {
        console.log('✅ Redirecting to:', data.redirectTo);
        router.push(data.redirectTo)
      } else {
        console.log('✅ Redirecting to: /select-usertype');
        router.push("/select-usertype")
      }
      
    } catch (err: any) {
      console.error('❌ Profile setup error:', err);
      setError(err.message || "Failed to setup profile. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold tracking-tight">Complete Your Profile</h1>
          <p className="text-muted-foreground">Tell us a bit about yourself</p>
        </div>

        <div className="rounded-lg border border-border bg-card p-6 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber">
                Phone Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder="+1 234 567 8900"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">
                Date of Birth <span className="text-destructive">*</span>
              </Label>
              <Input
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">
                Gender <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => handleSelectChange("gender", value)}
                disabled={isLoading}
                required
              >
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select your gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {error && (
              <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <Button type="submit" disabled={isLoading} className="w-full" size="lg">
              {isLoading ? "Saving..." : "Continue"}
            </Button>
          </form>
        </div>

        <div className="mt-4 text-center text-sm text-muted-foreground">
          <p>Step 1 of 2 - Profile Setup</p>
        </div>
      </div>
    </div>
  )
}