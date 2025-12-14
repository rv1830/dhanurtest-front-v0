"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { DashboardHeader } from "@/components/dashboard-header"
import { SocialPlatformCard } from "@/components/social-platform-card"
import {
  connectInstagram,
  connectFacebook,
  connectLinkedIn,
  connectYoutube,
  connectSnapchat,
  connectTwitter,
} from "@/lib/oauth-helpers"
import { useAuth } from "@/hooks/use-auth"

export default function ConnectSocialPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  // Handle social connection success from query params
  useEffect(() => {
    const socialConnected = searchParams.get('social_connected')
    const platform = searchParams.get('platform')
    const channel = searchParams.get('channel')
    
    if (socialConnected && platform) {
      console.log(`✅ ${platform} connected successfully!`)
      
      // Show success message
      setSuccessMessage(`${platform} account connected successfully!${channel ? ` (${channel})` : ''}`)
      setShowSuccess(true)
      
      // Hide success after 5 seconds
      const timer = setTimeout(() => {
        setShowSuccess(false)
      }, 5000)
      
      // Remove query params without reload
      const url = new URL(window.location.href)
      url.searchParams.delete('social_connected')
      url.searchParams.delete('platform')
      url.searchParams.delete('channel')
      url.searchParams.delete('success')
      router.replace(url.pathname + url.search)
      
      return () => clearTimeout(timer)
    }
  }, [searchParams, router])

  // Handle connection errors
  useEffect(() => {
    const error = searchParams.get('error')
    if (error) {
      console.error('Social connection error:', error)
      // You can show error toast here
    }
  }, [searchParams])

  const platforms = [
    {
      name: "instagram",
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      color: "#E4405F",
      onConnect: connectInstagram,
    },
    {
      name: "facebook",
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      color: "#1877F2",
      onConnect: connectFacebook,
    },
    {
      name: "linkedin",
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      color: "#0A66C2",
      onConnect: connectLinkedIn,
    },
    {
      name: "youtube",
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
      color: "#FF0000",
      onConnect: connectYoutube,
    },
    {
      name: "snapchat",
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-1.5 1.5-1.95 2.1-1.95.3 0 .6.15.6.45 0 .3-.15.6-.54.75-.54.15-1.05.24-1.35.54-.3.3-.15.75.15 1.2.45.6.9 1.35 1.2 1.95.3.6.45 1.35.45 1.8 0 .3-.15.45-.3.45-.3 0-.6-.15-.9-.3-.3-.15-.6-.3-.9-.3-.3 0-.6.15-.9.3-.3.15-.6.3-.9.3-.3 0-.6-.15-.6-.45 0-.15.15-.45.3-.75.15-.3.3-.6.3-.9 0-.3-.15-.45-.3-.6-.3-.3-.9-.6-1.5-.9-.6-.3-1.2-.6-1.5-.9-.3-.3-.45-.6-.45-.9 0-.3.15-.6.45-.75.3-.15.6-.15.9-.15s.6.15.9.3c.3.15.6.15.9.15.3 0 .6-.15.9-.3.3-.15.6-.3.9-.3.3 0 .45.15.6.3.15.15.15.3.15.45 0 .15-.15.3-.3.45-.15.15-.3.3-.3.45 0 .15.15.3.3.3.15 0 .3-.15.45-.3.15-.15.3-.3.3-.45 0-.3-.15-.6-.3-.9-.3-.6-.75-1.2-1.2-1.8-.45-.6-.75-1.2-.75-1.5 0-.3.15-.6.45-.75.3-.15.6-.15.9-.15.3 0 .6.15.9.3.3.15.6.3.9.3s.6-.15.9-.3c.3-.15.6-.3.9-.3.3 0 .45.15.6.3.15.15.15.3.15.45 0 .15-.15.3-.3.45-.15.15-.3.3-.3.45 0 .15.15.3.3.3.15 0 .3-.15.45-.3.15-.15.3-.3.3-.45 0-.3-.15-.6-.3-.9-.3-.6-.75-1.2-1.2-1.8-.45-.6-.75-1.2-.75-1.5 0-.3.15-.6.45-.75.3-.15.6-.15.9-.15z" />
        </svg>
      ),
      color: "#FFFC00",
      onConnect: connectSnapchat,
    },
    {
      name: "twitter",
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      color: "#1DA1F2",
      onConnect: connectTwitter,
    },
  ]

  // Show loading while auth is being checked
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <ProtectedRoute requireUserType>
      <div className="min-h-screen bg-background">
        <DashboardHeader />

        <main className="container mx-auto px-4 py-8">
          {/* Success Toast Notification */}
          {showSuccess && (
            <div className="mb-6 animate-fade-in rounded-lg border border-green-500 bg-green-50 p-4 text-green-700">
              <div className="flex items-center">
                <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{successMessage}</span>
                <button 
                  onClick={() => setShowSuccess(false)}
                  className="ml-auto text-green-700 hover:text-green-900"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          <div className="mb-8">
            <h2 className="mb-2 text-3xl font-bold">Connect Social Accounts</h2>
            <p className="text-muted-foreground">
              Link your social media profiles to showcase your reach and analytics
            </p>
          </div>

          <div className="mb-6 rounded-lg border border-primary/50 bg-primary/5 p-4">
            <div className="flex items-start gap-3">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="flex-1">
                <h3 className="mb-1 font-medium">Why connect your accounts?</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Automatically sync follower counts and engagement metrics</li>
                  <li>Showcase your reach to potential brand partners</li>
                  <li>Get matched with relevant collaboration opportunities</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform) => (
              <SocialPlatformCard
                key={platform.name}
                platform={platform.name}
                icon={platform.icon}
                color={platform.color}
                onConnect={platform.onConnect}
              />
            ))}
          </div>

          {/* Connected Accounts Summary */}
          <div className="mt-12">
            <h3 className="mb-4 text-xl font-semibold">Connected Accounts</h3>
            <div className="rounded-lg border bg-card p-4">
              <p className="text-muted-foreground">
                Once connected, your accounts will appear here with real-time metrics.
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm">
                <svg className="h-4 w-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Your data is synced automatically every 24 hours</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}