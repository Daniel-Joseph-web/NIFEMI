import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const ownerEmail = "nifemiosadare26@gmail.com";
const roleName = "portfolio_admin";
const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!projectId || !clientEmail || !privateKey) {
  console.error("Set FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, and FIREBASE_ADMIN_PRIVATE_KEY in .env.local first.");
  process.exit(1);
}

const appName = "nifemi-owner-role-bootstrap";
const app = getApps().find((candidate) => candidate.name === appName)
  ?? initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), projectId }, appName);
const auth = getAuth(app);
const [action] = process.argv.slice(2);

try {
  const user = await auth.getUserByEmail(ownerEmail);
  if (!user.emailVerified) {
    throw new Error(`The Firebase account ${ownerEmail} is not verified. Complete Google sign-in first.`);
  }

  const claims = { ...(user.customClaims ?? {}) };
  if (action === "--revoke") {
    delete claims.role;
  } else {
    claims.role = roleName;
  }

  await auth.setCustomUserClaims(user.uid, claims);
  await auth.revokeRefreshTokens(user.uid);
  console.log(action === "--revoke"
    ? `Removed the ${roleName} role from ${ownerEmail}.`
    : `Granted the ${roleName} role to ${ownerEmail}. Sign in again to receive the updated claim.`);
} catch (error) {
  const message = error instanceof Error ? error.message : "Could not update the Firebase custom claim.";
  console.error(message);
  process.exitCode = 1;
} finally {
  await app.delete();
}
