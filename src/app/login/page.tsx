import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const instant = false;

export const metadata: Metadata = {
  title: "Owner sign in",
  robots: { index: false, follow: false },
};

type LoginPageProps = { searchParams: Promise<{ setup?: string; error?: string }> };

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  return <LoginForm setupWarning={params.setup === "1"} initialError={params.error ?? ""} />;
}
