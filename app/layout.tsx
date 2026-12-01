import type { Metadata } from "next";
import profile from "@/data/profile.json";
import { DM_Serif_Display, DM_Sans, DM_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PageTransition } from "@/components/PageTransition";
import { Nav } from "@/components/Nav";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const dmSerifDisplay = DM_Serif_Display({
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif-display",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  weight: ["400", "600"],
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = "Carl Thomas | Design Leader, AI & Developer Experience";
const siteDescription = `${profile.title} at ${profile.employer}, based in the ${profile.location}. Designing AI-native software development experiences and turning complex technology into human agency.`;

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: new URL("https://www.carlthomasiv.com"),
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://www.carlthomasiv.com",
    siteName: profile.name,
    images: [{ url: "/images/headshot.jpg", alt: profile.name }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/headshot.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSerifDisplay.variable} ${dmSans.variable} ${dmMono.variable} ${caveat.variable}`}
      >
        <ThemeProvider>
          <Nav />
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
