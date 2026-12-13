import { Geist, Geist_Mono, Sora } from "next/font/google";

/** The homepage's type: Sora for display, Geist for text, Geist Mono for labels. Shared by every page. */
const display = Sora({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-display" });
const text = Geist({ subsets: ["latin"], variable: "--font-text" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const fontVars = `${display.variable} ${text.variable} ${mono.variable}`;
