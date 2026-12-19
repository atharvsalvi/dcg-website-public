'use client'

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

import Link from 'next/link';
import { ArrowRight, X, Lock } from 'lucide-react';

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
            {/* Top Gold Accent */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8] to-transparent" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all z-10"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Content */}
            <div className="px-8 pt-10 pb-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full border-2 border-[#EDCBA8]/30 bg-[#EDCBA8]/5 flex items-center justify-center mb-6">
                <Lock className="w-7 h-7 text-[#EDCBA8]" />
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.4em] mb-3" style={{ color: '#22c55e' }}>Case Closed</p>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4" style={{ color: '#EDCBA8' }}>Event Has Concluded</h3>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#9ca3af' }}>
                The Nexus event has officially ended. The verdict has been delivered and the courtroom is now sealed. Thank you for your interest.
              </p>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl border border-[#EDCBA8]/20 bg-[#EDCBA8]/5 hover:bg-[#EDCBA8] text-[#EDCBA8] hover:text-black font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_0_20px_rgba(237,203,168,0.1)] hover:shadow-[0_0_40px_rgba(237,203,168,0.25)]"
              >
                BACK TO EVENTS
              </button>
            </div>

            {/* Bottom Gold Accent */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8]/40 to-transparent" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const TheBoardroom = ({ onShowModal }: { onShowModal: () => void }) => {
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
          <span className="font-mono text-[10px] md:text-sm tracking-[0.3em] md:tracking-[0.5em] uppercase" style={{ color: palette.textMuted }}>Pearson Specter // Nexus Division</span>
          <span className="w-8 md:w-12 h-[2px]" style={{ backgroundColor: palette.green }} />
        </div>

        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8" style={{ color: palette.gold }}>
          Play The Man, <br /> Not The Odds.
        </h1>

        {/* Visual Anchor: Nexus Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 0.4, scale: 1 }}
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-full max-w-4xl aspect-video -z-10 blur-sm pointer-events-none"
        >
          <img src="/images/nexus1.png" alt="" className="w-full h-full object-cover rounded-[100px] opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </motion.div>

        <p className="max-w-3xl text-base md:text-2xl font-light leading-relaxed mb-12 px-4" style={{ color: palette.textMuted }}>
          Your billable hours are burning, and the Name Partners don't have all day. NEXUS isn't a standard case comp; it's a brutal trial. It starts in the bullpen with high-stakes consulting networking activities. Only the sharpest negotiators get shortlisted. Survive that, and you're handed a live startup problem. Deliver the best closing argument, and your firm wins the room.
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4">
          {[
            { label: "Work The", title: "Bullpen" },
            { label: "Draft The", title: "Affidavit" },
            { label: "Secure The", title: "Verdict" }
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + (i * 0.2) }}
              className="border p-6 flex flex-col items-center justify-center backdrop-blur-md"
              style={{ backgroundColor: `${palette.cardBg}80`, borderColor: palette.border }}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest mb-2" style={{ color: palette.gold }}>{item.label}</span>
              <span className="text-xl font-bold uppercase" style={{ color: palette.green }}>{item.title}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const StrategicAlliances = () => {
  return (
    <section className="py-24 md:py-32 px-6 relative border-t" style={{ backgroundColor: palette.bg, borderColor: palette.border }}>
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_bottom_right,_#EDCBA8_0%,_transparent_50%)]" />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6" style={{ color: palette.gold }}>The Bullpen Mergers</h2>
          <p className="font-mono text-sm uppercase tracking-widest mb-8" style={{ color: palette.green }}>Leverage is built before the trial begins.</p>
          <p className="text-base md:text-lg leading-relaxed font-medium mb-6" style={{ color: palette.textMuted }}>
            You don't get to see the confidential case files until you prove you can handle the room. The event kicks off with real-life consulting networking activities. You are the associates trying to get off the desk and into the boardroom.
          </p>
          <p className="text-base md:text-lg leading-relaxed font-medium" style={{ color: palette.textMuted }}>
            Shake hands, read the room, and build strategic alliances. Your performance here dictates whether you make Partner. Only the shortlisted factions will be handed the live startup problem. Prove your worth, or go back to reviewing subpoenas in the file room.
          </p>
        </div>

        <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: "Target The Room", desc: "First round networking. Identify the key players early. Bypass the noise." },
            { title: "The Specter Handshake", desc: "Confidence signals competence. Pass the real-life consulting tests." },
            { title: "Make Partner", desc: "Only the top-tier networkers get shortlisted to see the startup's brief." },
            { title: "Close The Deal", desc: "Shortlisted teams solve the live problem. Best solution takes the win." }
          ].map((card, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={i}
              className="p-6 border flex flex-col justify-center transition-colors hover:bg-gray-900"
              style={{ borderColor: palette.border, backgroundColor: palette.cardBg }}
            >
              <h4 className="font-bold text-sm uppercase mb-2" style={{ color: palette.green }}>{card.title}</h4>
              <p className="text-xs leading-relaxed" style={{ color: palette.textMuted }}>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FirmHierarchy = () => {
  const roles = [
    {
      name: "The Harvey",
      role: "Engagement Manager / The Closer",
      desc: "Controls the narrative. Navigates the networking round flawlessly, delegates the case file, and delivers the final pitch with absolute conviction.",
      color: palette.gold
    },
    {
      name: "The Mike",
      role: "Strategy Consultant / The Prodigy",
      desc: "Connects the dots opposing counsel misses. Once shortlisted, uses structured thinking to build unassailable frameworks for the startup's bottleneck.",
      color: palette.green
    },
    {
      name: "The Louis",
      role: "The Analyst / The Grind",
      desc: "Does the mudding. Crunches the numbers, validates the data, and ensures the operational logic of your solution is unbreakable under cross-examination.",
      color: palette.goldDark
    }
  ];

  return (
    <section className="py-24 md:py-32 px-6 relative border-t" style={{ backgroundColor: palette.bg, borderColor: palette.border }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] mb-4" style={{ color: palette.textMuted }}>Squadron Configuration: Individual Associate</p>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter" style={{ color: palette.gold }}>Name Partners Only</h2>
          <p className="max-w-2xl mx-auto mt-6 text-sm md:text-base" style={{ color: palette.textMuted }}>
            We don't hire crowds. You are an <span style={{ color: palette.green }} className="font-bold">Individual</span> operative. Since you are flying solo, you better have a photographic memory. Consolidate these roles. A divided mind is a bankrupt firm.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {roles.map((role, i) => (
            <motion.div
              key={role.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15 }}
              className="group relative h-auto md:h-72 border p-8 flex flex-col overflow-hidden"
              style={{ backgroundColor: palette.cardBg, borderColor: palette.border }}
            >
              <div className="absolute top-0 left-0 w-full h-1 transition-all duration-500 group-hover:h-2" style={{ backgroundColor: role.color }} />

              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mt-4 mb-2" style={{ color: role.color }}>{role.name}</h3>
              <p className="font-mono text-[10px] md:text-xs uppercase tracking-widest mb-6" style={{ color: palette.textMuted }}>{role.role}</p>

              <div className="mt-auto">
                <p className="text-sm leading-relaxed" style={{ color: palette.textMuted }}>{role.desc}</p>
              </div>

              <div className="absolute bottom-[-20%] right-[-20%] w-32 h-32 blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{ backgroundColor: role.color }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ThePlaybook = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end center"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const steps = [
    { title: "Survive The Bullpen", desc: "The event opens with high-intensity, real-life consulting networking tasks. This isn't small talk. It’s a test of your leverage, strategy, and ability to read the room. Prove you belong in the big leagues." },
    { title: "Make The Shortlist", desc: "Not everyone gets to see the Name Partners. Only the teams that dominate the networking phase are shortlisted. If you fail here, you're out before the trial even begins." },
    { title: "Draft The Affidavit", desc: "Shortlisted factions are handed the confidential brief—a live problem statement from a real startup. Collaborate in fast-paced sprints, build a MECE framework, and engineer a bulletproof, data-driven solution." },
    { title: "The Closing Argument", desc: "Deliver your strategic roadmap to the founders. The firm with the most unassailable, actionable strategy secures the verdict, wins the room, and takes home the ultimate prize." }
  ];

  return (
    <section ref={containerRef} className="py-24 md:py-32 px-6 relative border-t" style={{ backgroundColor: palette.bg, borderColor: palette.border }}>
      <div className="max-w-4xl mx-auto relative">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-center mb-16 md:mb-24" style={{ color: palette.gold }}>Litigation Protocol</h2>

        <div className="absolute left-[27px] md:left-1/2 md:-translate-x-1/2 top-[120px] md:top-[200px] bottom-0 w-[2px]" style={{ backgroundColor: palette.border }}>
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

const TheRetainer = ({ onShowModal }: { onShowModal: () => void }) => {
  return (
    <section className="pt-24 pb-12 md:pt-32 md:pb-12 px-6 relative flex justify-center items-center border-t overflow-hidden" style={{ backgroundColor: palette.bg, borderColor: palette.border }}>
      <div className="absolute inset-0 opacity-0 pointer-events-none" />

      <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center">
        <p className="font-mono text-sm uppercase tracking-widest mb-4" style={{ color: palette.green }}>Execution Phase</p>
        <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6" style={{ color: palette.gold }}>Sign The Retainer</h2>
        <p className="text-base md:text-xl font-medium leading-relaxed mb-12 max-w-2xl px-4" style={{ color: palette.textMuted }}>
          The brief is ready, but first, you must survive the bullpen. Are you ready to step into the boardroom, out-network the competition, and close the deal?
        </p>

        <button onClick={onShowModal} className="w-full sm:w-auto py-3 px-10 sm:px-12 rounded-xl border border-[#EDCBA8]/40 bg-[#EDCBA8]/10 hover:bg-[#EDCBA8] text-[#EDCBA8] hover:text-black font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-[0_0_30px_rgba(237,203,168,0.15)] hover:shadow-[0_0_50px_rgba(237,203,168,0.3)]">
          Sign in the Contract
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
        </button>
      </div>
    </section>
  );
};

export default function SuitsIdeathonPlaybook() {
  const [showModal, setShowModal] = useState(false);

  return (
    <main className="font-sans flex flex-col min-h-screen pb-0" style={{ backgroundColor: palette.bg }}>
      <TheBoardroom onShowModal={() => setShowModal(true)} />
      <StrategicAlliances />
      <FirmHierarchy />
      <ThePlaybook />
      <TheRetainer onShowModal={() => setShowModal(true)} />
      <EventClosedModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </main>
  );
}