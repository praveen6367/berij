import Image from "next/image";

/** The spark from the official Berij logo (taller than wide, concave arms). */
export function BrandSpark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 18 24"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M9 0C9.6 6.6 12.2 11.2 18 12 12.2 12.8 9.6 17.4 9 24 8.4 17.4 5.8 12.8 0 12 5.8 11.2 8.4 6.6 9 0Z" />
    </svg>
  );
}

type Tone = "ink" | "white";

/** Official Berij Financial Services logo (raster from the brand file, 1852×543). */
export function BrandLogo({
  tone = "ink",
  height = 40,
  className = "",
  priority = false,
}: {
  tone?: Tone;
  height?: number;
  className?: string;
  priority?: boolean;
}) {
  const width = Math.round((height * 1852) / 543);
  return (
    <Image
      src={`/brand/berij-logo-${tone}.png`}
      alt="Berij Financial Services"
      width={width}
      height={height}
      className={className}
      priority={priority}
      unoptimized
    />
  );
}

/** Monogram only — for favicons, avatars, small spaces. */
export function BrandMark({ tone = "ink", size = 40, className = "" }: { tone?: Tone; size?: number; className?: string }) {
  const width = Math.round((size * 420) / 541);
  return (
    <Image
      src={`/brand/berij-mark-${tone}.png`}
      alt=""
      aria-hidden
      width={width}
      height={size}
      className={className}
      unoptimized
    />
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
