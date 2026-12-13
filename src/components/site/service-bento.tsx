import Link from "next/link";
import { SceneArt } from "./iso-art";
import { SERVICES } from "@/content/site";
import { ArrowIcon } from "@/components/brand/brand";

/** The five services as a bento: a large advisory tile, a wide live-stream tile with video, three in between. */
export function ServiceBento() {
  const order = ["advisory", "funds", "insurance", "unlisted", "live"];
  const list = order.map((k) => SERVICES.find((s) => s.key === k)!);
  return (
    <div className="bp-bento" data-reveal="stagger">
      {list.map((s) => (
        <Link key={s.key} href={`/services/${s.slug}`} className={`bp-tile bp-tile--${s.key}`}>
          {s.key === "live" && (
            <>
              <video className="bp-tile__vid" src="/media/depth/screen.mp4" autoPlay muted loop playsInline preload="metadata" aria-hidden />
              <b className="ba-live bp-tile__live">LIVE</b>
            </>
          )}
          {s.key !== "live" && <span className="bp-tile__art"><SceneArt k={s.icon} /></span>}
          <span className="bp-tile__copy">
            <h3>{s.name}</h3>
            <p>{s.body}</p>
            <span className="bp-tile__go">Explore <ArrowIcon /></span>
          </span>
        </Link>
      ))}
    </div>
  );
}
