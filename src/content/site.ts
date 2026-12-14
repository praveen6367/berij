/**
 * Site map, menu and inner-page content.
 * Every fact here comes from src/content/berij.ts (fees, durations, services, contact)
 * or is general, non-promissory education. No results, returns, registrations or
 * statistics are claimed.
 */
import { programs, services, mentors } from "./berij";

/* ------------------------------------------------------------------ menu */
export type MenuIso = import("@/components/site/iso-art").IsoKind;
export type MenuPreview = { title: string; body: string; meta?: string[] };
export type MenuLink = { href: string; label: string; note: string; icon: IconKey; iso: MenuIso; external?: boolean; preview?: MenuPreview };
export type MenuGroup = { key: string; label: string; href: string; intro: string; links: MenuLink[]; feature: { title: string; body: string; href: string; cta: string } };

export type IconKey =
  | "class" | "screen" | "person" | "grid" | "chart" | "pie" | "shield" | "rocket" | "live"
  | "book" | "calc" | "people" | "help" | "spark" | "mail" | "pin";

export const MENU: MenuGroup[] = [
  {
    key: "courses", label: "Courses", href: "/courses",
    intro: "Basic to advanced: theory first, then practice in the live market beside your mentors.",
    links: [
      { href: "/courses/offline", label: "Offline batch, Kolhapur", note: "Classroom learning, face to face", icon: "class", iso: "offline", preview: { title: "Learn in the room", body: "A month of theory, then three months in the live market with Sushant Dhere beside you.", meta: ["₹35,000", "4 months", "Kolhapur"] } },
      { href: "/courses/online", label: "Online batch", note: "The same course, live from anywhere", icon: "screen", iso: "online", preview: { title: "Same course, any city", body: "Live classes with Rutuja Desai. The curriculum is identical to the classroom batch.", meta: ["₹25,000", "4 months", "Live online"] } },
      { href: "/courses/mentorship", label: "One-to-one mentorship", note: "A full year with a personal mentor", icon: "person", iso: "mentorship", preview: { title: "A mentor in your corner", body: "Three months of deep theory, then nine months of practice built around your goals.", meta: ["₹1,70,000", "12 months", "1:1"] } },
      { href: "/courses", label: "All courses & fees", note: "Compare the three side by side", icon: "grid", iso: "courses", preview: { title: "Three ways to learn", body: "Fees, durations and formats side by side, so you can pick the one that fits your week.", meta: ["Basic to advanced", "Theory, then practice"] } },
    ],
    feature: { title: "Not sure which course fits?", body: "Tell us where you are today and we'll point you to the right batch.", href: "/contact", cta: "Talk to a mentor" },
  },
  {
    key: "services", label: "Services", href: "/services",
    intro: "Investment and protection services beside the classroom, explained before you decide.",
    links: [
      { href: "/services/advisory", label: "Advisory & portfolio", note: "Research-led plans around your goals", icon: "chart", iso: "courses", preview: { title: "A plan around your goals", body: "Research-led portfolio advice, with the risks explained before anything is decided.", meta: ["Goal-based", "Reviewed over time"] } },
      { href: "/services/mutual-funds", label: "Mutual funds", note: "Diversified, goal-based investing", icon: "pie", iso: "funds", preview: { title: "Steady, diversified investing", body: "SIP or lumpsum schemes chosen around what you're saving for.", meta: ["SIP", "Lumpsum", "Goal-based"] } },
      { href: "/services/insurance", label: "Insurance", note: "Life, health and medical cover", icon: "shield", iso: "shield", preview: { title: "Cover for the people who count on you", body: "Life, health and medical cover, sized to your family and your goals.", meta: ["Life", "Health", "Medical"] } },
      { href: "/services/unlisted-shares", label: "Unlisted & pre-IPO", note: "Private companies, risks explained", icon: "rocket", iso: "vault", preview: { title: "Before a company lists", body: "Access to unlisted and pre-IPO shares, with lock-ins and liquidity explained first.", meta: ["Higher risk", "Lock-ins explained"] } },
      { href: "/services/live-trading", label: "Live trading streams", note: "Watch the market, reasoning included", icon: "live", iso: "video", preview: { title: "Learn during market hours", body: "Sit in on live sessions while experienced traders explain each setup as it happens.", meta: ["Live", "Questions welcome"] } },
      { href: "/services", label: "All services", note: "Everything under one roof", icon: "grid", iso: "about", preview: { title: "Everything under one roof", body: "Learning, investing and protection in one place in Kolhapur.", meta: ["5 services"] } },
    ],
    feature: { title: "Investing for the first time?", body: "We start with your goals, not a product.", href: "/contact", cta: "Book a consultation" },
  },
  {
    key: "learn", label: "Learn", href: "/learn",
    intro: "Free guides, calculators and a community, in plain language. No tips, no hype.",
    links: [
      { href: "/learn", label: "Articles", note: "Plain-language guides to the market", icon: "book", iso: "books", preview: { title: "One idea at a time", body: "Short guides from the Berij classroom on how the market really works.", meta: ["Basics", "Risk", "Investing", "Safety"] } },
      { href: "/tools", label: "Calculators", note: "SIP, lumpsum and position size", icon: "calc", iso: "calc", preview: { title: "Put numbers behind the idea", body: "See what a monthly SIP could add up to, or how big a trade should be.", meta: ["SIP", "Lumpsum", "Position size"] } },
      { href: "/community", label: "Community", note: "Channels, alumni and live sessions", icon: "people", iso: "mentorship", preview: { title: "Keep learning together", body: "Market updates, lessons and quick reads on the channels you already use.", meta: ["YouTube", "Telegram", "Instagram"] } },
      { href: "/help", label: "Help & FAQ", note: "Straight answers before you enrol", icon: "help", iso: "chat", preview: { title: "Straight answers", body: "What people usually ask about courses, enrolment and services.", meta: ["Fees", "Timing", "Refunds"] } },
    ],
    feature: { title: "Spot a bad tip before it costs you", body: "The red flags behind most market frauds.", href: "/learn/spot-a-bad-tip", cta: "Read the guide" },
  },
  {
    key: "company", label: "Company", href: "/about",
    intro: "Stock market education, live practice and investment services under one roof in Kolhapur.",
    links: [
      { href: "/about", label: "About Berij", note: "Our mission and how we teach", icon: "spark", iso: "about", preview: { title: "Understanding first", body: "Why Berij teaches the way it does, and what we stand for." } },
      { href: "/about#founders", label: "Founders", note: "Sushant Dhere and Rutuja Desai", icon: "person", iso: "mentorship", preview: { title: "Meet the founders", body: "Sushant Dhere, Founder & Director, and Rutuja Desai, Co-founder & CEO." } },
      { href: "/contact", label: "Contact", note: "Phone, WhatsApp, email and visit", icon: "mail", iso: "chat", preview: { title: "Talk to the team", body: "Call, WhatsApp, email, or visit the office in Shahupuri, Kolhapur." } },
      { href: "/contact#visit", label: "Visit the office", note: "Shahupuri, Kolhapur", icon: "pin", iso: "offline", preview: { title: "Come and see the classroom", body: "Shop 8–9, First Floor, Old Pune–Bangalore Highway, Shahupuri." } },
    ],
    feature: { title: "Ready to start?", body: "Talk to us before you decide anything.", href: "/contact", cta: "Get in touch" },
  },
];

/* --------------------------------------------------------------- courses */
export const TOPICS = [
  { icon: "book" as IconKey, title: "Market fundamentals", body: "How exchanges, orders and market participants actually work, from the first share you buy." },
  { icon: "chart" as IconKey, title: "Technical analysis", body: "Reading price action, trends and chart structure, and knowing what a chart can't tell you." },
  { icon: "grid" as IconKey, title: "Fundamental analysis", body: "Looking past the price at the business underneath: what it earns, owes and is worth." },
  { icon: "rocket" as IconKey, title: "Derivatives & options", body: "Futures and options from first principles, and the risks that come with leverage." },
  { icon: "shield" as IconKey, title: "Risk management", body: "Position sizing, stop losses and protecting capital before chasing returns." },
  { icon: "pie" as IconKey, title: "Building a portfolio", body: "Putting it together: diversification, time horizon and a plan you can stick to." },
];

type CourseExtra = { slug: string; mentor: string | null; mode: string; image: string; cut: string; who: string[]; faq: { q: string; a: string }[] };

const COURSE_EXTRA: Record<string, CourseExtra> = {
  offline: {
    slug: "offline", mentor: "sushant", mode: "Classroom, Kolhapur", image: "/media/courses/stock/offline-v2.webp", cut: "/media/courses/cut-sushant.webp",
    who: ["You'd rather learn in a room, with your mentor and batchmates beside you.", "You can attend in Kolhapur through the four months.", "You want to ask questions the moment they come up."],
    faq: [
      { q: "Where are the classes held?", a: "At Berij's classroom: Shop 8–9, First Floor, Old Pune–Bangalore Highway, Shahupuri, Kolhapur." },
      { q: "Do I need any prior knowledge?", a: "None. The course starts from the basics and builds steadily to advanced concepts." },
      { q: "How long does it take?", a: "Four months: one month of theory, then three months of practical in the live market." },
    ],
  },
  online: {
    slug: "online", mentor: "rutuja", mode: "Live online", image: "/media/courses/stock/online-v2.webp", cut: "/media/courses/cut-rutuja.webp",
    who: ["You live outside Kolhapur, or your week doesn't allow travel.", "You want the same curriculum and mentors as the classroom batch.", "You're comfortable learning live on a screen."],
    faq: [
      { q: "Is the online course different from offline?", a: "The curriculum and mentors are the same. Only the room changes: you learn live from wherever you are." },
      { q: "Do I need any prior knowledge?", a: "None. The course starts from the basics and builds steadily to advanced concepts." },
      { q: "How long does it take?", a: "Four months: one month of theory, then three months of practical in the live market." },
    ],
  },
  mentorship: {
    slug: "mentorship", mentor: null, mode: "Online or offline, one-to-one", image: "/media/courses/stock/mentorship-v2.webp", cut: "/media/courses/cut-duo.webp",
    who: ["You want guidance shaped around your own goals and risk.", "You'd like a longer practical phase on your own decisions.", "You want a mentor in your corner for a full year."],
    faq: [
      { q: "How is mentorship different from a batch?", a: "It's one-to-one and runs for a year: three months of deep theory, then nine months of practice built around you." },
      { q: "Can mentorship be online?", a: "Yes. It runs online or offline, whichever suits you." },
      { q: "Do I need any prior knowledge?", a: "No. Your mentor starts from wherever you are today." },
    ],
  },
};

export const COURSES = programs.map((p) => ({ ...p, ...COURSE_EXTRA[p.key], mentorInfo: mentors.find((m) => m.key === COURSE_EXTRA[p.key].mentor) ?? null }));
export type Course = (typeof COURSES)[number];

/* -------------------------------------------------------------- services */
type ServiceExtra = { slug: string; icon: IconKey; lede: string; helps: { title: string; body: string }[]; risk: string };

const SERVICE_EXTRA: Record<string, ServiceExtra> = {
  advisory: {
    slug: "advisory", icon: "chart",
    lede: "A considered plan for your money, built around your goals, your time horizon and how much risk you can live with.",
    helps: [
      { title: "Your goals first", body: "We start by understanding what the money is for and when you'll need it." },
      { title: "Research-led strategy", body: "Disciplined, documented reasoning behind every recommendation, so you can question it." },
      { title: "Protecting what you build", body: "Diversification and risk limits sit alongside growth, not after it." },
      { title: "Reviewed together", body: "Markets and lives change. We revisit the plan with you as they do." },
    ],
    risk: "Investments in the securities market are subject to market risks. Returns are never guaranteed.",
  },
  funds: {
    slug: "mutual-funds", icon: "pie",
    lede: "Well-researched, diversified schemes for steady, long-term wealth building, chosen with clarity and reviewed with discipline.",
    helps: [
      { title: "Goal-based selection", body: "Schemes matched to what you're saving for: a home, education, retirement or a safety net." },
      { title: "SIP or lumpsum", body: "We explain both, so you choose the approach that fits your income and temperament." },
      { title: "Diversification", body: "Spreading across fund types so one bad patch doesn't define your outcome." },
      { title: "Periodic reviews", body: "Checking in on your portfolio against your goals, not against the noise." },
    ],
    risk: "Mutual fund investments are subject to market risks. Read all scheme-related documents carefully.",
  },
  insurance: {
    slug: "insurance", icon: "shield",
    lede: "The right cover for life, health and medical emergencies, chosen around your needs, your priorities and your long-term plans.",
    helps: [
      { title: "Life cover", body: "Protection for the people who depend on your income." },
      { title: "Health cover", body: "Cover that keeps a hospital bill from becoming a financial setback." },
      { title: "Medical emergencies", body: "Planning ahead for the expenses no one plans for." },
      { title: "Cover that fits", body: "Sized to your income, dependants and loans, and explained in plain language." },
    ],
    risk: "Insurance is a subject matter of solicitation. Read policy terms, exclusions and conditions carefully before buying.",
  },
  unlisted: {
    slug: "unlisted-shares", icon: "rocket",
    lede: "Access to the equity of emerging and established private companies before they list, with every risk and lock-in explained first.",
    helps: [
      { title: "Before the listing", body: "Invest in companies at the private stage, before they reach the exchange." },
      { title: "Risk explained first", body: "Lower liquidity, lock-in periods and valuation uncertainty, discussed before anything else." },
      { title: "For experienced investors", body: "Best suited to people comfortable holding for longer without an easy exit." },
      { title: "Clear paperwork", body: "We walk you through the transfer and holding process step by step." },
    ],
    risk: "Unlisted shares carry high risk, low liquidity and possible lock-in periods. A listing is never guaranteed.",
  },
  live: {
    slug: "live-trading", icon: "live",
    lede: "Sit in on live sessions while experienced traders read the market, explain each setup and talk through every entry and exit.",
    helps: [
      { title: "Real market hours", body: "From the 09:15 open to the 15:30 close, the market as it actually moves." },
      { title: "Reasoning out loud", body: "Every setup explained as it happens: why now, why here, and what would prove it wrong." },
      { title: "Entries and exits", body: "Watch how positions are opened, managed and closed, including the losing ones." },
      { title: "Questions welcome", body: "Ask while it's happening. That's the point of learning live." },
    ],
    risk: "Live sessions are for learning. Nothing shown is a recommendation to buy or sell.",
  },
};

export const SERVICES = services
  .filter((s) => s.key !== "education")
  .map((s) => ({ ...s, ...SERVICE_EXTRA[s.key] }));
export type Service = (typeof SERVICES)[number];

export const HOW_WE_WORK = [
  { title: "Talk to us", body: "A conversation about where you are, what you want and what worries you." },
  { title: "Understand together", body: "Your goals, horizon and appetite for risk, written down plainly." },
  { title: "Options explained", body: "What we suggest, why, and what could go wrong, before you decide anything." },
  { title: "Review as you go", body: "We keep checking in as markets and your life change." },
];

/* ---------------------------------------------------------- announcement */
/** Change `id` whenever the message changes, so visitors who closed the old one see the new one. */
export const ANNOUNCEMENT = {
  id: "bad-tip-guide-2026-12",
  tag: "New guide",
  text: "Spot a bad tip before it costs you: the red flags behind most market frauds.",
  short: "Spot a bad tip before it costs you",
  href: "/learn/spot-a-bad-tip",
  cta: "Read the guide",
};
export const ANN_KEY = "berij-ann-closed";
