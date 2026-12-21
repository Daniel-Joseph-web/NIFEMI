"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, KeyRound } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginForm({ setupWarning, initialError }: { setupWarning: boolean; initialError: string }) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function requestLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const supabase = createSupabaseBrowserClient();
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const callback = new URL("/auth/callback", siteUrl);
      callback.searchParams.set("next", "/dashboard");
      const { error: authError } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { shouldCreateUser: false, emailRedirectTo: callback.toString() },
      });
      if (authError) throw authError;
      setSent(true);
    } catch {
      setError("We couldn't send a sign-in link. Check that this email belongs to the invited portfolio owner, then try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main id="main-content" className="login-page min-h-screen px-5 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-5xl flex-col justify-between">
        <Link href="/" className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent-strong"><ArrowLeft size={15} aria-hidden="true" />Back to portfolio</Link>
        <section className="mx-auto my-10 w-full max-w-md rounded-[28px] border border-line bg-white/75 p-6 shadow-[0_22px_70px_rgba(28,26,24,0.08)] backdrop-blur sm:p-9">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent-strong"><KeyRound size={21} aria-hidden="true" /></span>
          <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.19em] text-accent-strong">Portfolio owner</p>
          <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.055em] text-ink">Sign in to edit.</h1>
          <p className="mt-3 text-sm leading-6 text-muted">The editor is private. Enter the email address invited for portfolio access and we&apos;ll send a secure sign-in link.</p>

          {setupWarning && <p role="status" className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm leading-6 text-amber-900">Dashboard authentication isn&apos;t configured for this deployment yet. Set the Supabase public URL and publishable key in the hosting environment.</p>}
          {initialError === "owner" && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-6 text-rose-800">This account has not been granted portfolio-owner access.</p>}
          {initialError === "link" && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-6 text-rose-800">That sign-in link is expired or invalid. Request a fresh one.</p>}
          {initialError === "setup" && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-6 text-rose-800">Sign-in setup is incomplete. Please try again later.</p>}

          {sent ? (
            <div role="status" className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm leading-6 text-emerald-950">
              <span className="inline-flex items-center gap-2 font-bold"><CheckCircle2 size={18} aria-hidden="true" />Check your inbox</span>
              <p className="mt-2">A sign-in link was sent to <strong>{email.trim()}</strong>. It can only be used once.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-4 text-xs font-bold uppercase tracking-[0.1em] underline underline-offset-4">Use a different email</button>
            </div>
          ) : (
            <form onSubmit={requestLink} className="mt-7">
              <label htmlFor="owner-email" className="text-xs font-bold text-ink">Owner email</label>
              <input id="owner-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-line bg-paper px-4 text-sm text-ink outline-none transition focus:border-accent-strong focus:ring-2 focus:ring-accent/15" placeholder="you@example.com" />
              {error && <p role="alert" className="mt-3 text-sm leading-5 text-rose-700">{error}</p>}
              <button type="submit" disabled={busy || setupWarning} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50">
                {busy ? "Sending link…" : "Email me a sign-in link"}<ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </form>
          )}

          <p className="mt-6 border-t border-line pt-5 text-xs leading-5 text-muted">No public sign-up. Only an invited account with the owner role can edit, preview, or publish this portfolio.</p>
        </section>
        <p className="text-center text-[9px] font-bold uppercase tracking-[0.16em] text-muted">Private content studio</p>
      </div>
    </main>
  );
}
