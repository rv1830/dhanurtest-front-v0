// --- src/lib/auth-client.ts (FINAL FIXED CODE with Meta Analytics) ---

import axios from 'axios';

// API client for authentication and social account management
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export interface User {
    _id: string
    email?: string
    phoneNumber?: string
    name?: string
    bio?: string
    location?: string
    website?: string
    userType: "BRAND" | "INFLUENCER" | "ADMIN" | null
    profileComplete?: boolean
    onboardingComplete: boolean
    authProvider: "LOCAL" | "GOOGLE" | "LINKEDIN" | "PHONE" | "FACEBOOK" | "INSTAGRAM" // 👈 UPDATED ENUM
    profilePicture?: string
}

export interface AuthResponse {
    _id: string
    email?: string
    userType: "BRAND" | "INFLUENCER" | "ADMIN" | null
    onboardingComplete: boolean
    authProvider: string
    message: string
    redirectTo?: string
    profileComplete?: boolean // Added for better client logic
}

// ------------------------------------------------------------------
// 📈 NEW/UPDATED: Analytics Data Structures
// ------------------------------------------------------------------

export interface DailyYoutubeAnalytics {
    date: string;
    views: number;
    comments: number;
    likes: number;
    shares: number;
    subscribersGained: number;
    watchTimeMinutes: number;
    estimatedRevenue: number;
    adImpressions: number;
}

export interface DailyInstagramAnalytics {
    date: string;
    reach: number;
    impressions: number;
    profileViews: number;
    engagement: number;
    postReactions: number;
}

export interface DailyFacebookAnalytics {
    date: string;
    pageImpressions: number;
    pageEngagedUsers: number;
    pageViewsTotal: number;
    pageFanCount: number;
}

// Generic Analytics Response (Used by all platforms)
export interface AnalyticsResponse<T> {
    success: boolean;
    channelName?: string; // YouTube
    profileName?: string; // Meta
    platform: string;
    totalRecords: number;
    data: T[];
}

export interface SocialAccountData {
    platform: string
    profileName: string
    followersCount: number
    lastSynced: string
}

// ------------------------------------------------------------------
// Fetch-based Authentication Functions (credentials: "include" is set)
// ------------------------------------------------------------------

// Login with email and password
export const login = async (email: string, password: string): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include", // Send/receive HTTP-only cookies
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Login failed.")
    }

    return response.json()
}

// Register new user
export const register = async (email: string, password: string): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Registration failed.")
    }

    return response.json()
}

// Send OTP to phone (kept for context)
export const sendOtp = async (phoneNumber: string): Promise<{ message: string }> => {
    const response = await fetch(`${API_URL}/api/auth/otp/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber }),
        credentials: "include",
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to send OTP.")
    }

    return response.json()
}

// Verify OTP (kept for context)
export const verifyOtp = async (phoneNumber: string, otp: string): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/api/auth/otp/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ phoneNumber, otp }),
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Invalid OTP.")
    }

    return response.json()
}

// Send password reset code (kept for context)
export const sendResetCode = async (email: string): Promise<{ message: string }> => {
    const response = await fetch(`${API_URL}/api/auth/reset/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        credentials: "include",
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to send reset code.")
    }

    return response.json()
}

// Reset password with code (kept for context)
export const resetPassword = async (
    email: string,
    resetCode: string,
    newPassword: string,
): Promise<{ message: string }> => {
    const response = await fetch(`${API_URL}/api/auth/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, resetCode, newPassword }),
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Password reset failed.")
    }

    return response.json()
}


// Select user type during onboarding
export const selectUserType = async (userType: "BRAND" | "INFLUENCER"): Promise<User> => {
    const response = await fetch(`${API_URL}/api/auth/select-usertype`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userType }),
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to select user type.")
    }

    return response.json()
}

// Check authentication status
export const checkAuthStatus = async (): Promise<{ isAuthenticated: boolean; user: User }> => {
    const response = await fetch(`${API_URL}/api/auth/check-status`, {
        method: "GET",
        credentials: "include",
    })

    if (!response.ok) {
        throw new Error("Not authenticated")
    }

    return response.json()
}

// Logout
export const logout = async (): Promise<void> => {
    const response = await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
    })

    if (!response.ok) {
        console.error("Backend logout failed")
    }
}


// Setup profile (FIXED: Added missing required fields in type definition)
export const setupProfile = async (profileData: {
    name: string
    phoneNumber: string
    dateOfBirth: string
    gender: 'MALE' | 'FEMALE' | 'OTHER'
}): Promise<User> => {
    const response = await fetch(`${API_URL}/api/auth/profile-setup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(profileData),
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to setup profile.")
    }

    return response.json()
}


// Sync social account (trigger data fetch from platform)
export const syncSocialAccount = async (platform: string) => {
    const response = await fetch(`${API_URL}/api/social/sync/${platform}`, {
        method: "POST",
        credentials: "include",
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || `Failed to sync ${platform}`)
    }

    return response.json()
}

// Fetch social account details (FIXED: Corrected route path to /details/:platform)
export const fetchAccountDetails = async (platform: string): Promise<SocialAccountData> => {
    const response = await fetch(`${API_URL}/api/social/account/${platform}`, { 
        method: "GET",
        credentials: "include",
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || `Failed to fetch ${platform} account details.`)
    }

    return response.json()
}

// ------------------------------------------------------------------
// 📈 ANALYTICS FUNCTIONS
// ------------------------------------------------------------------

// Fetch YouTube Analytics Data
export const getYouTubeAnalytics = async (): Promise<AnalyticsResponse<DailyYoutubeAnalytics>> => {
    const response = await fetch(`${API_URL}/api/social/analytics/youtube`, {
        method: "GET",
        credentials: "include",
    })

    if (!response.ok) {
        const errorData = await response.json()
        if (response.status === 404) {
            throw new Error("YouTube account not connected.")
        }
        throw new Error(errorData.message || "Failed to fetch YouTube analytics data.")
    }

    return response.json()
}

// 👈 NEW: Fetch Instagram Analytics Data
export const getInstagramAnalytics = async (): Promise<AnalyticsResponse<DailyInstagramAnalytics>> => {
    const response = await fetch(`${API_URL}/api/social/analytics/instagram`, {
        method: "GET",
        credentials: "include",
    })

    if (!response.ok) {
        const errorData = await response.json()
        if (response.status === 404) {
            throw new Error("Instagram account not connected.")
        }
        throw new Error(errorData.message || "Failed to fetch Instagram analytics data.")
    }

    return response.json()
}

// 👈 NEW: Fetch Facebook Analytics Data
export const getFacebookAnalytics = async (): Promise<AnalyticsResponse<DailyFacebookAnalytics>> => {
    const response = await fetch(`${API_URL}/api/social/analytics/facebook`, {
        method: "GET",
        credentials: "include",
    })

    if (!response.ok) {
        const errorData = await response.json()
        if (response.status === 404) {
            throw new Error("Facebook account not connected.")
        }
        throw new Error(errorData.message || "Failed to fetch Facebook analytics data.")
    }

    return response.json()
}

// Disconnect social account
export const disconnectSocialAccount = async (platform: string) => {
    const response = await fetch(`${API_URL}/api/social/disconnect/${platform}`, {
        method: "DELETE",
        credentials: "include",
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || `Failed to disconnect ${platform}`)
    }

    return response.json()
}

// ------------------------------------------------------------------
// Axios API Client for Interceptors (Exported as default 'api')
// ------------------------------------------------------------------

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true, 
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            console.warn("API Client: Received 401 Unauthorized. Clearing local state.");
        }
        return Promise.reject(error);
    }
);

export default api;