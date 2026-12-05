import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { PROFILE } from "./(site)/content";

// Fonts are self-hosted (woff2 committed under app/fonts) and loaded with
// next/font/local, so `next build` never fetches from Google at build time -
// a transient font fetch can no longer break a deploy. Fraunces is the variable
// serif for display headlines (roman + italic, weight axis 400-700); Poppins is
// the geometric sans (static 400/500/600/700) for nav, labels, buttons and body.
const display = localFont({
  src: [
    { path: "./fonts/Fraunces-latin-normal.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/Fraunces-latin-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const sans = localFont({
  src: [
    { path: "./fonts/Poppins-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-latin-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-latin-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Poppins-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} · ${PROFILE.tagline}`,
  description: PROFILE.headline,
};

// Applies the saved (or system) theme to <html data-theme> before first paint,
// so there is no flash of the wrong mode. Runs ahead of React hydration.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
