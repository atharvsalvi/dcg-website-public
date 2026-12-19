'use client'

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight, X, Lock } from 'lucide-react';
import Link from 'next/link';

const palette = {
  bg: "#000000",
  cardBg: "#111827",
  border: "#374151",
  textMuted: "#9ca3af",
  gold: "#EDCBA8",
  goldDark: "#b59a7c",
  green: "#22c55e",
  greenDark: "#14532d"
};
const EventClosedModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md border rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(237,203,168,0.15)]"
            style={{ backgroundColor: '#0a0a0f', borderColor: '#EDCBA8' + '30' }}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8] to-transparent" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all z-10"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="px-8 pt-10 pb-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full border-2 border-[#EDCBA8]/30 bg-[#EDCBA8]/5 flex items-center justify-center mb-6">
                <Lock className="w-7 h-7 text-[#EDCBA8]" />
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.4em] mb-3" style={{ color: '#22c55e' }}>Case Closed</p>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4" style={{ color: '#EDCBA8' }}>Event Has Concluded</h3>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#9ca3af' }}>
                The Specter event has officially ended. The verdict has been delivered and the courtroom is now sealed. Thank you for your interest.
              </p>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl border border-[#EDCBA8]/20 bg-[#EDCBA8]/5 hover:bg-[#EDCBA8] text-[#EDCBA8] hover:text-black font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_0_20px_rgba(237,203,168,0.1)] hover:shadow-[0_0_40px_rgba(237,203,168,0.25)]"
              >
                BACK TO EVENTS
              </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8]/40 to-transparent" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
const SpecterHero = ({ onShowModal }: { onShowModal: () => void }) => {
  return (
    <section className="relative w-full min-h-[60vh] md:min-h-screen flex flex-col items-center justify-start md:justify-center overflow-hidden px-6 pt-8 md:pt-12 pb-24">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl text-center flex flex-col items-center mt-0 md:mt-8"
      >
        <div className="flex items-center gap-4 mb-8">
          <span className="w-8 md:w-12 h-[2px]" style={{ backgroundColor: palette.gold }} />
          <span className="font-mono text-[10px] md:text-sm tracking-[0.3em] md:tracking-[0.5em] uppercase" style={{ color: palette.textMuted }}>Case Study Competition // Official Handbook</span>
          <span className="w-8 md:w-12 h-[2px]" style={{ backgroundColor: palette.green }} />
        </div>

        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8" style={{ color: palette.gold }}>
          Associate <br /> Guidelines.
        </h1>

        <p className="max-w-3xl text-sm md:text-xl font-light leading-relaxed mb-6 px-4" style={{ color: palette.textMuted }}>
          This document serves as the official participant handbook for the Case Study Competition. It explains the competition structure, round-wise expectations, rules, evaluation parameters, and best practices to help teams prepare effectively. Participants are expected to read this document carefully before the competition.
        </p>

        <p className="max-w-3xl text-[11px] md:text-sm font-semibold uppercase tracking-widest leading-relaxed mb-12 px-4" style={{ color: palette.gold }}>
          Note: Registration on this website is strictly meant ONLY for participants who have been shortlisted from Round 0, exclusively for PPT submissions by the LEADER of the team.
        </p>

        <div className="mb-16 w-full sm:w-auto px-4 sm:px-0">
          <button onClick={onShowModal} className="relative w-full sm:w-auto group flex items-center justify-center gap-3 px-8 sm:px-12 py-3.5 sm:py-4 border border-[#EDCBA8] bg-[#111827] text-[#EDCBA8] font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] transition-all duration-500 overflow-hidden hover:shadow-[0_0_30px_rgba(237,203,168,0.2)]">
            <div className="absolute inset-0 bg-[#EDCBA8] translate-y-full group-hover:translate-y-0 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.19,1,0.22,1)]" />
            <span className="relative z-10 group-hover:text-black transition-colors duration-500 flex items-center gap-2">
              Review The Brief
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl px-4">
          {[
            { label: "Round 0", title: "Qualifying MCQ" },
            { label: "Round 1", title: "Business Foundation" },
            { label: "Round 2", title: "Crisis Adaptation" },
            { label: "Round 3", title: "Fundraising Duel" }
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + (i * 0.1) }}
              className="border p-4 md:p-6 flex flex-col items-center justify-center backdrop-blur-md text-center"
              style={{ backgroundColor: `${palette.cardBg}80`, borderColor: palette.border }}
            >
              <span className="font-mono text-[8px] md:text-[10px] uppercase tracking-widest mb-2" style={{ color: palette.gold }}>{item.label}</span>
              <span className="text-sm md:text-lg font-bold uppercase" style={{ color: palette.green }}>{item.title}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const ThePlaybook = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end center"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const steps = [
    { title: "Round 0: Qualifying MCQ", desc: "Online MCQ-based qualifying round on Unstop (30-60 mins). Tests your core competencies across Business Fundamentals, Logical & Analytical Reasoning, Consulting Problem Solving, Data Interpretation, Quantitative Aptitude, and Strategy Concepts. Only the top-scoring teams will advance." },
    { title: "Round 1: Business Foundation", desc: "Choose a niche within a broad sector (FinTech, SaaS, etc.) to establish the foundation of your startup. You must define the problem, target persona, market sizing (TAM/SAM/SOM), and business model. You will then execute an ambiguous business case based on your startup context via PPT or offline presentation." },
    { title: "The M&A Module", desc: "Evaluate strategic expansion and inorganic growth. Given a virtual acquisition budget and 4 startup profiles, decide whether to BUY or BUILD. You must justify your strategic alignment, cost implications, synergies, integration risks, and ROI." },
    { title: "Round 2: Crisis & Strategy Adaptation", desc: "Real-world uncertainty strikes. A sudden change in demand, aggressive competitor, or new regulations forces teams to adapt. Reassess earlier assumptions, update your business strategy, modify financial projections, and reprioritize the product roadmap." },
    { title: "Round 3: Fundraising Duel", desc: "A high-pressure investor environment. Finalize your pre-money valuation, capital to raise, equity dilution, and ESOP pool. Defend your logic against aggressive questioning. Two teams compete simultaneously to pitch to the same investor panel—only one will secure funding." }
  ];

  return (
    <section ref={containerRef} className="py-24 md:py-32 px-6 relative border-t" style={{ backgroundColor: palette.bg, borderColor: palette.border }}>
      <div className="max-w-4xl mx-auto relative">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-center mb-16 md:mb-24" style={{ color: palette.gold }}>Final Protocol</h2>

        <div className="absolute left-[27px] md:left-1/2 md:-translate-x-1/2 top-[120px] md:top-[120px] bottom-0 w-[2px]" style={{ backgroundColor: palette.border }}>
          <motion.div className="w-full origin-top" style={{ height: lineHeight, backgroundColor: palette.green }} />
        </div>

        <div className="space-y-16 md:space-y-24">
          {steps.map((step, i) => (
            <div key={i} className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

              <div className="absolute left-[23px] md:left-1/2 md:-translate-x-1/2 w-[10px] h-[10px] rounded-full z-10" style={{ backgroundColor: palette.gold, outline: `4px solid ${palette.bg}` }} />

              <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <p className="font-mono text-[10px] md:text-xs uppercase tracking-widest mb-2" style={{ color: palette.green }}>Phase 0{i + 1}</p>
                <h3 className="text-xl md:text-3xl font-black uppercase mb-4" style={{ color: palette.gold }}>{step.title}</h3>
                <p className="text-sm md:text-base leading-relaxed" style={{ color: palette.textMuted }}>{step.desc}</p>
              </div>
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EthicsAndExecution = () => {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-16 px-6 relative flex justify-center items-center border-t overflow-hidden" style={{ backgroundColor: palette.bg, borderColor: palette.border }}>
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#EDCBA8_0%,_transparent_40%)]" />

      <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center">
        <p className="font-mono text-sm uppercase tracking-widest mb-4" style={{ color: palette.green }}>General Rules & Conduct</p>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6" style={{ color: palette.gold }}>Ethics & Execution</h2>

        <div className="text-sm md:text-base font-medium leading-relaxed mb-10 max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-left mx-auto" style={{ color: palette.textMuted }}>
          <ul className="list-disc pl-5 space-y-3">
            <li><span className="text-[#EDCBA8]">Team Rules:</span> Team size as per official announcement. All members must participate actively.</li>
            <li><span className="text-[#EDCBA8]">Submissions:</span> Strict deadlines. Late files penalized or rejected.</li>
            <li><span className="text-[#EDCBA8]">Presentations:</span> Time limits enforced. Q&A rounds are compulsory.</li>
          </ul>
          <ul className="list-disc pl-5 space-y-3">
            <li><span className="text-[#EDCBA8]">Ethics:</span> No plagiarism. No external help during live rounds. Misrepresentation causes disqualification.</li>
            <li><span className="text-[#EDCBA8]">Judging:</span> Judges' decisions are final and binding.</li>
            <li><span className="text-[#EDCBA8]">Confidentiality:</span> Case materials must not be shared outside the competition.</li>
          </ul>
        </div>

        <p className="max-w-3xl text-sm md:text-base font-light italic leading-relaxed text-center mb-10" style={{ color: palette.textMuted }}>
          This competition is designed to test not only business knowledge, but also adaptability, leadership, teamwork, and decision-making under pressure. We wish all participants the very best.
        </p>

        <p className="text-lg md:text-2xl font-black uppercase tracking-widest mb-0" style={{ color: palette.green }}>
          Think Strategically. Defend Confidently. Execute Smartly.
        </p>

      </div>
    </section>
  );
};

const TheRetainer = ({ onShowModal }: { onShowModal: () => void }) => {
  return (
    <section className="pt-16 pb-24 md:pt-16 md:pb-32 px-6 relative flex justify-center items-center border-t overflow-hidden" style={{ backgroundColor: palette.bg, borderColor: palette.border }}>
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#EDCBA8_0%,_transparent_50%)]" />

      <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center">
        <p className="font-mono text-[10px] md:text-sm uppercase tracking-[0.3em] md:tracking-widest mb-4" style={{ color: palette.green }}>Execution Phase</p>
        <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6" style={{ color: palette.gold }}>Sign The Retainer</h2>
        <p className="text-base md:text-xl font-medium leading-relaxed mb-6 max-w-2xl px-4" style={{ color: palette.textMuted }}>
          The brief is ready, but first, you must survive the bullpen. Are you ready to step into the boardroom, out-network the competition, and close the deal?
        </p>
        
        <div className="mb-12 px-4 max-w-2xl border border-[#EDCBA8]/20 bg-[#14532d]/20 py-3 rounded-lg flex items-center justify-center backdrop-blur-sm">
          <p className="text-sm md:text-sm font-semibold text-center" style={{ color: palette.gold }}>
            Note: Registration on this website is strictly restricted to <span className="text-[#22c55e]">shortlisted participants only</span>, exclusively for PPT submissions by the LEADER of the team.
          </p>
        </div>

        <button onClick={onShowModal} className="w-full sm:w-auto py-3.5 px-10 sm:px-12 rounded-2xl border border-[#EDCBA8]/40 bg-[#EDCBA8]/10 hover:bg-[#EDCBA8] text-[#EDCBA8] hover:text-black font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] transition-all duration-300 flex items-center justify-center gap-3 group/btn shadow-[0_0_20px_rgba(237,203,168,0.1)] hover:shadow-[0_0_40px_rgba(237,203,168,0.2)]">
          Sign In The Contract
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
        </button>
      </div>
    </section>
  );
};

export default function SpecterGuidelines() {
  const [showModal, setShowModal] = useState(false);

  return (
    <main className="font-sans flex flex-col min-h-screen pb-0" style={{ backgroundColor: palette.bg }}>
      <SpecterHero onShowModal={() => setShowModal(true)} />
      <ThePlaybook />
      <EthicsAndExecution />
      <TheRetainer onShowModal={() => setShowModal(true)} />
      <EventClosedModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </main>
  );
}
