import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const FIREBASE_ADMIN_APP_NAME = "nifemi-portfolio-admin";

type AdminCredentials = {
  projectId: string;
  clientEmail: string;
  privateKey: string;
};

function getAdminCredentials(): AdminCredentials | null {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) return null;
  return { projectId, clientEmail, privateKey };
}

export function hasFirebaseAdminConfig(): boolean {
  return getAdminCredentials() !== null;
}

export function getFirebaseAdminAuth() {
  const credentials = getAdminCredentials();
  if (!credentials) throw new Error("Firebase Admin credentials are not configured.");

  const app = getApps().find((candidate) => candidate.name === FIREBASE_ADMIN_APP_NAME)
    ?? initializeApp({
      credential: cert(credentials),
      projectId: credentials.projectId,
    }, FIREBASE_ADMIN_APP_NAME);

  return getAuth(app);
}
