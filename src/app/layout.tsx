import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  display: "swap",
  weight: "200 800",
});

export const metadata: Metadata = {
  title: "Nifemi Osadare | Embedded Systems & AI",
  description:
    "Nifemi is a Computer Engineering student exploring embedded systems, artificial intelligence, robotics, and connected devices.",
  openGraph: {
    title: "Nifemi Osadare | Embedded Systems & AI",
    description:
      "Exploring the space where software meets hardware.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-screen font-sans antialiased">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
