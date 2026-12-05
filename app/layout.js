import { Inter, Inter_Tight, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { SITE_URL, profile } from "@/lib/content";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Tight neo-grotesque for display type — the oversized name and section heads.
const interTight = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// High-contrast serif for the editorial headline in the home intro.
const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const description =
  "Parastoo Sadeghi is a product designer and design engineer in Vancouver, Canada. Lead Product Designer at Flash Pharmacy, designing healthcare, SaaS, AI, mobile apps and games from first idea to shipped.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Parastoo Sadeghi · Product Designer in Vancouver",
    template: "%s · Parastoo Sadeghi",
  },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: [
    "Parastoo Sadeghi",
    "Parastoo",
    "product designer",
    "UX designer",
    "design engineer",
    "Vancouver",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Link previews (LinkedIn, Slack, iMessage). The preview image comes from
  // app/opengraph-image.jpg, which Next wires up automatically.
  openGraph: {
    type: "website",
    siteName: profile.name,
    url: SITE_URL,
    title: "Parastoo Sadeghi · Product Designer in Vancouver",
    description,
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parastoo Sadeghi · Product Designer in Vancouver",
    description,
  },
};

// Structured data: tells search engines and AI agents who this is without
// having to infer it from the page layout. Deliberately no phone number.
// The photo is a clear, recent portrait, so search engines can match the
// name to the right face (image search for the name otherwise guesses).
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  givenName: "Parastoo",
  familyName: "Sadeghi",
  alternateName: ["Parastoo", "PARAX"],
  url: SITE_URL,
  image: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/home/personal-sofa.webp`,
    caption: "Parastoo Sadeghi, product designer",
  },
  description,
  jobTitle: "Lead Product Designer",
  worksFor: { "@type": "Organization", name: "Flash Pharmacy" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vancouver",
    addressRegion: "BC",
    addressCountry: "CA",
  },
  email: profile.email,
  sameAs: [
    profile.linkedin,
    profile.instagram,
    "https://github.com/paras2sadeghi",
    "https://open.spotify.com/artist/5VzWUWgP48Me9pmBY8Rwju",
  ],
  knowsAbout: [
    "Product design",
    "UX design",
    "Design systems",
    "Front-end development",
    "Healthcare products",
    "SaaS",
    "AI products",
    "Mobile apps",
    "Game UX",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: `${profile.name} · Product Designer`,
  alternateName: "parastoo.studio",
  url: SITE_URL,
  inLanguage: "en-CA",
  publisher: { "@id": `${SITE_URL}/#person` },
  about: { "@id": `${SITE_URL}/#person` },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      // The intro script above adds a class before hydration.
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        {/* Intro loader plays only on someone's first visit, and only if it
            opens on the home page. Runs before paint so a skipped loader
            never flashes. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var k="intro-seen";if(localStorage.getItem(k)||location.pathname!=="/")document.documentElement.classList.add(k);localStorage.setItem(k,"1")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Route curtain (components/CurtainTransition.tsx) is switched off
            for now: it glitched between pages. Re-mount it here to restore. */}
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personJsonLd, websiteJsonLd]).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
