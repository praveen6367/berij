"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/theme";
import "@/styles/berij-markets.css";

/**
 * Indian indices and large caps, in the order they scroll past. BSE listings: TradingView
 * does not license NSE prices for its free widgets, so NSE symbols show no data.
 */
const SYMBOLS = [
  { proName: "BSE:SENSEX", title: "Sensex" },
  { proName: "BSE:BSE500", title: "BSE 500" },
  { proName: "BSE:RELIANCE", title: "Reliance" },
  { proName: "BSE:TCS", title: "TCS" },
  { proName: "BSE:HDFCBANK", title: "HDFC Bank" },
  { proName: "BSE:ICICIBANK", title: "ICICI Bank" },
  { proName: "BSE:INFY", title: "Infosys" },
  { proName: "BSE:SBIN", title: "SBI" },
  { proName: "BSE:BHARTIARTL", title: "Bharti Airtel" },
  { proName: "BSE:ITC", title: "ITC" },
  { proName: "BSE:LT", title: "L&T" },
  { proName: "BSE:HINDUNILVR", title: "HUL" },
  { proName: "BSE:KOTAKBANK", title: "Kotak Bank" },
  { proName: "BSE:AXISBANK", title: "Axis Bank" },
  { proName: "BSE:BAJFINANCE", title: "Bajaj Finance" },
  { proName: "BSE:MARUTI", title: "Maruti Suzuki" },
  { proName: "BSE:SUNPHARMA", title: "Sun Pharma" },
  { proName: "BSE:TITAN", title: "Titan" },
  { proName: "BSE:ASIANPAINT", title: "Asian Paints" },
  { proName: "BSE:WIPRO", title: "Wipro" },
  { proName: "BSE:ADANIENT", title: "Adani Enterprises" },
];

/**
 * TradingView's ticker tape: a marquee of Indian indices and stocks under the hero.
 * Rebuilt when the site theme changes so its colours follow light and dark mode.
 */
export function MarketTape() {
  const theme = useTheme();
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  // load after the page has settled, so the hero stays fast
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el || !ready) return;
    el.innerHTML = "";
    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    script.type = "text/javascript";
    script.innerHTML = JSON.stringify({
      symbols: SYMBOLS,
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "adaptive",
      colorTheme: theme,
      locale: "en",
    });
    el.append(widget, script);
    return () => {
      el.innerHTML = "";
    };
  }, [theme, ready]);

  return (
    <section className="bjm" aria-label="Indian market prices">
      <div className="bjm-tape">
        <div ref={box} className="tradingview-widget-container" />
      </div>
      <p className="bjm-note">
        Market data by{" "}
        <a href="https://www.tradingview.com/" target="_blank" rel="noopener nofollow">TradingView</a>
        . Prices may be delayed. For learning only, not a recommendation.
      </p>
    </section>
  );
}
