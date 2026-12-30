"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BrandMark from "@/components/brand/BrandMark";
import { GoogleAuthProvider, signInWithPopup, signOut } from "@firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { PORTFOLIO_OWNER_EMAIL } from "@/lib/firebase/config";

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5 shrink-0">
      <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.2H24v8h11.3a9.7 9.7 0 0 1-4.2 6.4l6.6 5.1c3.9-3.6 5.9-8.9 5.9-15.3Z" />
      <path fill="#34A853" d="M24 44c5.6 0 10.4-1.9 13.8-5.2l-6.6-5.1c-1.8 1.2-4.2 2-7.2 2-5.5 0-10.1-3.7-11.8-8.7l-6.8 5.2C9 39.2 16 44 24 44Z" />
      <path fill="#FBBC05" d="M12.2 27a12.2 12.2 0 0 1 0-6l-6.8-5.2a20 20 0 0 0 0 16.4l6.8-5.2Z" />
      <path fill="#EA4335" d="M24 12.3c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 6 29.6 4 24 4 16 4 9 8.8 5.4 15.8l6.8 5.2c1.7-5 6.3-8.7 11.8-8.7Z" />
    </svg>
  );
}

function safeNextPath(value: string) {
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return "/dashboard";
  return value;
}

export default function LoginForm({ setupWarning, initialError, nextPath }: {
  setupWarning: boolean;
  initialError: string;
  nextPath: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function requestGoogleSignIn() {
    setBusy(true);
    setError("");
    let auth: ReturnType<typeof getFirebaseAuth> | null = null;

    try {
      auth = getFirebaseAuth();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({
        login_hint: PORTFOLIO_OWNER_EMAIL,
        prompt: "select_account",
      });
      const credential = await signInWithPopup(auth, provider);
      const idToken = await credential.user.getIdToken(true);
      const response = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
      const result = await response.json().catch(() => ({})) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Google sign-in could not be verified.");

      window.location.assign(safeNextPath(nextPath));
    } catch (signInError) {
      if (auth) {
        await fetch("/api/auth/session", { method: "DELETE" }).catch(() => undefined);
        await signOut(auth).catch(() => undefined);
      }
      const message = signInError instanceof Error ? signInError.message : "";
      setError(message || "Google sign-in could not be completed. Check the Firebase setup and try again.");
      setBusy(false);
    }
  }

  return (
    <main className="site-theme grid min-h-screen place-items-center bg-paper px-5 py-12" data-theme="steel">
      <div className="w-full max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"><ArrowLeft size={15} aria-hidden="true" />Back to portfolio</Link>
        <section className="mt-7 rounded-[1.75rem] border border-line bg-white p-7 shadow-[0_24px_70px_rgba(39,47,53,0.08)] sm:p-9">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft"><BrandMark className="h-10 w-10" /></span>
            <span><span className="block text-sm font-extrabold tracking-[-0.035em] text-ink">Nifemi Studio</span><span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.15em] text-muted">Private portfolio editor</span></span>
          </div>
          <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.19em] text-accent-strong">Portfolio owner</p>
          <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.055em] text-ink">Sign in to edit.</h1>
          <p className="mt-3 text-sm leading-6 text-muted">Continue with the invited Google account <strong className="text-ink">{PORTFOLIO_OWNER_EMAIL}</strong>. Only the portfolio owner can edit, preview, or publish.</p>

          {setupWarning && <p role="status" className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm leading-6 text-amber-900">Firebase Authentication or the server-side Supabase connection is not configured for this deployment yet.</p>}
          {initialError === "owner" && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-6 text-rose-800">Sign in with the verified Google account shown above for portfolio-owner access.</p>}
          {initialError === "session" && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-6 text-rose-800">Google sign-in could not be completed. Check the Firebase configuration and try again.</p>}
          {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-6 text-rose-800">{error}</p>}

          <button type="button" onClick={() => void requestGoogleSignIn()} disabled={busy || setupWarning} className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-line bg-white px-5 py-3 text-sm font-extrabold text-ink transition-colors hover:border-accent/40 hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong disabled:cursor-not-allowed disabled:opacity-50">
            <GoogleMark />{busy ? "Opening Google…" : "Continue with Google"}
          </button>

          <p className="mt-6 border-t border-line pt-5 text-xs leading-5 text-muted">No public CMS sign-up. Google sign-in is accepted only for the verified portfolio-owner account shown above.</p>
        </section>
        <p className="text-center text-[9px] font-bold uppercase tracking-[0.16em] text-muted">Private content studio</p>
      </div>
    </main>
  );
}
