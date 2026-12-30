import { NextResponse } from "next/server";
import {
  FIREBASE_SESSION_COOKIE,
  FIREBASE_SESSION_DURATION_MS,
  isPortfolioOwner,
} from "@/lib/firebase/config";
import { getFirebaseAdminAuth } from "@/lib/firebase/admin";
import { isSameOriginRequest } from "@/lib/request-security";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  try {
    const raw = await request.text();
    if (raw.length > 20_000) return NextResponse.json({ error: "Invalid sign-in request." }, { status: 413 });

    const body = JSON.parse(raw) as { idToken?: unknown };
    if (typeof body.idToken !== "string" || body.idToken.length < 100 || body.idToken.length > 12_000) {
      return NextResponse.json({ error: "Google sign-in could not be verified." }, { status: 400 });
    }

    const auth = getFirebaseAdminAuth();
    const identity = await auth.verifyIdToken(body.idToken, true);
    if (!isPortfolioOwner(identity)) {
      return NextResponse.json({
        error: "Use the verified Google account shown above for portfolio-owner access.",
      }, { status: 403 });
    }

    const sessionCookie = await auth.createSessionCookie(body.idToken, {
      expiresIn: FIREBASE_SESSION_DURATION_MS,
    });
    const response = NextResponse.json({ ok: true });
    response.cookies.set(FIREBASE_SESSION_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: Math.floor(FIREBASE_SESSION_DURATION_MS / 1000),
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Google sign-in could not be verified. Check the Firebase server configuration and try again." }, { status: 401 });
  }
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(FIREBASE_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
