export default function BrandMark() {
  return (
    <span className="neumorphic-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none" className="h-[26px] w-[26px]">
        <path
          d="M10.5 28V12L29.5 28V12"
          stroke="#14202a"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(0.8 1)"
        />
        <path
          d="M10.5 28V12L29.5 28V12"
          stroke="#4f6f86"
          strokeWidth="4.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 27V12L29.5 27V12"
          stroke="var(--color-accent-light)"
          strokeOpacity="0.85"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(-0.45 -0.55)"
        />
        <circle cx="29.5" cy="12" r="2" fill="#e7eef2" />
      </svg>
    </span>
  );
}
