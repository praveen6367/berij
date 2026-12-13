"use client";

import { useState } from "react";
import { contact } from "@/content/berij";

const TOPICS = ["Offline batch, Kolhapur", "Online batch", "One-to-one mentorship", "Advisory & portfolio", "Mutual funds", "Insurance", "Unlisted & pre-IPO", "Something else"];

/**
 * Enquiry form with no server: it composes a WhatsApp message and opens it, so
 * nothing is stored on this site. The visitor sends it themselves.
 */
export function EnquiryForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [msg, setMsg] = useState("");
  const [review, setReview] = useState(false);
  const text = [`Hi Berij, I'm ${name.trim() || "interested"}${city.trim() ? ` from ${city.trim()}` : ""}.`, `I'd like to know about: ${topic}.`, msg.trim()].filter(Boolean).join("\n");

  const send = () => window.open(`${contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");

  return (
    <div data-reveal>
      {review ? (
        <div className="bp-form bp-form--review">
          <span className="bp-form__rv">This is what we&apos;ll receive</span>
          <div className="bp-wa" aria-label="Message preview">
            <div className="bp-wa__bubble">{text.split("\n").map((l, i) => <p key={i}>{l}</p>)}<small>You · not sent yet</small></div>
          </div>
          <div className="bp-form__foot">
            <button type="button" className="bp-form__back" onClick={() => setReview(false)}>← Edit</button>
            <button type="button" className="bj-btn" onClick={send}>Send on WhatsApp</button>
          </div>
        </div>
      ) : (
        <form className="bp-form" onSubmit={(e) => { e.preventDefault(); setReview(true); }}>
          <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required /></label>
          <label>City<input value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" /></label>
          <label className="is-wide">I&apos;m asking about
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label className="is-wide">Message (optional)<textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell us a little about where you are today." /></label>
          <div className="bp-form__foot">
            <p>You&apos;ll see the message before it opens in WhatsApp. Nothing is stored on this website.</p>
            <button type="submit" className="bj-btn">Review message</button>
          </div>
        </form>
      )}
    </div>
  );
}
