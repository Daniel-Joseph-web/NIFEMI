import Image from "next/image";

export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/logo-mark.png"
      alt=""
      aria-hidden="true"
      width={44}
      height={44}
      unoptimized
      className={`block ${className || "h-10 w-10"} shrink-0 object-contain`}
    />
  );
}
