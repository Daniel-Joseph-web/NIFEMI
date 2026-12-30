import { getApps, initializeApp } from "@firebase/app";
import { getAuth } from "@firebase/auth";
import { getFirebaseWebConfig } from "./config";

const FIREBASE_APP_NAME = "nifemi-portfolio";

export function getFirebaseAuth() {
  const config = getFirebaseWebConfig();
  if (!config) throw new Error("Firebase Authentication is not configured.");

  const app = getApps().find((candidate) => candidate.name === FIREBASE_APP_NAME)
    ?? initializeApp(config, FIREBASE_APP_NAME);
  return getAuth(app);
}
