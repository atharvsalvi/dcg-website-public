// app/about/page.tsx
import type { Metadata } from "next";
import React from "react";
import TeamSection from "@/components/TeamCards";
import { GlobeDemo } from "@/components/GlobeDemo";


export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the minds behind DJSCE Consulting Group. Our team of student consultants specializes in strategy, operations, finance, marketing, and tech.",
  alternates: {
    canonical: "https://djsconsulting.app/about",
  },
  openGraph: {
    title: "About Us | DCG",
    description: "Meet the minds behind DJSCE Consulting Group.",
    url: "https://djsconsulting.app/about",
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Us | DCG",
    description: "Meet the core committee and members of the DJSCE Consulting Group.",
    url: "https://djsconsulting.app/about",
  };

  return (
    <main className="min-h-screen bg-[#000000] text-foreground relative overflow-hidden selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />{/* --- Premium Background Architecture --- */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1E293B,transparent_1px),linear-gradient(to_bottom,#1E293B,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15]"></div>

      {/* --- Atmospheric Depth --- */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[1000px] h-[1000px] rounded-full opacity-[0.08] blur-[140px] pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, #6D28D9 0%, transparent 70%)",
        }}
      ></div>
      <div
        className="absolute top-[70%] left-[-5%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, #F39C12 0%, transparent 70%)",
        }}
      ></div>

      <div className="relative z-10 flex flex-col items-center w-full">

        <div className="w-full flex flex-col items-center">

          {/* ABOUT US */}
          <section
            id="about"
            data-nav="About Us"
            className="w-full scroll-mt-24 pt-10 pb-6 sm:py-16 px-6 sm:px-10 text-white z-10"
          >
            <GlobeDemo />
          </section>

          <div className="w-full z-10">
            <TeamSection />
          </div>

        </div>
      </div>
    </main>
  );
}