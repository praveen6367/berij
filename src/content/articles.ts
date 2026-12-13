/**
 * Learn: short, original, general-education articles. No tips, no recommendations,
 * no performance claims. Facts are general (NSE trading hours, how SIPs work).
 */
export type Block = { h?: string; p?: string; list?: string[]; note?: string };
export type Article = { slug: string; icon: import("./site").IconKey; tag: "Basics" | "Risk" | "Investing" | "Safety"; title: string; /** short page-header headline: [plain, accent] */ hero: [string, string]; dek: string; mins: number; body: Block[] };

export const ARTICLES: Article[] = [
  {
    slug: "spot-a-bad-tip",
    hero: ["Spot a bad tip", "before it costs you."],
    icon: "help",
    tag: "Safety",
    title: "How to spot a bad stock tip before it costs you",
    dek: "Most market frauds follow the same script. Once you know the red flags, they're hard to miss.",
    mins: 6,
    body: [
      { h: "Why tips spread", p: "A tip feels like a shortcut: someone else has done the work, and all you have to do is act fast. That feeling is exactly what bad tips are built to exploit. The person sending it rarely carries any of the risk." },
      { h: "The red flags", list: [
        "A promise of guaranteed or fixed returns. No honest market participant can promise that.",
        "Pressure to act now, before the price “runs away”.",
        "No reasoning, or reasoning you're told not to question.",
        "Requests to move money to a personal account or an unfamiliar app.",
        "Screenshots of profits with no way to verify them.",
        "Anonymous groups that suddenly add you and start posting “calls”.",
      ] },
      { note: "If someone guarantees a return, treat it as a warning, not an offer." },
      { h: "What to do instead", p: "Ask why. What does the business do, what has changed, and what would prove the idea wrong? If you can't get answers, you don't have an idea; you have a rumour. Check that anyone offering investment advice is properly registered, never share OTPs or passwords, and never pay into personal accounts." },
      { h: "Why understanding is the real protection", p: "When you know how prices move and how risk works, a too-good-to-be-true message stops looking like an opportunity. That's the point of learning the market properly: you become hard to fool." },
    ],
  },
  {
    slug: "how-the-market-works",
    hero: ["How the market", "really works."],
    icon: "class",
    tag: "Basics",
    title: "How the stock market actually works, in plain language",
    dek: "Exchanges, brokers, orders and prices: the moving parts behind every trade you'll ever make.",
    mins: 7,
    body: [
      { h: "What a share is", p: "A share is a small piece of ownership in a company. When a company lists on an exchange, its shares can be bought and sold by the public. The price at any moment is simply where buyers and sellers agree to trade." },
      { h: "Who's involved", list: [
        "Exchanges, such as NSE and BSE in India, where orders are matched.",
        "Brokers, who place orders on the exchange for you.",
        "Depositories, which hold your shares electronically in a demat account.",
        "The regulator, SEBI, which sets the rules for everyone above.",
      ] },
      { h: "A trading day", p: "On NSE's equity segment, a pre-open session starts at 9:00 a.m., normal trading runs from 9:15 a.m. to 3:30 p.m., and prices move throughout as new orders arrive." },
      { h: "Why prices move", p: "In the short run, prices move with orders: news, results, sentiment and large buyers or sellers. Over the long run, they tend to follow what the business earns. Knowing which of the two you're reacting to is one of the first skills a trader learns." },
      { note: "Learning the vocabulary is the first step. Practising it in the live market, with someone to explain what you're seeing, is where it sticks." },
    ],
  },
  {
    slug: "risk-before-returns",
    hero: ["Risk first,", "returns second."],
    icon: "shield",
    tag: "Risk",
    title: "Risk before returns: sizing a position you can live with",
    dek: "Before asking how much you could make, ask how much you could lose, and decide it in advance.",
    mins: 6,
    body: [
      { h: "Start with the loss", p: "Every trade can go wrong. The question isn't whether, but how much it costs when it does. Deciding that number before you enter is what keeps one bad trade from undoing months of good ones." },
      { h: "A simple rule", p: "Many traders cap the risk on any single trade at a small share of their capital, often 1 to 2 percent. With ₹1,00,000 and a 1 percent limit, the most you'd accept losing on one trade is ₹1,000." },
      { h: "Turning it into a quantity", p: "Your stop-loss sets the loss per share. Divide the rupee risk by that, and you have your position size. Risking ₹1,000 with a stop ₹20 below your entry means about 50 shares." },
      { note: "Try it with our position size calculator on the Tools page." },
      { h: "Why this matters", list: [
        "You size by risk, not by excitement.",
        "Losses stay small enough to recover from.",
        "You can be wrong often and still stay in the game.",
      ] },
    ],
  },
  {
    slug: "sip-vs-lumpsum",
    hero: ["SIP or lumpsum?", "How to choose."],
    icon: "pie",
    tag: "Investing",
    title: "SIP or lumpsum? How to think about investing in mutual funds",
    dek: "Two ways into the same funds. Which fits depends on your income, your nerves and your timeline.",
    mins: 5,
    body: [
      { h: "The two approaches", p: "A SIP (systematic investment plan) invests a fixed amount at regular intervals, usually monthly. A lumpsum puts a larger amount in at once. Both buy units of the same fund." },
      { h: "What a SIP does well", list: [
        "Fits a monthly salary.",
        "Buys more units when prices are low and fewer when they're high, which smooths your average cost.",
        "Builds a habit and takes timing decisions out of it.",
      ] },
      { h: "When a lumpsum makes sense", p: "If you already have a sum set aside and a long horizon, a lumpsum has more time in the market. The trade-off is that a fall soon after you invest feels larger." },
      { h: "What matters more than the method", p: "The fund's fit with your goal, its costs, how long you can stay invested, and whether you can keep going through a bad year. Mutual fund investments are subject to market risk, so returns are never fixed." },
      { note: "Our SIP and lumpsum calculators show how amounts could grow at a rate you choose. They're for illustration, not a forecast." },
    ],
  },
  {
    slug: "reading-a-candlestick",
    hero: ["Read a candle", "without jargon."],
    icon: "chart",
    tag: "Basics",
    title: "Reading a candlestick chart without the jargon",
    dek: "Four prices, one shape. What a candle tells you, and what it can't.",
    mins: 5,
    body: [
      { h: "Four prices in one shape", p: "Each candle covers a period, such as a day or five minutes. It shows where the price opened, closed, and the highest and lowest points it reached in between." },
      { list: [
        "The body runs from the open to the close.",
        "A green (or hollow) body means it closed higher than it opened; red means lower.",
        "The thin wicks show the high and the low.",
      ] },
      { h: "What it tells you", p: "A long body shows one side was firmly in control. Long wicks show prices were pushed away from an extreme. A run of candles shows the trend and its rhythm." },
      { h: "What it can't tell you", p: "A candle is a record of what happened, not a promise of what happens next. Patterns are probabilities at best, and they fail often. That's why risk management sits beside chart reading in every Berij course." },
    ],
  },
  {
    slug: "unlisted-shares-explained",
    hero: ["Unlisted shares,", "honestly."],
    icon: "rocket",
    tag: "Investing",
    title: "Unlisted shares and pre-IPO investing, explained honestly",
    dek: "Buying into a company before it lists can be interesting. It also comes with risks most people don't hear about.",
    mins: 6,
    body: [
      { h: "What they are", p: "Unlisted shares are shares of companies that aren't traded on a stock exchange. They change hands privately, often through intermediaries, at a price agreed between buyer and seller." },
      { h: "Why people consider them", p: "Some investors want exposure to a company before a possible listing, or to businesses that aren't on an exchange at all." },
      { h: "The risks, plainly", list: [
        "Low liquidity: there may be no buyer when you want to sell.",
        "Valuation is harder to judge without an open market price.",
        "Lock-in periods may apply after a listing.",
        "A listing may never happen, or may happen at a lower price.",
      ] },
      { note: "These investments suit experienced investors who can hold for long periods and afford to have money tied up." },
      { h: "Questions to ask first", p: "How will the shares be transferred and held? What lock-in applies? What happens if the company never lists? Any honest advisor will answer these before talking about upside." },
    ],
  },
];
