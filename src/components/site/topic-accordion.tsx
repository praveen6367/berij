"use client";

import { useState } from "react";
import type { IconKey } from "@/content/site";
import { IsoArt, ISO_FOR } from "./iso-art";

/** Curriculum as an accordion: the art on the left follows the open topic. */
export function TopicAccordion({ items }: { items: { icon: IconKey; title: string; body: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="bp-acc" data-reveal>
      <div className="bp-acc__stage" aria-hidden>
        <div className="bp-acc__art" key={open}><IsoArt kind={ISO_FOR[items[open].icon] ?? "courses"} /></div>
        <p className="bp-acc__cap" key={`c${open}`}><span>{String(open + 1).padStart(2, "0")} of {String(items.length).padStart(2, "0")}</span>{items[open].title}</p>
      </div>
      <ul className="bp-acc__list">
        {items.map((t, i) => (
          <li key={t.title} className={i === open ? "is-open" : ""}>
            <button type="button" aria-expanded={i === open} onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)}>
              <span className="bp-acc__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="bp-acc__t">{t.title}</span>
              <span className="bp-acc__plus" aria-hidden />
            </button>
            <div className="bp-acc__body"><div><p>{t.body}</p></div></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
