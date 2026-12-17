import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SIBO Protocol Guide — 73-Page Educational PDF",
  description:
    "A 73-page educational PDF guide covering SIBO gas patterns, root-cause concepts, meal timing, food reintroduction concepts, and symptom tracking to discuss with a healthcare provider.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Script id="reddit-pixel" strategy="afterInteractive">
          {`
            (function (w, d) {
              if (w.rdt) return;
              var p = (w.rdt = function () {
                p.sendEvent ? p.sendEvent.apply(p, arguments) : p.callQueue.push(arguments);
              });
              p.callQueue = [];
              if (!d.querySelector('script[src="https://www.redditstatic.com/ads/pixel.js"]')) {
                var t = d.createElement("script");
                t.src = "https://www.redditstatic.com/ads/pixel.js";
                t.async = true;
                var s = d.getElementsByTagName("script")[0];
                s.parentNode.insertBefore(t, s);
              }
              p("init", "a2_k78gf7fbkfxz");
              p("track", "PageVisit");
            })(window, document);
          `}
        </Script>
      </body>
    </html>
  );
}
