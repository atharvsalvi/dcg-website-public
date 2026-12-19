// app/resources/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "DCG Resource Hub | Consulting Guides & Pitch Decks",
  description: "Access free consulting frameworks, case interview basics, and unlock premium pitch decks verified by industry experts.",
  openGraph: {
    title: "DCG Resource Hub | Premium Consulting Materials",
    description: "Access free consulting frameworks, case interview basics, and unlock premium DCG pitch decks.",
    url: "https://djsconsulting.app/resources", 
    siteName: "DJS Consulting Group",
    type: "website",
  },
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}