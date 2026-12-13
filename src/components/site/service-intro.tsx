import type { IconKey } from "@/content/site";
import { SceneArt } from "./iso-art";
import { contact } from "@/content/berij";

/** Service detail intro: who it suits and the promises we keep, beside a large illustrated panel. */
export function ServiceIntro({ name, forWho, body, icon }: { name: string; forWho: string; body: string; icon: IconKey }) {
  const wa = `${contact.whatsapp}?text=${encodeURIComponent(`Hi Berij, I'd like to talk about ${name.toLowerCase()}.`)}`;
  return (
    <div className="bp-si">
      <div className="bp-si__panel" data-reveal aria-hidden>
        <span className="bp-si__grid" />
        <span className="bp-si__card"><SceneArt k={icon} /></span>
        <span className="ba-glass ba-chip bp-si__chip">Goals first, product second</span>
      </div>
      <div className="bp-si__copy" data-reveal="stagger">
        <p className="bp-si__lead">{forWho}</p>
        <p className="bp-si__body">{body}</p>
        <ul className="bp-si__promise">
          <li><b>No guaranteed returns.</b> Markets carry risk, and we say so up front.</li>
          <li><b>No pressure.</b> Take the time you need before you decide.</li>
          <li><b>Every option explained,</b> including what could go wrong.</li>
        </ul>
        <a className="bp-si__wa" href={wa} target="_blank" rel="noopener noreferrer">
          <span className="bp-si__wa-ic" aria-hidden><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" /></svg></span>
          <span><b>Talk to us about {name.toLowerCase()}</b>WhatsApp opens with your message ready</span>
          <span className="bp-si__go" aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}
