export const PORTFOLIO_OWNER_EMAIL = "nifemiosadare26@gmail.com";
export const PORTFOLIO_ADMIN_ROLE = "portfolio_admin";
export const FIREBASE_SESSION_COOKIE = "portfolio_admin_session";
export const FIREBASE_SESSION_DURATION_MS = 5 * 24 * 60 * 60 * 1000;

export type FirebaseWebConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
};

export function getFirebaseWebConfig(): FirebaseWebConfig | null {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;

  if (!apiKey || !authDomain || !projectId || !appId) return null;
  return { apiKey, authDomain, projectId, appId };
}

export function isPortfolioOwner(identity: {
  email?: string | null;
  email_verified?: boolean;
  role?: unknown;
} | null | undefined): boolean {
  return Boolean(
    identity?.email &&
    identity.email.toLowerCase() === PORTFOLIO_OWNER_EMAIL.toLowerCase() &&
    identity.email_verified === true &&
    identity.role === PORTFOLIO_ADMIN_ROLE,
  );
}
