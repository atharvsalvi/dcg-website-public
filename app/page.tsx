// app/page.tsx
import type { Metadata } from "next";

// Client Components
import IntroWrapper from "@/components/intro-wrapper";
import HandshakeIntro from "@/components/HandshakeIntro";
import Hero from "@/components/Hero";
import VisionMissionScroll from "@/components/VisionMissionScroll";
import AchievementsSection from "../components/AcheivementSections";
import SurveyFloatingButton from "@/components/survey/SurveyFloatingButton";

export const metadata: Metadata = {
  title: "DCG",
  description:
    "Welcome to DCG. We turn academic knowledge into actionable solutions through structured thinking, data-backed strategies, and real-world execution.",
  alternates: {
    canonical: "https://djsconsulting.app",
  },
  openGraph: {
    title: "Home | DCG",
    description:
      "Welcome to DCG. We turn academic knowledge into actionable solutions.",
    url: "https://djsconsulting.app",
  },
};


export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Home | DCG",
    description: "Welcome to the official DJSCE Consulting Group website.",
    url: "https://djsconsulting.app",
  };


  return (
    <main className="dcg-home min-h-screen bg-[#000000] text-foreground relative overflow-clip selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <IntroWrapper intro={<HandshakeIntro />}>
        {/* --- Premium Background Architecture --- */}
        <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1E293B,transparent_1px),linear-gradient(to_bottom,#1E293B,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15] contain-strict will-change-transform"></div>

        <div className="relative z-10 flex flex-col items-center w-full">
          <div className="w-full flex flex-col items-center">
            {/* FRONTEND HERO */}
            <section
              id="home"
              data-nav="Home"
              className="w-full scroll-mt-24 z-10 content-visibility-auto"
            >
              <Hero />
            </section>
            <VisionMissionScroll>
                <p className="max-w-prose text-lg leading-7 text-zinc-300 lg:text-xl lg:leading-8">
                  To cultivate a generation of forward-thinking leaders, strategic thinkers, and problem-solvers who challenge conventional perspectives and drive meaningful impact. We envision becoming a thriving student-led consulting ecosystem that bridges the gap between engineering, business, and industry, empowering students to transform ideas into actionable solutions and emerge as future leaders in the corporate world.
                </p>
                <div className="max-w-prose space-y-3 text-lg leading-7 text-zinc-300 lg:text-xl lg:leading-8">
                  <p>
                    Our mission is to bridge the gap between academic learning and real-world business challenges by fostering a culture of analytical thinking, strategic problem-solving, and continuous learning.
                  </p>
                  <p>
                    Through hands-on consulting experiences, case study competitions, industry interactions, expert-led workshops, and peer mentorship, we strive to equip students with the skills, exposure, and confidence to navigate complex challenges.
                  </p>
                  <p>
                    We are committed to building a collaborative ecosystem that nurtures talent, encourages innovation, creates meaningful industry connections, and prepares students for opportunities in consulting and beyond.
                  </p>
                </div>
            </VisionMissionScroll>
            <AchievementsSection />
          </div>
        </div>
      </IntroWrapper>
      <SurveyFloatingButton />
    </main>
  );
}
