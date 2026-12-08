import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Bowlby_One_SC,
  Fraunces,
  Syne,
  Instrument_Serif,
  Bungee,
  Permanent_Marker,
} from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Navbar } from "@/components/sections/Navbar";
import { DragResetButton, DragRewardToast } from "@/components/ui/Draggable";
import { profileData } from "@/data/profile";

// Dynamically import client-only interactive overlays
const Cursor = dynamic(
  () => import("@/components/motion/Cursor").then((m) => m.Cursor),
  { ssr: false }
);

const IntroLoader = dynamic(
  () => import("@/components/motion/IntroLoader").then((m) => m.IntroLoader),
  { ssr: false }
);

// Body and UI headings: a grotesque with some character.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  axes: ["wdth", "opsz"],
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
  preload: true,
});

// One display face per section, each matched to what the section is.
// Hero: chunky poster lettering, like the stickers around it.
const bowlby = Bowlby_One_SC({ subsets: ["latin"], weight: "400", variable: "--font-poster", display: "swap" });
// About: a soft, slightly wonky serif for the personal story.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-story",
  display: "swap",
  preload: false,
});
// Projects: wide, engineered sans for the work gallery.
const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-gallery", display: "swap", preload: false });
// Experience: editorial serif, like a printed CV.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
  preload: false,
});
// Skills: signage lettering for the toolbox.
const bungee = Bungee({ subsets: ["latin"], weight: "400", variable: "--font-sign", display: "swap", preload: false });
// Contact: a handwritten sign-off.
const marker = Permanent_Marker({ subsets: ["latin"], weight: "400", variable: "--font-marker", display: "swap", preload: false });

const fontVariables = [
  bricolage.variable,
  jetbrainsMono.variable,
  bowlby.variable,
  fraunces.variable,
  syne.variable,
  instrumentSerif.variable,
  bungee.variable,
  marker.variable,
].join(" ");

export const metadata: Metadata = {
  metadataBase: new URL("https://sanketkumar.dev"),
  title: {
    default: "Sanket Kumar | Full-Stack Developer",
    template: "%s | Sanket Kumar",
  },
  description:
    "Sanket Kumar is a final-year CSE student at BPIT, Delhi (9.05 CGPA) building full-stack and AI-powered web apps with React, Next.js, Node.js, PostgreSQL, MongoDB, and Redis. 400+ DSA problems solved.",
  applicationName: "Sanket Kumar Portfolio",
  keywords: [
    "Sanket Kumar",
    "Full-Stack Developer",
    "Software Engineer",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "BullMQ",
    "Redis",
    "Delhi",
    "Portfolio",
    "MERN",
    "BPIT",
  ],
  authors: [{ name: "Sanket Kumar", url: "https://sanketkumar.dev" }],
  creator: "Sanket Kumar",
  publisher: "Sanket Kumar",
  alternates: {
    canonical: "https://sanketkumar.dev",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sanketkumar.dev",
    title: "Sanket Kumar | Full-Stack Developer",
    description:
      "Full-stack developer and final-year CSE student. MERN e-commerce, BullMQ job queues, LLM resume analysis, and ML forecasting. 9.05 CGPA | 400+ DSA.",
    siteName: "Sanket Kumar Portfolio",
    // Image comes from app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanket Kumar | Full-Stack Developer",
    description:
      "Full-stack developer and final-year CSE student. MERN e-commerce, BullMQ job queues, LLM resume analysis, and ML forecasting. 9.05 CGPA | 400+ DSA.",
    // X falls back to the og:image from app/opengraph-image.tsx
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#DCC9AE",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sanket Kumar",
  givenName: "Sanket",
  familyName: "Kumar",
  url: "https://sanketkumar.dev",
  image: "https://sanketkumar.dev/profile.jpg",
  jobTitle: "Full-Stack Developer",
  email: "mailto:0sanket0kumar@gmail.com",
  gender: "Male",
  nationality: "Indian",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Bhagwan Parshuram Institute of Technology",
    url: "http://www.bpitindia.com/",
  },
  sameAs: [
    profileData.socials.github,
    profileData.socials.linkedin,
    profileData.socials.leetcode,
  ],
  knowsAbout: [
    "Full-Stack Web Development",
    "Job Queues & Background Processing",
    "Next.js & React",
    "Node.js & Express",
    "BullMQ & Redis",
    "PostgreSQL & Prisma",
    "Machine Learning",
    "Algorithms & Data Structures",
  ],
  description:
    "Sanket Kumar is a final-year CSE student at BPIT, Delhi (9.05 CGPA) building full-stack and AI-powered web apps with React, Next.js, Node.js, PostgreSQL, MongoDB, and Redis. 400+ DSA problems solved.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Apply the saved motion preference before first paint, so animations never flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("motion-preference")==="reduced")document.documentElement.dataset.motion="reduced"}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${fontVariables} font-sans bg-[#DCC9AE] text-[#2B1E16] antialiased selection:bg-primary/30 selection:text-white`}
      >
        {/* Skip to main content accessibility link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[100000] px-4 py-2.5 rounded-lg bg-primary text-[#1E1611] font-mono text-xs font-bold shadow-glow outline-none ring-2 ring-white transition-all"
        >
          Skip to main content
        </a>

        {/* Faint Grid Background */}
        <div className="fixed inset-0 bg-grid-pattern pointer-events-none -z-10" />

        {/* Smooth Scroll Lenis Provider */}
        <SmoothScroll>
          {/* Custom Cursor (hidden on touch, dynamic client only) */}
          <Cursor />

          {/* Intro 0-100 Loader (once per session, dynamic client only) */}
          <IntroLoader />

          {/* Glassmorphism Navbar with scroll spy & hide/show */}
          <Navbar />
          <DragResetButton />
          <DragRewardToast />

          {/* Content with main-content target */}
          <main id="main-content" tabIndex={-1} className="relative z-10 flex min-h-screen flex-col outline-none">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
