/**
 * DHANUR OAUTH HELPERS
 * This file handles all Social Auth (Login/Signup) and Social Connect (Dashboard) flows.
 */

// --- 1. UTILS & SECURITY ---

// CSRF Protection: Generate and store random state
export const generateState = (): string => {
  const state = Math.random().toString(36).substring(2, 15);
  if (typeof window !== "undefined") {
    localStorage.setItem("oauth_state", state);
  }
  return state;
};

// CSRF Protection: Verify state matches
export const verifyState = (state: string | null): boolean => {
  if (typeof window === "undefined" || !state) return false;
  const storedState = localStorage.getItem("oauth_state");
  localStorage.removeItem("oauth_state");
  return storedState === state;
};

// PKCE: Base64 URL Encoding
const base64UrlEncode = (array: Uint8Array): string => {
  return btoa(String.fromCharCode.apply(null, Array.from(array)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};

// PKCE: Generate Challenge and Verifier
export const generatePkce = async (): Promise<{
  codeVerifier: string;
  codeChallenge: string;
}> => {
  const codeVerifier = base64UrlEncode(crypto.getRandomValues(new Uint8Array(32)));
  const encoder = new TextEncoder();
  const data = encoder.encode(codeVerifier);
  const hash = await crypto.subtle.digest("SHA-256", data);
  const codeChallenge = base64UrlEncode(new Uint8Array(hash));
  return { codeVerifier, codeChallenge };
};

// PKCE: Store Verifier in LocalStorage
export const storePkceVerifier = (platform: string, verifier: string): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(`${platform}_code_verifier`, verifier);
  }
};

// PKCE: Retrieve and Clear Verifier
export const retrievePkceVerifier = (platform: string): string | null => {
  if (typeof window === "undefined") return null;
  const verifier = localStorage.getItem(`${platform}_code_verifier`);
  localStorage.removeItem(`${platform}_code_verifier`);
  return verifier;
};

// --- 2. CONFIGURATION ---

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// ==========================================
// 🔑 PRIMARY AUTH (Login / Signup Flows)
// ==========================================

export const initiateGoogleLogin = (): void => {
  window.location.href = `${API_URL}/api/auth/google/login`;
};

export const initiateGoogleSignup = (): void => {
  window.location.href = `${API_URL}/api/auth/google/signup`;
};

export const initiateLinkedInLogin = (): void => {
  window.location.href = `${API_URL}/api/auth/linkedin/login`;
};

export const initiateLinkedInSignup = (): void => {
  window.location.href = `${API_URL}/api/auth/linkedin/signup`;
};

// Meta (Facebook/Instagram) Auth for User Login/Signup
export const initiateMetaAuth = (platform: 'facebook' | 'instagram'): void => {
  window.location.href = `${API_URL}/api/auth/meta/${platform}/start`;
};


// ==========================================
// 🔗 SOCIAL CONNECT (Dashboard Connection Flows)
// ==========================================

/**
 * CONNECT FACEBOOK
 * Backend route handles state security and scope generation
 */
export const connectFacebook = (): void => {
  window.location.href = `${API_URL}/api/social/connect/facebook`;
};

/**
 * CONNECT INSTAGRAM
 * Backend route handles state security and scope generation
 */
export const connectInstagram = (): void => {
  window.location.href = `${API_URL}/api/social/connect/instagram`;
};

/**
 * CONNECT LINKEDIN
 */
export const connectLinkedIn = (): void => {
  const CLIENT_ID = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID;
  const REDIRECT_URI = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI;

  if (!CLIENT_ID || !REDIRECT_URI) throw new Error("LinkedIn credentials not configured");

  const state = generateState();
  const scopes = "openid profile email";

  const url = `https://www.linkedin.com/oauth/v2/authorization?` +
    `response_type=code` +
    `&client_id=${CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
    `&scope=${encodeURIComponent(scopes)}` +
    `&state=${state}`;

  window.location.href = url;
};

/**
 * CONNECT YOUTUBE (GOOGLE)
 */
export const connectYoutube = (): void => {
  const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const REDIRECT_URI = process.env.NEXT_PUBLIC_YOUTUBE_REDIRECT_URI;

  if (!CLIENT_ID || !REDIRECT_URI) throw new Error("YouTube credentials not configured");

  const state = generateState();
  const scopes = "https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/yt-analytics.readonly";

  const url = `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
    `&response_type=code` +
    `&scope=${encodeURIComponent(scopes)}` +
    `&access_type=offline` +
    `&prompt=consent` + // Force consent to ensure refresh token
    `&state=${state}`;

  window.location.href = url;
};

/**
 * CONNECT SNAPCHAT (With PKCE)
 */
export const connectSnapchat = async (): Promise<void> => {
  const CLIENT_ID = process.env.NEXT_PUBLIC_SNAPCHAT_CLIENT_ID;
  const REDIRECT_URI = process.env.NEXT_PUBLIC_SNAPCHAT_REDIRECT_URI;

  if (!CLIENT_ID || !REDIRECT_URI) throw new Error("Snapchat credentials not configured");

  const state = generateState();
  const { codeVerifier, codeChallenge } = await generatePkce();
  storePkceVerifier("snapchat", codeVerifier);

  const scopes = "https://auth.snapchat.com/oauth2/api/user.display_name https://auth.snapchat.com/oauth2/api/user.external_id https://auth.snapchat.com/oauth2/api/user.bitmoji.avatar";

  const url = `https://accounts.snapchat.com/login/oauth2/authorize?` +
    `client_id=${CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
    `&response_type=code` +
    `&scope=${encodeURIComponent(scopes)}` +
    `&state=${state}` +
    `&code_challenge=${codeChallenge}` +
    `&code_challenge_method=S256`;

  window.location.href = url;
};

/**
 * CONNECT TWITTER (X) (With PKCE)
 */
export const connectTwitter = async (): Promise<void> => {
  const CLIENT_ID = process.env.NEXT_PUBLIC_TWITTER_CLIENT_ID;
  const REDIRECT_URI = process.env.NEXT_PUBLIC_TWITTER_REDIRECT_URI;

  if (!CLIENT_ID || !REDIRECT_URI) throw new Error("Twitter credentials not configured");

  const state = generateState();
  const { codeVerifier, codeChallenge } = await generatePkce();
  storePkceVerifier("twitter", codeVerifier);

  const scopes = "users.read tweet.read followers.read offline.access";

  const url = `https://twitter.com/i/oauth2/authorize?` +
    `response_type=code` +
    `&client_id=${CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
    `&scope=${encodeURIComponent(scopes)}` +
    `&state=${state}` +
    `&code_challenge=${codeChallenge}` +
    `&code_challenge_method=S256`;

  window.location.href = url;
};