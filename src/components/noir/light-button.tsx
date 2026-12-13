import type { ReactNode } from "react";
import { Arrow } from "./site-nav";

/**
 * Primary call-to-action, built the way huly.io builds its "See in action"
 * button, in Berij green:
 *  - a pale pill whose light orb lives INSIDE it (clipped by the pill)
 *  - a thin glowing border ring hugging the outside, brightest on the right,
 *    with a mirrored twin brightest on the left
 *  - on hover the orb slides to the left end and the rings cross-fade, so the
 *    light travels across the button
 */
export function LightButton({
  href,
  children,
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <span className={`vm-lb vm-lb--${size} ${className}`}>
      <span className="vm-lb__ring vm-lb__ring--r" aria-hidden>
        <span />
      </span>
      <span className="vm-lb__ring vm-lb__ring--l" aria-hidden>
        <span />
      </span>
      <a href={href} className="vm-lb__btn">
        <span className="vm-lb__glow" aria-hidden>
          <i />
          <i />
        </span>
        <span>{children}</span>
        <Arrow />
      </a>
    </span>
  );
}
