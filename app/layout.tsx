import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ChatMount } from "@/components/chat/chat-mount";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { SITE } from "@/content/site";

const display = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--font-display",
});

const body = localFont({
  src: "./fonts/source-sans-3-latin.woff2",
  weight: "200 900",
  variable: "--font-sans",
});

const mono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  weight: "100 900",
  variable: "--font-mono",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s | Arjun Varma",
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  keywords: [
    "Arjun Varma",
    "Data Scientist",
    "Machine Learning Engineer",
    "Columbia University",
    "Novo Nordisk",
    "Experimentation",
    "Propensity Scoring",
    "Agentic AI",
    "RAG",
    "LLM",
    "Evals",
    "Python",
    "PySpark",
  ],
  authors: [{ name: SITE.name, url: SITE.linkedin }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.name,
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className="bg-surface font-sans text-ink antialiased">
        <SmoothScroll>
          <Nav />
          {children}
          <Footer />
        </SmoothScroll>
        <ChatMount />
        <Analytics />
      </body>
    </html>
  );
}
