"use client";

import { useMemo, useState } from "react";
import { FaqList } from "@/components/brand/faq-list";

type QA = { q: string; a: string };
type Group = { id: string; label: string; title: React.ReactNode; lede: string; items: QA[] };

/** everyday words people search with, mapped to the words the answers use */
const SYN: Record<string, string[]> = {
  fee: ["fee", "₹", "cost", "price", "payment"], cost: ["fee", "₹", "cost", "price"], price: ["fee", "₹", "price"],
  duration: ["month", "long", "duration"], time: ["month", "long"], long: ["month", "long"],
  return: ["return", "guarantee"], refund: ["refund", "cancellation"], online: ["online", "anywhere"],
  offline: ["offline", "kolhapur", "classroom"], start: ["start", "beginner", "basics", "prior knowledge"],
};
const stem = (w: string) => w.toLowerCase().replace(/(es|s)$/, "");
const expand = (term: string) => term.split(/\s+/).filter(Boolean).map((w) => SYN[stem(w)] ?? [stem(w)]);
const matches = (text: string, groups: string[][]) => { const t = text.toLowerCase(); return groups.every((g) => g.some((x) => t.includes(x))); };

const mark = (text: string, groups: string[][]) => {
  const t = text.toLowerCase();
  let best: [number, number] | null = null;
  for (const x of groups.flat()) { const i = t.indexOf(x); if (i >= 0 && (!best || i < best[0])) best = [i, x.length]; }
  if (!best) return text;
  const [i, n] = best;
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + n)}</mark>{text.slice(i + n)}</>;
};

/** Search-first help: a floating search card that filters every answer as you type. */
export function HelpCenter({ groups }: { groups: Group[] }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const term = q.trim();
  const hits = useMemo(() => {
    if (!term) return [];
    const ex = expand(term);
    return groups.flatMap((g) => g.items.filter((i) => matches(i.q + " " + i.a, ex)).map((i) => ({ ...i, g: g.label })));
  }, [term, groups]);

  return (
    <>
      <div className="bp-hc">
        <div className="bp-hc__card">
          <label className="bp-hc__search">
            <svg viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <span className="sr-only">Search the help pages</span>
            <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(null); }} placeholder="Search: fees, online, refund, returns…" />
            {q && <button type="button" onClick={() => setQ("")} aria-label="Clear search">×</button>}
          </label>
          <div className="bp-hc__chips">
            {["Fees", "Online", "Duration", "Refund", "Returns"].map((c) => (
              <button key={c} type="button" onClick={() => setQ(c)} className={term.toLowerCase() === c.toLowerCase() ? "is-on" : ""}>{c}</button>
            ))}
            <span className="bp-hc__jump">
              {groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.label}</a>)}
            </span>
          </div>
        </div>

        {term && (
          <div className="bp-hc__results" aria-live="polite">
            <p className="bp-hc__count">{hits.length ? `${hits.length} answer${hits.length > 1 ? "s" : ""} for “${term}”` : `Nothing for “${term}” yet. Ask us directly and we'll answer.`}</p>
            <ul>
              {hits.map((h) => (
                <li key={h.q} className={open === h.q ? "is-open" : ""}>
                  <button type="button" aria-expanded={open === h.q} onClick={() => setOpen(open === h.q ? null : h.q)}>
                    <span className="bp-hc__g">{h.g}</span>
                    <span className="bp-hc__q">{mark(h.q, expand(term))}</span>
                    <span className="bp-acc__plus" aria-hidden />
                  </button>
                  <div className="bp-acc__body"><div><p>{mark(h.a, expand(term))}</p></div></div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {!term && groups.map((g, i) => <FaqList key={g.id} id={g.id} items={g.items} title={g.title} lede={g.lede} ask={i === 0} />)}
    </>
  );
}
