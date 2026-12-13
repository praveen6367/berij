import Link from "next/link";
import { COURSES } from "@/content/site";
import { mentors } from "@/content/berij";
import { IsoArt, type IsoKind } from "./iso-art";

/** Courses hero: a bento of the three batches, the approach and the two mentors. */
export function CoursesBento() {
  const [off, on, men] = ["offline", "online", "mentorship"].map((k) => COURSES.find((c) => c.key === k)!);
  const tile = (c: typeof off, cls: string, i: number) => (
    <Link href={`/courses/${c.slug}`} className={`cb-tile cb-photo cb-iso ${cls}`} style={{ "--i": i } as React.CSSProperties}>
      <IsoArt kind={c.key as IsoKind} />
      <span className="cb-photo__tag">
        <b>{{ offline: "Offline", online: "Online", mentorship: "Mentorship" }[c.key]}</b>
        <i>{c.fee}</i>
      </span>
    </Link>
  );
  return (
    <div className="cb">
      {tile(off, "cb-a", 0)}
      <div className="cb-tile cb-lime" style={{ "--i": 1 } as React.CSSProperties}>
        <svg viewBox="0 0 24 24" aria-hidden><path d="M12 2c.7 5.4 2.6 7.3 8 8-5.4.7-7.3 2.6-8 8-.7-5.4-2.6-7.3-8-8 5.4-.7 7.3-2.6 8-8Z" /></svg>
        <p>Theory first. Then the live market.</p>
      </div>
      {tile(on, "cb-b", 2)}
      <div className="cb-tile cb-ink" style={{ "--i": 3 } as React.CSSProperties}>
        <b>4<small>–12</small></b>
        <span>months, basic to advanced</span>
        <svg viewBox="0 0 120 40" aria-hidden><path pathLength={1} d="M2 36 C 20 34, 30 28, 44 24 S 70 20, 82 12 S 106 6, 118 3" /></svg>
      </div>
      {tile(men, "cb-c", 4)}
      <div className="cb-tile cb-team" style={{ "--i": 5 } as React.CSSProperties}>
        <span className="cb-faces" aria-hidden>
          {mentors.map((m) => <span key={m.key}>{m.name.split(" ").map((w) => w[0]).join("")}</span>)}
        </span>
        <span><b>Your mentors</b>{mentors.map((m) => m.name.split(" ")[0]).join(" & ")}</span>
      </div>
    </div>
  );
}
