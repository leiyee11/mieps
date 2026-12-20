import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Manrope,
  Noto_Sans_Myanmar,
} from "next/font/google";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import { ScrollProgressBar } from "@/components/scroll-3d";
import { SmoothScroll } from "@/components/smooth-scroll";
import { CustomCursor } from "@/components/custom-cursor";
import { LanguageProvider } from "@/components/language-provider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const notoMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-myanmar",
  display: "swap",
});

const siteUrl = "https://mieps-edu.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MIEPS | Myanmar Institute of Earth and Planetary Sciences",
    template: "%s | MIEPS",
  },
  description:
    "Advancing earth and planetary sciences through research, education, collaboration, and community engagement.",
  openGraph: {
    type: "website",
    siteName: "Myanmar Institute of Earth and Planetary Sciences",
    title: "MIEPS | Understanding Earth. Advancing Knowledge.",
    description:
      "Explore earth and planetary sciences, research, education, and community learning.",
    url: siteUrl,
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ResearchOrganization",
    name: "Myanmar Institute of Earth and Planetary Sciences",
    alternateName: "MIEPS",
    url: siteUrl,
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${inter.variable} ${notoMyanmar.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <LanguageProvider>
          <SmoothScroll />
          <ScrollProgressBar />
          <CustomCursor />
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Navigation />
          <main id="main-content">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
