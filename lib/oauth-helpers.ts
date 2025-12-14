// --- src/lib/oauth-helpers.ts (FINAL & COMPLETE) ---
// Note: Assumed the file contains helper functions like generateState, verifyState, generatePkce, etc.

// Generate random state for CSRF protection
export const generateState = (): string => {
  const state = Math.random().toString(36).substring(2, 15)
  if (typeof window !== "undefined") {
    localStorage.setItem("oauth_state", state)
  }
  return state
}

// Verify state matches stored value
export const verifyState = (state: string | null): boolean => {
  if (typeof window === "undefined" || !state) return false
  const storedState = localStorage.getItem("oauth_state")
  localStorage.removeItem("oauth_state")
  return storedState === state
}

// Base64 URL encode for PKCE (Assuming implemented)
const base64UrlEncode = (array: Uint8Array): string => {
  return btoa(String.fromCharCode.apply(null, Array.from(array)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "")
}

// Generate PKCE challenge and verifier (Assuming implemented)
export const generatePkce = async (): Promise<{
  codeVerifier: string
  codeChallenge: string
}> => {
  const codeVerifier = base64UrlEncode(crypto.getRandomValues(new Uint8Array(32)))
  const encoder = new TextEncoder()
  const data = encoder.encode(codeVerifier)
  const hash = await crypto.subtle.digest("SHA-256", data)
  const codeChallenge = base64UrlEncode(new Uint8Array(hash))
  return { codeVerifier, codeChallenge }
}

// Store PKCE verifier (Assuming implemented)
export const storePkceVerifier = (platform: string, verifier: string): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(`${platform}_code_verifier`, verifier)
  }
}

// Retrieve and remove PKCE verifier (Assuming implemented)
export const retrievePkceVerifier = (platform: string): string | null => {
  if (typeof window === "undefined") return null
  const verifier = localStorage.getItem(`${platform}_code_verifier`)
  localStorage.removeItem(`${platform}_code_verifier`)
  return verifier
}

// OAuth redirect URLs
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

// --- PRIMARY AUTH INITIATION (AuthController calls these on Backend) ---

export const initiateGoogleLogin = (): void => {
  window.location.href = `${API_URL}/api/auth/google/login`
}

export const initiateGoogleSignup = (): void => {
  window.location.href = `${API_URL}/api/auth/google/signup`
}

export const initiateLinkedInLogin = (): void => {
  window.location.href = `${API_URL}/api/auth/linkedin/login`
}

export const initiateLinkedInSignup = (): void => {
  window.location.href = `${API_URL}/api/auth/linkedin/signup`
}

// Social platform connection handlers
export const connectInstagram = (): void => {
  const META_APP_ID = process.env.NEXT_PUBLIC_META_APP_ID
  const META_REDIRECT_BASE = process.env.NEXT_PUBLIC_META_REDIRECT_BASE

  if (!META_APP_ID || !META_REDIRECT_BASE) {
    throw new Error("Meta credentials not configured")
  }

  const state = generateState()
  const scopes = "public_profile,email,pages_show_list,instagram_basic,instagram_manage_insights,business_management"
  const redirectUri = `${META_REDIRECT_BASE}/instagram`

  const dialogUrl =
    `https://www.facebook.com/v18.0/dialog/oauth?` +
    `client_id=${META_APP_ID}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&scope=${scopes}` +
    `&response_type=code` +
    `&state=${state}`

  window.location.href = dialogUrl
}

export const connectFacebook = (): void => {
  const META_APP_ID = process.env.NEXT_PUBLIC_META_APP_ID
  const META_REDIRECT_BASE = process.env.NEXT_PUBLIC_META_REDIRECT_BASE

  if (!META_APP_ID || !META_REDIRECT_BASE) {
    throw new Error("Meta credentials not configured")
  }

  const state = generateState()
  const scopes = "public_profile,email,pages_show_list,pages_read_engagement,pages_manage_posts"
  const redirectUri = `${META_REDIRECT_BASE}/facebook`

  const dialogUrl =
    `https://www.facebook.com/v18.0/dialog/oauth?` +
    `client_id=${META_APP_ID}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&scope=${scopes}` +
    `&response_type=code` +
    `&state=${state}`

  window.location.href = dialogUrl
}

export const connectLinkedIn = (): void => {
  const LINKEDIN_CLIENT_ID = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID
  const LINKEDIN_REDIRECT_URI = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI

  if (!LINKEDIN_CLIENT_ID || !LINKEDIN_REDIRECT_URI) {
    throw new Error("LinkedIn credentials not configured");
  }

  const state = generateState()
  const scopes = "openid profile email"

  const linkedInUrl =
    `https://www.linkedin.com/oauth/v2/authorization?` +
    `response_type=code` +
    `&client_id=${LINKEDIN_CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(LINKEDIN_REDIRECT_URI)}` +
    `&scope=${scopes}` +
    `&state=${state}`

  window.location.href = linkedInUrl
}

export const connectYoutube = (): void => {
  const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
  const YOUTUBE_REDIRECT_URI = process.env.NEXT_PUBLIC_YOUTUBE_REDIRECT_URI

  if (!GOOGLE_CLIENT_ID || !YOUTUBE_REDIRECT_URI) {
    throw new Error("YouTube credentials not configured")
  }

  const state = generateState()
  const scopes =
    "https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/yt-analytics.readonly"

  const youtubeUrl =
    `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${GOOGLE_CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(YOUTUBE_REDIRECT_URI)}` +
    `&response_type=code` +
    `&scope=${encodeURIComponent(scopes)}` +
    `&access_type=offline` +
    `&state=${state}`

  window.location.href = youtubeUrl
}

export const connectSnapchat = async (): Promise<void> => {
  const SNAPCHAT_CLIENT_ID = process.env.NEXT_PUBLIC_SNAPCHAT_CLIENT_ID
  const SNAPCHAT_REDIRECT_URI = process.env.NEXT_PUBLIC_SNAPCHAT_REDIRECT_URI

  if (!SNAPCHAT_CLIENT_ID || !SNAPCHAT_REDIRECT_URI) {
    throw new Error("Snapchat credentials not configured")
  }

  const state = generateState()
  const { codeVerifier, codeChallenge } = await generatePkce()
  storePkceVerifier("snapchat", codeVerifier)

  const scopes =
    "https://auth.snapchat.com/oauth2/api/user.display_name https://auth.snapchat.com/oauth2/api/user.external_id https://auth.snapchat.com/oauth2/api/user.bitmoji.avatar"

  const snapchatUrl =
    `https://accounts.snapchat.com/login/oauth2/authorize?` +
    `client_id=${SNAPCHAT_CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(SNAPCHAT_REDIRECT_URI)}` +
    `&response_type=code` +
    `&scope=${encodeURIComponent(scopes)}` +
    `&state=${state}` +
    `&code_challenge=${codeChallenge}` +
    `&code_challenge_method=S256`

  window.location.href = snapchatUrl
}

export const connectTwitter = async (): Promise<void> => {
  const TWITTER_CLIENT_ID = process.env.NEXT_PUBLIC_TWITTER_CLIENT_ID
  const TWITTER_REDIRECT_URI = process.env.NEXT_PUBLIC_TWITTER_REDIRECT_URI

  if (!TWITTER_CLIENT_ID || !TWITTER_REDIRECT_URI) {
    throw new Error("Twitter credentials not configured")
  }

  const state = generateState()
  const { codeVerifier, codeChallenge } = await generatePkce()
  storePkceVerifier("twitter", codeVerifier)

  const scopes = "users.read tweet.read followers.read offline.access"

  const twitterUrl =
    `https://twitter.com/i/oauth2/authorize?` +
    `response_type=code` +
    `&client_id=${TWITTER_CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(TWITTER_REDIRECT_URI)}` +
    `&scope=${encodeURIComponent(scopes)}` +
    `&state=${state}` +
    `&code_challenge=${codeChallenge}` +
    `&code_challenge_method=S256`

  window.location.href = twitterUrl
}
