"use client";

import { useState } from "react";

/** A small "Copy" button that confirms for a moment, for numbers and addresses. */
export function CopyChip({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={`bp-copy${done ? " is-done" : ""}`}
      aria-label={`Copy ${label}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard?.writeText(value).then(() => { setDone(true); setTimeout(() => setDone(false), 1600); }).catch(() => {});
      }}
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}
