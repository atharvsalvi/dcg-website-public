// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Suspense } from "react";
import "./globals.css";
import Footer from "@/components/Footer";
import OnboardingAlert from "@/components/onboarding-alert";
import AlertWrapper from "@/components/onboarding-alert-wrapper";
import Navbar from "@/components/Navbar";
import { SceneHost } from "@/components/SceneHost";

const defaultUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://djsconsulting.app";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  applicationName: "DJS Consulting Group",
  title: {
    default: "DCG | DJSCE Consulting Group",
    template: "%s | DCG",
  },
  description:
    "The official student-led consulting committee of Dwarkadas J. Sanghvi College of Engineering. We turn academic knowledge into actionable solutions through structured thinking, data-backed strategies, and real-world execution.",
  keywords: [
    "DCG",
    "DJSCE Consulting Group",
    "DJ Sanghvi consulting",
    "student consulting committee",
    "business strategy",
    "case studies",
    "management consulting",
    "operations",
    "finance",
    "technology consulting",
    "DJSCE",
    "Mumbai engineering consulting",
  ],
  authors: [{ name: "DJSCE Consulting Group", url: defaultUrl }],
  creator: "DJSCE Consulting Group",
  publisher: "DJSCE Consulting Group",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  icons: {
    icon: [
      { url: "/images/icon.png" },
      { url: "/images/icon.png", sizes: "96x96", type: "image/png" },
      { url: "icon.png", sizes: "96x96", type: "image/png" },
    ],
    apple: {
      url: "/images/icon_apple.png",
      sizes: "180x180",
      type: "image/png",
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: defaultUrl,
    siteName: "DJSCE Consulting Group",
    title: "DCG | DJSCE Consulting Group",
    description:
      "The official student-led consulting committee of Dwarkadas J. Sanghvi College of Engineering.",
    images: [
      {
        url: `/images/icon.png`,
        width: 1200,
        height: 630,
        alt: "DCG | DJSCE Consulting Group Logo",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DCG | DJSCE Consulting Group",
    description:
      "The official student-led consulting committee of Dwarkadas J. Sanghvi College of Engineering.",
    images: [`/images/icon.png`],
    creator: "@DjsGroup53299",
    site: "@DjsGroup53299",
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "DJSCE Consulting Group",
    alternateName: "DCG",
    url: defaultUrl,
    logo: `${defaultUrl}/images/icon.png`,
    description:
      "The official student-led consulting committee of Dwarkadas J. Sanghvi College of Engineering.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bhaktivedanta Swami Marg, Vile Parle West",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400056",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.linkedin.com/company/djs-dcg/",
      "https://www.instagram.com/dcg.djsce/",
      "https://twitter.com/DjsGroup53299",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.className} ${geistSans.variable} antialiased bg-black text-white min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>

          <Suspense fallback={null}>
            <AlertWrapper>
              <OnboardingAlert />
            </AlertWrapper>
          </Suspense>

          <SceneHost>
            <div className="flex-grow flex flex-col w-full">{children}</div>
          </SceneHost>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>

        </ThemeProvider>
      </body>
    </html>
  );
}
