import { SmoothScroll } from "@/components/noir/smooth-scroll";
import { SiteHeader } from "@/components/brand/site-header";
import { Closing } from "@/components/brand/closing";
import { fontVars } from "@/components/noir/fonts";
import { Reveal } from "./reveal";
import "@/components/noir/noir.css";
import "@/styles/berij-hero.css";
import "@/styles/berij-theme.css";
import "@/styles/berij-sections.css";
import "@/styles/berij-closing.css";
import "@/styles/berij-faq.css";
import "@/styles/berij-pages.css";
import "@/styles/berij-art.css";
import "@/styles/berij-craft.css";

/** Every inner page: same type, header, smooth scroll, reveal motion and closing as the homepage. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`vm bp ${fontVars}`}>
      <SmoothScroll />
      <Reveal />
      <SiteHeader />
      <main>{children}</main>
      <Closing />
    </div>
  );
}
