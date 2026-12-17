import type { Metadata, Viewport } from "next";
import { Epilogue } from "next/font/google";
import { Footer, Header } from "@/components/Chrome";
import { SITE } from "@/content/site";
import "./globals.css";

/** Opt-in GA4: set NEXT_PUBLIC_GA_MEASUREMENT_ID (G-XXXXXXX) at build time; unset = no analytics script at all. */
const GA_ID = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "") ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID : null;

const epilogue = Epilogue({ subsets: ["latin"], display: "swap", variable: "--font-epilogue" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: "Zecadd Solutions",
  authors: [{ name: "Zecadd", url: SITE.flagship }],
  robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#dfdedb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={epilogue.variable}>
      <head><link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" /></head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {/* data-zk-keep: survives scripts/postbuild.mjs, which strips every other client script */}
        {GA_ID ? <script src="/zk-analytics.js" data-ga={GA_ID} data-zk-keep="" defer /> : null}
      </body>
    </html>
  );
}
