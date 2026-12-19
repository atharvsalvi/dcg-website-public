import React from "react";
import SeminarSystem from "@/components/survey/SurveyForm";

export default function SurveyPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-foreground relative overflow-hidden flex flex-col pt-24 pb-12 px-4 selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
      {/* Background Architecture */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1E293B,transparent_1px),linear-gradient(to_bottom,#1E293B,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15] contain-strict will-change-transform pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-4">
            Live AI Seminar
          </h1>
          <p className="text-white/60 max-w-xl mx-auto text-lg">
            Follow along with the speaker and submit your answers relative to the live discussion.
          </p>
        </div>

        <div className="w-full flex justify-center mt-4">
          <SeminarSystem />
        </div>
      </div>
    </div>
  );
}
