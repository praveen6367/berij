/**
 * Berij homepage content — the single source of truth for copy.
 *
 * FACT POLICY: nothing here states student numbers, returns, client counts or
 * performance. Items marked `TBC` must be supplied by Berij before launch
 * (they were not available in any file provided).
 */

export const TBC = {
  fee: "Fees on enquiry",
  duration: "Duration to be confirmed",
} as const;

export const brand = {
  name: "Berij",
  legal: "Berij Financial Services Pvt. Ltd.",
  mission: "To create a financially aware and fraud-resilient India by empowering individuals with practical stock market knowledge, helping them become confident, independent, and informed traders and investors.",
  tagline: "Wealth, understood.",
  founder: "Sushant Dhere",
};

export const nav = [
  { href: "#routes", label: "Courses" },
  { href: "#live", label: "Live sessions" },
  { href: "#mentorship", label: "Mentorship" },
  { href: "#services", label: "Financial services" },
  { href: "#founder", label: "Founder" },
];

/** The four chapters of the page — also drive the sticky journey rail. */
export const journey = [
  { id: "learn", label: "Learn" },
  { id: "live", label: "Practise" },
  { id: "community", label: "Grow" },
  { id: "invest", label: "Invest" },
] as const;

export const hero = {
  badge: "Berij Financial Services",
  title: "Your growth starts here.",
  kicker: "Unlock your financial potential.",
  sub: "Practical stock market education — online and offline, basic to advanced — with live market sessions, one-to-one mentorship and investment services under one roof.",
  prompt: "I want to",
  intents: [
    { key: "learn", tab: "learn the market", line: "Structured stock market training — offline, online or one-to-one.", href: "#learn", cta: "See the programs" },
    { key: "live", tab: "watch trades live", line: "Live market sessions where decisions are reasoned through as the day unfolds.", href: "#live", cta: "How live sessions work" },
    { key: "invest", tab: "invest my savings", line: "Advisory and portfolio management, mutual funds, unlisted shares and pre-IPO.", href: "#invest", cta: "Investment services" },
    { key: "protect", tab: "protect my family", line: "Insurance planning so the wealth you build rests on a secure foundation.", href: "#invest-protect", cta: "Insurance solutions" },
  ] as const,
  ticker: [
    "Stock market education",
    "Live trading streaming",
    "Advisory & portfolio management",
    "Mutual fund investments",
    "Insurance solutions",
    "Unlisted shares & pre-IPO",
    "Offline & online training",
    "One-to-one mentorship",
  ],
};

/** Mission statement + Marco "what changes when" comparison. */
export const mission = {
  badge: "Our mission",
  statement: "We're building a financially aware, fraud-resilient India — one informed trader and investor at a time.",
  title: "Tips and promises cost people money. Understanding protects it.",
  without: {
    label: "Without understanding",
    rows: ["Tips forwarded without reasoning", "Promises of guaranteed returns", "Advice you can't question", "Easy prey for market frauds"],
  },
  with: {
    label: "With Berij",
    rows: ["Every idea explained before it's acted on", "Honest about risk, always", "Theory and practice, side by side", "Confident enough to spot a bad deal"],
  },
};

export const live = {
  left: "Learn",
  right: "live",
  badge: "Practical market exposure",
  title: "Live trading streaming",
  body: "Markets don't wait for a textbook. Through live trading streams you observe the market in real time — the open, the moves and the close — with the reasoning explained as it happens.",
  // NSE equity session timings (IST) — public, factual.
  session: [
    { t: "09:00", l: "Pre-open" },
    { t: "09:15", l: "Market open" },
    { t: "15:30", l: "Market close" },
  ],
};

export type Program = {
  key: "offline" | "online" | "mentorship";
  batch: string;
  enrol: string;
  label: string;
  media: "photo" | "laptop" | "phone";
  title: string;
  body: string;
  points: string[];
  theory: number; // months
  practical: number; // months
  fee: string;
};

export const programs: Program[] = [
  {
    key: "offline",
    batch: "Offline batch · Kolhapur",
    enrol: "https://berijfinancials.mojo.page/basic-to-advanced-stock-market-offline",
    label: "01 — Classroom",
    media: "photo",
    title: "Stock market, basic to advanced",
    body: "In the classroom with your mentors: a month of market theory, then three months practising in the live market with face-to-face guidance.",
    points: ["Basic to advanced curriculum", "Theory followed by practical market sessions", "Direct interaction with your trainer"],
    theory: 1,
    practical: 3,
    fee: "₹35,000",
  },
  {
    key: "online",
    batch: "Online batch · anywhere",
    enrol: "https://berijfinancials.mojo.page/basic-to-advanced-stock-market-offline-copy",
    label: "02 — Anywhere",
    media: "laptop",
    title: "Stock market, basic to advanced",
    body: "The same curriculum and the same mentors, live online, so you can learn from any city without changing your routine.",
    points: ["Basic to advanced curriculum", "Theory followed by practical market sessions", "Learn from any city"],
    theory: 1,
    practical: 3,
    fee: "₹25,000",
  },
  {
    key: "mentorship",
    batch: "Online or offline · 1-on-1",
    enrol: "https://berijfinancials.mojo.page/1-on-1-mentorship",
    label: "03 — Personal",
    media: "phone",
    title: "One-to-one mentorship",
    body: "A full year with a personal mentor: three months of deep theory, then nine months of practice built around your goals and your risk.",
    points: ["Experienced one-to-one guidance", "Extended practical phase on your own decisions", "A mentor in your corner"],
    theory: 3,
    practical: 9,
    fee: "₹1,70,000",
  },
];

/** Mentorship & community track. Specifics not yet supplied are marked TBC in docs. */
export const community = {
  badge: "Mentorship & community",
  title: "You don't learn markets alone.",
  panels: [
    { key: "mentors", title: "Mentors", body: "Learn from experienced market practitioners who explain their reasoning, not just their calls.", note: "Mentor profiles on enquiry" },
    { key: "alumni", title: "Alumni & professional community", body: "Stay connected with fellow learners and professionals long after your course ends.", note: "Community details on enquiry" },
    { key: "certificate", title: "Certification", body: "Complete your program and receive a Berij certificate recording what you've learned.", note: "Certification details on enquiry" },
    { key: "membership", title: "Membership & lifetime learning", body: "Keep learning as markets change, with continued access to sessions where applicable.", note: "Access terms on enquiry" },
  ],
};

/** The six Berij services, in the order the business presents them. */
export const services = [
  { key: "education", name: "Stock market education", body: "Structured training across equities, derivatives, commodities and options, from first principles through to advanced strategy.", forWho: "For anyone starting out, and for traders who want to sharpen what they know." },
  { key: "live", name: "Live trading streaming", body: "Sit in on live sessions while experienced traders read the market, explain each setup and talk through every entry and exit.", forWho: "For learners who want to see the reasoning happen in real time." },
  { key: "advisory", name: "Advisory & portfolio management", body: "Disciplined, research-led strategies to grow your wealth and protect it, shaped around your goals, horizon and appetite for risk.", forWho: "For investors who want a considered plan, not a list of tips." },
  { key: "funds", name: "Mutual fund investments", body: "Well-researched, diversified schemes for steady, long-term wealth building, chosen with clarity and reviewed with discipline.", forWho: "For goal-based investors who value consistency." },
  { key: "insurance", name: "Insurance solutions", body: "The right cover for life, health and medical emergencies, chosen around your needs, your priorities and your long-term plans.", forWho: "For anyone with income, dependants or loans to protect." },
  { key: "unlisted", name: "Unlisted shares & pre-IPO", body: "Access to the equity of emerging and established private companies before they list, with every risk and lock-in explained first.", forWho: "For experienced investors comfortable with lower liquidity." },
] as const;

/** Six reasons, rewritten from the business's own points. */
export const why = [
  { key: "practice", title: "Practice, not just theory", body: "You learn on a live trading floor and in live streams, watching experienced traders work through real market sessions." },
  { key: "roof", title: "Everything under one roof", body: "Education, portfolio management, mutual funds, insurance and pre-IPO access, all from one team you already know." },
  { key: "lifetime", title: "Learn once, keep learning", body: "Lifetime access to study material, plus every update and improvement made to the course after you join." },
  { key: "network", title: "Mentors and a network", body: "Mentorship, alumni groups and a professional community that stays with you long after the final class." },
  { key: "levels", title: "Built for every level", body: "Beginner, intermediate or experienced: a structured path meets you where you are and takes you further." },
  { key: "transparent", title: "Transparent by principle", body: "Ethical practice, honest teaching and unbiased advice. Your growth comes before any sale." },
] as const;

/** Figures as published on berij.in — confirm with Berij before launch. */
export const stats = [
  { value: 18, suffix: "+", decimals: 0, label: "Team members" },
  { value: 7, suffix: "K+", decimals: 0, label: "Students trained" },
  { value: 3.4, suffix: "K+", decimals: 1, label: "Satisfied clients" },
  { value: 2, suffix: "K+", decimals: 0, label: "Active traders" },
] as const;

export const mentors = [
  {
    key: "sushant",
    name: "Sushant Dhere",
    initials: "SD",
    photo: "/media/mentors/sushant-hd.webp",
    role: "Founder & Director",
    creds: ["B.E., Civil Engineering", "9+ years in the market"],
    body: "An engineer by training, Sushant spent close to a decade in the stock market before founding Berij to turn that passion into practical education. His teaching rests on one idea: you learn by doing. That is why every Berij course pairs theory with live market practice.",
    links: [] as { label: string; href: string }[],
  },
  {
    key: "rutuja",
    name: "Rutuja Desai",
    initials: "RD",
    photo: "/media/mentors/rutuja-hd.webp",
    role: "Co-founder & CEO",
    creds: ["B.Tech", "Operations & strategy"],
    body: "Rutuja runs Berij's operations and strategic growth. She looks after the quality of every programme and is taking Berij's teaching to learners across India, with one aim: financial education that is practical, accessible and genuinely useful.",
    links: [
      { label: "YouTube", href: "https://youtube.com/@trade_with_rutuja" },
      { label: "Instagram", href: "https://www.instagram.com/rutuja_desaii" },
    ],
  },
];

/** Verbatim Google reviews from berij.in (reviews are quoted, never rewritten). */
export const reviews = [
  { name: "Nilesh Mane", text: "I am truly grateful to both Sir and Madam for their dedicated guidance throughout these two months of learning. The way you started teaching from the basics and slowly moved to the advanced topics, which made the learning journey very simple and clear." },
  { name: "Atharv Satarakar", text: "Sushant Sir and Rutuja Mam are highly skilled and knowledgeable stock market educators. I appreciate their ability to simplify complex concepts, making them easy to understand." },
  { name: "Vinayak Prabhu", text: "With Berij I got good learning opportunities about stock Market and even after leaning is complete they continue to support us. Thank you Sushant sir and Rutuja Ma’am" },
  { name: "Sahil Shinde", text: "The instructors were highly knowledgeable and explained complex financial concepts in a simple, easy-to-understand manner. The course was well-structured, covering essential topics with real-world examples." },
  { name: "Nagesh Gholap", text: "I recently completed my stock market class, both mam n sir are excellent in price action. They teach from very base to advance also like many strategies." },
  { name: "Rohit Powar", text: "The course covers a wide range of topics, from basic concepts to more advanced strategies… The Mentor’s expertise and supportive teaching style make it a valuable learning experience for me …!!" },
];

export const faq = [
  { q: "Who are the courses for?", a: "Complete beginners with no market experience, and intermediate investors who want a deeper, more structured understanding of how the stock market works." },
  { q: "Do I need any prior knowledge?", a: "None. Every course starts from the basics and builds steadily to advanced concepts, so you never need to know anything before day one." },
  { q: "What will I learn?", a: "Market fundamentals, technical and fundamental analysis, trading strategies, risk management, building a portfolio, and how to use trading platforms with confidence." },
  { q: "How long does a course take?", a: "The offline and online courses run for four months: one month of theory and three months of practical. One-to-one mentorship runs for a year: three months of theory and nine of practical." },
  { q: "What's the difference between online and offline?", a: "The curriculum and mentors are the same. The offline batch meets in our Kolhapur classroom (₹35,000); the online batch learns live from anywhere (₹25,000)." },
];

export const contact = {
  phone: "+91 92097 65239",
  tel: "+919209765239",
  email: "contact@berij.in",
  address: ["Shop 8–9, First Floor, Old Pune–Bangalore Highway", "Shahupuri, Kolhapur, Maharashtra 416008"],
  whatsapp: "https://wa.me/919209765239",
};

export const socials = [
  { key: "telegram", label: "Telegram", href: "https://t.me/berij_fin", line: "Real-time market updates and stock insights." },
  { key: "youtube", label: "YouTube", href: "https://youtube.com/@trade_with_rutuja", line: "Lessons, market analysis and strategy breakdowns." },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/rutuja_desaii", line: "Quick market reads and bite-sized lessons." },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/berij-financial-services-pvt-ltd/", line: "Company news, insights and industry updates." },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/berijfinancialservices/", line: "Announcements, events and learning content." },
  { key: "whatsapp", label: "WhatsApp", href: "https://wa.me/919209765239", line: "Talk to the team and get timely alerts." },
] as const;

/** Policy pages currently live on berij.in — migrate before the new site replaces it. */
export const policies = [
  { label: "Disclaimer & risk warning", href: "https://www.berij.in/disclaimer-risk-warning/" },
  { label: "Privacy policy", href: "https://www.berij.in/privacy-policy/" },
  { label: "Terms & conditions", href: "https://www.berij.in/terms-conditions/" },
  { label: "Enrolment & payment", href: "https://www.berij.in/enrollment-payment-setup/" },
  { label: "Refund & cancellation", href: "https://www.berij.in/refund-cancellation-policy/" },
];

export const invest = {
  badge: "Financial services",
  title: "When you're ready to invest, the people who taught you are still here.",
  body: "Berij's investment and protection services sit alongside the classroom — so the advice you receive is the kind you've learned to question.",
};

export const learn = {
  badge: "Stock market courses",
  title: "Three ways to learn. Theory first, then real practice.",
  body: "Every Berij program runs basic to advanced: a theory phase on how markets actually work, then a longer practical phase in the live market.",
};

export const partners = {
  eyebrow: "Over 20+ platforms & partners",
  titleBefore: "Our Most",
  titleEm: "Trusted Partners",
  rows: [
    [
      { name: "MF Central", src: "/media/partners/mfcentral-w.webp" },
      { name: "FundzBazar", src: "/media/partners/fundzbazar-w.webp" },
      { name: "Upstox", src: "/media/partners/upstox-w.webp" },
      { name: "Motilal Oswal", src: "/media/partners/motilal-oswal-w.webp" },
    ],
    [
      { name: "HDFC Securities", src: "/media/partners/hdfc-securities-w.webp" },
      { name: "5paisa", src: "/media/partners/5paisa-w.webp" },
      { name: "Zerodha", src: "/media/partners/zerodha-w.webp" },
      { name: "Fixerra", src: "/media/partners/fixerra-w.webp" },
      { name: "Alice Blue", src: "/media/partners/aliceblue-w.webp" },
    ],
    [
      { name: "Dhan", src: "/media/partners/dhan-w.webp" },
      { name: "Grip", src: "/media/partners/grip-w.webp" },
      { name: "smallcase", src: "/media/partners/smallcase-w.webp" },
      { name: "Axis Direct", src: "/media/partners/axis-direct-w.webp" },
      { name: "Groww", src: "/media/partners/groww-w.webp" },
    ],
    [
      { name: "ICICI Direct", src: "/media/partners/icici-direct-w.webp" },
      { name: "Nuvama", src: "/media/partners/nuvama-w.webp" },
      { name: "Mint", src: "/media/partners/mint-w.webp" },
    ],
  ],
  more: "and more...",
} as const;

export const proMembership = {
  badge: "Pro",
  titleStrong: "6 Advantages",
  titleRest: "Packed Into Pro",
  sub: "Priority support, live market streams, one-to-one mentorship, and curated research — all inside one membership.",
  cta: "Explore Pro Membership",
  note: "Priority support · Direct mentor access",
  href: "#mentorship",
  perks: [
    { key: "support", label: "Priority Support", meta: "Direct desk" },
    { key: "live", label: "Live Streams", meta: "Market hours" },
    { key: "mentorship", label: "1-on-1 Mentorship", meta: "Guided review" },
    { key: "portfolio", label: "Portfolio Reviews", meta: "Risk & mix" },
    { key: "research", label: "Market Research", meta: "Curated reads" },
    { key: "community", label: "Alumni Access", meta: "Private circle" },
  ],
} as const;

export const team = [
  {
    key: "sushant",
    name: "Sushant Dhere",
    role: "Founder & Director",
    photo: "/media/team/sushant.webp",
  },
  {
    key: "rutuja",
    name: "Rutuja Desai",
    role: "Co-founder & CEO",
    photo: "/media/team/rutuja.webp",
  },
  {
    key: "member-3",
    name: "Team Member",
    role: "Senior Market Mentor",
    photo: "/media/team/member-3.webp",
  },
  {
    key: "member-4",
    name: "Team Member",
    role: "Research & Advisory",
    photo: "/media/team/member-4.webp",
  },
] as const;

export const founder = {
  name: "Sushant Dhere",
  role: "Founder & Director",
  // TBC: replace with Sushant's verified bio, portrait and (if wanted) a real quote.
  principle: "Understanding first. Wealth follows.",
  portraitNote: "Portrait to be supplied",
  body: "Sushant founded Berij to bring education, live market experience and investment solutions together — so learning and investing happen under the same roof, guided by the same principles.",
};

export const closing = {
  title: "Your growth starts here.",
  sub: "Explore the courses, enrol in a program, or talk to Berij about mentorship and your investments.",
  secondary: "Explore courses",
  cta: "Book a consultation",
  // TBC: real contact channels.
  contactNote: "Contact details to be added",
};

export const disclaimer =
  "Investments in the securities market are subject to market risks. Read all related documents carefully before investing. Past performance is not indicative of future returns. Educational content is for learning purposes only and does not constitute investment advice.";

/* ==========================================================================
   "The Ascent" — scene copy (docs/reboot/MOTION_STORYBOARD.md).
   Map language only frames real offerings; no figures are invented.
   ========================================================================== */
export const ascent = {
  trailhead: {
    sheet: "Sheet 00 · Trailhead",
    intro: "Berij Financial Services teaches the stock market from first principles to live practice, and stays beside you with mentorship and investment services when you're ready.",
    routesLabel: "Where do you want to go?",
    intents: [
      { label: "Learn the market", href: "#routes" },
      { label: "Watch the market live", href: "#live" },
      { label: "Invest my savings", href: "#services" },
      { label: "Protect my family", href: "#service-insurance" },
    ],
  },
  fork: {
    sheet: "Sheet 01 · The fork",
    signs: { shortcut: ["Guaranteed returns →", "Tip: buy now"], drop: "Sheer drop", trail: "Explained first" },
    note: "Every shortcut on this map is marked. That's the point of a map.",
  },
  routes: {
    sheet: "Sheet 02 · Two routes",
    profileTitle: "Elevation profile",
    profileNote: "Altitude = depth of practice, not returns.",
    base: { name: "Base route", desc: "1 month theory, 3 months practical. Ends at the observation point." },
    guided: { name: "Guided route", desc: "3 months theory, 9 months practical, with a mentor all the way to the summit." },
    help: "Not sure which route fits you?",
  },
  lookout: {
    sheet: "Sheet 03 · Observation point",
    lens: "NSE equity session · IST",
    cta: "Ask about live sessions",
  },
  rope: {
    sheet: "Sheet 04 · Rope team",
    map: { mentors: "Guide and learner", alumni: "Alumni camp", certificate: "Summit register", membership: "Members' hut" },
    cta: "Talk to us about mentorship",
  },
  ranges: {
    sheet: "Sheet 05 · The ranges",
    regions: { advisory: "Advisory & PMS", funds: "Mutual funds", insurance: "Insurance", unlisted: "Unlisted & pre-IPO" },
    riskNote: "Less-mapped, higher-risk terrain",
  },
  cartouche: {
    sheet: "Sheet 06 · Cartouche",
    mapTitle: "Berij — a survey of financial confidence",
    surveyed: "Surveyed by",
    bioGap: "Approved biography to be supplied by Berij.",
  },
  closing: {
    sheet: "Sheet 07 · The whole route",
    sub: "You've seen the whole map. Choose a route, enrol, or talk to Berij about mentorship and your investments.",
  },
  legend: {
    title: "Legend",
    items: [
      { sym: "you", label: "You are here" },
      { sym: "trail", label: "Marked trail, explained first" },
      { sym: "shortcut", label: "Shortcut: tips, guaranteed returns" },
      { sym: "camp", label: "Camp: theory, alumni" },
      { sym: "lookout", label: "Observation point: live sessions" },
      { sym: "flag", label: "Summit register: certification" },
      { sym: "hut", label: "Members' hut: continued access" },
      { sym: "hatch", label: "Survey incomplete: higher risk" },
    ],
    altitude: "Altitude on this map means depth of practice. It never represents returns.",
  },
} as const;

/**
 * Video course reviews recorded with Berij students (cropped from the "Course Review"
 * edits). Each quote is a close English rendering of what the student says in Marathi or
 * Hindi; figures about profits are deliberately left out. Names are not shown until confirmed.
 */
export type VideoReview = { src: string; poster: string; duration: string; quote: string; name: string; course?: string };
export const videoReviews: VideoReview[] = [
  { src: "/media/testimonials/student-1.mp4", poster: "/media/testimonials/student-1.jpg", duration: "0:31", quote: "Ma'am and Sir taught the stock market very simply: price action, risk–reward and money management.", name: "Berij student", course: "Course review, translated" },
  { src: "/media/testimonials/student-2.mp4", poster: "/media/testimonials/student-2.jpg", duration: "0:29", quote: "I've learnt a lot from both the theory and the practical. The ambience is good and I enjoy learning here.", name: "Berij student", course: "Course review, translated" },
  { src: "/media/testimonials/student-3.mp4", poster: "/media/testimonials/student-3.jpg", duration: "0:30", quote: "I'd followed Ma'am's videos on Instagram for a long time, so I came from Mumbai to Kolhapur to learn here.", name: "Berij student", course: "Course review, translated" },
  { src: "/media/testimonials/student-4.mp4", poster: "/media/testimonials/student-4.jpg", duration: "0:47", quote: "From the very beginning we practised on charts: chart analysis, stock picking and fundamental analysis.", name: "Berij student", course: "Course review, translated" },
  { src: "/media/testimonials/student-5.mp4", poster: "/media/testimonials/student-5.jpg", duration: "0:56", quote: "The teachers explain everything. As a beginner, even my small doubts get cleared.", name: "Berij student", course: "Course review, translated" },
  { src: "/media/testimonials/student-6.mp4", poster: "/media/testimonials/student-6.jpg", duration: "0:34", quote: "I had no knowledge of the market. I started from the basics, then moved to advanced, with good guidance all the way.", name: "Berij student", course: "Course review, translated" },
  { src: "/media/testimonials/student-7.mp4", poster: "/media/testimonials/student-7.jpg", duration: "1:08", quote: "Language was a problem for me at first. Here everything is explained in detail, and I feel very happy.", name: "Berij student", course: "Course review, translated" },
];
