type SocialPlatform = "github" | "linkedin" | "gmail";

export default function SocialLogo({ platform }: { platform: SocialPlatform }) {
  if (platform === "linkedin") {
    return (
      <span className="social-logo social-logo--linkedin" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none">
          <rect width="24" height="24" rx="5" fill="#0A66C2" />
          <path
            d="M7.2 9.2H4.3v10.1h2.9V9.2ZM5.75 7.82a1.68 1.68 0 1 0 0-3.36 1.68 1.68 0 0 0 0 3.36ZM19.7 13.5c0-3.04-1.62-4.46-3.79-4.46a3.28 3.28 0 0 0-2.95 1.62V9.2h-2.9v10.1h2.9v-5.31c0-1.4.27-2.76 2-2.76 1.7 0 1.72 1.6 1.72 2.85v5.22h2.9l.12-5.8Z"
            fill="#fff"
          />
        </svg>
      </span>
    );
  }

  if (platform === "gmail") {
    return (
      <span className="social-logo social-logo--gmail" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none">
          <defs>
            <linearGradient id="gmail-brand-gradient" x1="1" y1="12" x2="23" y2="12" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4285F4" />
              <stop offset="0.32" stopColor="#34A853" />
              <stop offset="0.65" stopColor="#FBBC04" />
              <stop offset="1" stopColor="#EA4335" />
            </linearGradient>
          </defs>
          <path
            d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
            fill="url(#gmail-brand-gradient)"
          />
        </svg>
      </span>
    );
  }

  return (
    <span className="social-logo social-logo--github" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12Z" />
      </svg>
    </span>
  );
}
