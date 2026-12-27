import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { SakuraPetals } from "@/components/SakuraPetals";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { portfolioData } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  fallback: ["Consolas", "Monaco", "monospace"],
});

const siteTitle = `${portfolioData.personal.name} (@${portfolioData.personal.handle}) — ${portfolioData.personal.headline}`;
const siteDescription = `${portfolioData.personal.name}'s portfolio: ${portfolioData.personal.headline} based in ${portfolioData.personal.location} (Wake Tech Dual Enrollment). Explore NDR & Encrypted Botnet Fingerprinting, CampusCompass AI, Scribblboard, MiteAI, certifications, and leadership.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://austinmirando.com"),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Austin Mirando",
    "austinhttps",
    "Cybersecurity",
    "Artificial Intelligence",
    "Network Detection and Response",
    "Wake Tech",
    "Eagle Scout",
    "Raleigh NC",
  ],
  openGraph: {
    type: "website",
    url: "https://austinmirando.com",
    siteName: portfolioData.personal.name,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌸</text></svg>",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioData.personal.name,
  alternateName: portfolioData.personal.handle,
  url: "https://austinmirando.com",
  email: portfolioData.personal.contactEmail,
  jobTitle: portfolioData.personal.headline,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Raleigh",
    addressRegion: "NC",
    addressCountry: "US",
  },
  sameAs: [portfolioData.personal.socials.github, portfolioData.personal.socials.linkedin],
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Wake Technical Community College",
    },
    {
      "@type": "EducationalOrganization",
      name: "Buckhorn Preserve Academy",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col relative bg-[#0b0e17] text-[#f4f5f7] selection:bg-pink-900 selection:text-pink-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <SakuraPetals />
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
