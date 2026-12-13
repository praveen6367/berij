import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/content/site";

/** One course as a card: photo, title, facts, fee, enrol. */
export function CourseCard({ c, feature = false }: { c: Course; feature?: boolean }) {
  return (
    <article className={`bp-course${feature ? " bp-course--feature" : ""}`}>
      <Link href={`/courses/${c.slug}`} className="bp-course__img" aria-label={`${c.batch}: course details`}>
        <Image src={c.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 400px" />
        <span className="bp-course__tag">{c.batch}</span>
      </Link>
      <div className="bp-course__body">
        <h3><Link href={`/courses/${c.slug}`}>{c.title}</Link></h3>
        <p>{c.body}</p>
        <div className="bp-course__meta">
          <span>{c.theory + c.practical} months</span>
          <span>{c.theory} theory · {c.practical} practical</span>
          <span>{c.mode}</span>
        </div>
        <div className="bp-course__foot">
          <span className="bp-course__fee"><small>Course fee</small>{c.fee}</span>
          <Link href={`/courses/${c.slug}`} className={`bj-btn bj-btn--sm ${feature ? "bj-btn--light" : "bj-btn--dark"}`}>View course</Link>
        </div>
      </div>
    </article>
  );
}
