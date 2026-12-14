import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";

import "../index.css";
import Header from "@/components/header";
import Providers from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";

const openSans = localFont({
  src: [
    { path: "./fonts/OpenSans-Regular.woff2", weight: "400" },
    { path: "./fonts/OpenSans-Bold.woff2", weight: "700" },
    {
      path: "./fonts/OpenSans-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  fallback: ["Arial", "sans-serif"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://simera-trace.com"),
  title: {
    default: "Simera Trace | Graphene treatments for industrial equipment",
    template: "%s | Simera Trace",
  },
  description:
    "Thermal-XR coatings for HVAC and refrigeration, and graphene lubrication for diesel fleets in Africa and the Middle East.",
  icons: { icon: "/simera/icon.png" },
  openGraph: {
    type: "website",
    siteName: "Simera Trace",
    images: [
      {
        url: "/simera/share.jpg",
        width: 1200,
        height: 630,
        alt: "Simera Trace graphene lattice",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/simera/share.jpg"] },
  other: { "page-type": "product", "site-kind": "tech" },
};

export const viewport: Viewport = { themeColor: "#1d404f" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-type="product"
      data-radius="soft"
      data-buttons="pill"
      data-motion="on"
      suppressHydrationWarning
    >
      <head>
        <link href="/assets/motion/motion.css" rel="stylesheet" />
      </head>
      <body className={`${openSans.variable} antialiased`}>
        <Script id="hero-entrance" strategy="beforeInteractive">
          {`document.documentElement.classList.add('m-enter'); setTimeout(() => document.documentElement.classList.add('m-enter-done'), 700);`}
        </Script>
        <Script
          src="/assets/motion/motion.js"
          strategy="afterInteractive"
          type="module"
        />
        <Providers>
          <Header />
          {children}
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
