/** Four-point spark — the Berij mark and recurring motif. */
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden>
      <path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0Z" />
    </svg>
  );
}

/** Berij wordmark: green spark + lowercase logotype. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`vm-wordmark ${className}`}>
      <Spark className="vm-wordmark__spark" />
      <span>berij</span>
    </span>
  );
}

/** Large standalone mark used on tiles, slabs and cards. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`vm-mark ${className}`} aria-hidden>
      <Spark />
    </span>
  );
}
