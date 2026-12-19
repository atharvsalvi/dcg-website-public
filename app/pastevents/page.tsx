// app/pastevents/page.tsx
import type { Metadata } from "next";
import React, { Suspense } from "react";
import UpcomingEvents from "@/components/UpcomingEvents";
import Loader from "@/components/Loader";
import EventsNavigator from "@/components/EventsNavigator";
import PastEventsSection from "@/components/PastEventsSection";
import { DonnaChatbot } from "@/components/DonnaChatbot";
import SurveyFloatingButton from "@/components/survey/SurveyFloatingButton";

export const metadata: Metadata = {
  title: "Events & Competitions | DCG",
  description: "Explore the legacy of successful events hosted by DJSCE Consulting Group, including our flagship SPECTER case study, Strategia, the Consulting Bootcamp, and the grand Insignia Carnival.",
  alternates: {
    canonical: "https://djsconsulting.app/pastevents",
  },
  openGraph: {
    title: "Events & Competitions | DCG",
    description: "Explore the legacy of successful events hosted by DJSCE Consulting Group, including our flagship SPECTER case study, Strategia, the Consulting Bootcamp, and the grand Insignia Carnival.",
    url: "https://djsconsulting.app/pastevents",
    siteName: "DJSCE Consulting Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Events & Competitions | DCG",
    description: "Explore the legacy of successful events hosted by DJSCE Consulting Group, including SPECTER, Strategia, Consulting Bootcamp, and Insignia Carnival.",
  },
};

export default function PastEventsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://djsconsulting.app/pastevents",
        "name": "DCG Events & Competitions",
        "description": "A collection of past and upcoming events hosted by DJSCE Consulting Group.",
        "url": "https://djsconsulting.app/pastevents"
      },
      {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "Event",
              "name": "SPECTER",
              "description": "DCG's flagship case study event with a Suits theme. Step into the shoes of a top-tier closer, analyze complex corporate dilemmas, outmaneuver the opposition, and pitch airtight strategies.",
              "organizer": {
                "@type": "Organization",
                "name": "DJSCE Consulting Group"
              }
            }
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "Event",
              "name": "Strategia",
              "description": "A premier case study competition designed to test analytical thinking, business acumen, and problem-solving skills in real-world consulting scenarios.",
              "organizer": {
                "@type": "Organization",
                "name": "DJSCE Consulting Group"
              }
            }
          },
          {
            "@type": "ListItem",
            "position": 3,
            "item": {
              "@type": "Event",
              "name": "Consulting Bootcamp",
              "description": "An intensive bootcamp aimed at training students in core consulting frameworks, market sizing, and effective presentation methodologies.",
              "organizer": {
                "@type": "Organization",
                "name": "DJSCE Consulting Group"
              }
            }
          },
          {
            "@type": "ListItem",
            "position": 4,
            "item": {
              "@type": "Event",
              "name": "Insignia Carnival",
              "description": "A grand carnival event bridging the gap between networking and celebration, bringing together the brightest minds for a dynamic interactive experience.",
              "organizer": {
                "@type": "Organization",
                "name": "DJSCE Consulting Group"
              }
            }
          },
          {
            "@type": "ListItem",
            "position": 5,
            "item": {
              "@type": "Event",
              "name": "Placement & Strategy Masterclass",
              "description": "DCG's first event of the year — an intensive masterclass by Mr. Deven Shah on resume building, interview preparation, and skill development for competitive placements.",
              "organizer": {
                "@type": "Organization",
                "name": "DJSCE Consulting Group"
              }
            }
          }
        ]
      }
    ]
  };

  return (
    <main className="min-h-screen bg-[#000000] text-foreground relative overflow-hidden selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Premium Background Architecture */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1E293B,transparent_1px),linear-gradient(to_bottom,#1E293B,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15]"></div>

      {/* Atmospheric Depth */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[1000px] h-[1000px] rounded-full opacity-[0.08] blur-[140px] pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, #6D28D9 0%, transparent 70%)",
        }}
      ></div>
      <div
        className="absolute top-[60%] left-[-10%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, #19493B 0%, transparent 70%)",
        }}
      ></div>

      <div className="relative z-10 flex flex-col items-center w-full">
        <EventsNavigator />
        <PastEventsSection />
        <DonnaChatbot />
        <SurveyFloatingButton />
      </div>
    </main>
  );
}