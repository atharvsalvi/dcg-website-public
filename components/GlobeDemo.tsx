"use client";

import { GlobeSlot } from "./SceneHost";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-inter",
});

export function GlobeDemo() {
  return (
    <section className={`${inter.className} relative w-full bg-black py-10 sm:py-16`}>
      <div className="max-w-7xl mx-auto px-0 sm:px-4">
        <h2
          className="text-center text-xl md:text-4xl font-bold text-neutral-300 tracking-widest"
          data-nav-marker="About Us"
        >
          WHAT IS <span className="text-[#EDCBA8] drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">DCG?</span>
        </h2>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <GlobeSlot />

          <div className="text-white space-y-6">
            <h3 className="text-xl md:text-3xl font-bold">
              THE OFFICIAL CONSULTING GROUP OF DJSCE
            </h3>

            <p className="text-neutral-300 leading-relaxed text-[12px] sm:text-[16px]">
              DCG (DJSCE Consulting Group) is where ideas meet impact.
              As the official student-led consulting committee of Dwarkadas J. Sanghvi College of Engineering, we turn academic knowledge into actionable solutions through structured thinking, data-backed strategies, and real-world execution.
              <br />
              We’re a community of curious problem-solvers and future leaders who thrive on challenges. From live consulting projects and case studies to industry collaborations, our members explore learning goes beyond classrooms and we build skills, spark innovation, and shape professionals ready to lead in a fast-changing world.
              <br />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
