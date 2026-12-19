'use client'

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Linkedin,
  FileText,
  Target,
  Mic2,
  Briefcase,
  Star,
  Users,
  TrendingUp,
} from 'lucide-react';

const palette = {
  bg: '#000000',
  cardBg: '#111827',
  border: '#374151',
  textMuted: '#9ca3af',
  gold: '#EDCBA8',
  goldDark: '#b59a7c',
  green: '#22c55e',
  greenDark: '#14532d',
};

/* ─────────────────── HERO ─────────────────── */
const Hero = () => (
  <section className="relative w-full min-h-[80vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-10 pb-24">
    {/* Radial gold glow */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          'radial-gradient(ellipse 70% 55% at 50% 10%, rgba(237,203,168,0.08) 0%, transparent 70%)',
      }}
    />

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      className="relative z-10 w-full max-w-5xl text-center flex flex-col items-center"
    >
      {/* Tag line */}
      <div className="flex items-center gap-4 mb-8">
        <span className="w-8 md:w-12 h-[2px]" style={{ backgroundColor: palette.gold }} />
        <span
          className="font-mono text-[10px] md:text-sm tracking-[0.3em] md:tracking-[0.5em] uppercase"
          style={{ color: palette.textMuted }}
        >
          DCG Guest Lecture Series · AY 2025–26
        </span>
        <span className="w-8 md:w-12 h-[2px]" style={{ backgroundColor: palette.green }} />
      </div>

      {/* Event title */}
      <h1
        className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-6"
        style={{ color: palette.gold }}
      >
        Placement &amp; <br />
        <span style={{ color: '#ffffff' }}>Strategy</span> Masterclass
      </h1>

      <p
        className="max-w-2xl text-base md:text-xl font-light leading-relaxed mb-10 px-4"
        style={{ color: palette.textMuted }}
      >
        An intensive session equipping students with the skills and insights needed to navigate
        the placement journey—from crafting impactful resumes to mastering boardroom interviews.
      </p>

      {/* Meta pills */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl px-4 mb-10">
        {[
          { label: 'Edition', value: 'First Event of the Year' },
          { label: 'Speaker', value: 'Mr. Deven Shah' },
          { label: 'Status', value: 'Concluded' },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className="border p-4 flex flex-col items-center justify-center backdrop-blur-md text-center col-span-1"
            style={{ backgroundColor: `${palette.cardBg}80`, borderColor: palette.border }}
          >
            <span
              className="font-mono text-[9px] uppercase tracking-widest mb-1"
              style={{ color: palette.gold }}
            >
              {item.label}
            </span>
            <span
              className="text-sm font-bold uppercase"
              style={{ color: item.value === 'Concluded' ? palette.green : '#fff' }}
            >
              {item.value}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="flex flex-col items-center gap-2 opacity-40 mt-2"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: palette.gold }}>
          Scroll to review
        </span>
        <div className="w-px h-10" style={{ backgroundColor: palette.gold }} />
      </motion.div>
    </motion.div>
  </section>
);

/* ─────────────────── SPEAKER DOSSIER ─────────────────── */
const SpeakerDossier = () => (
  <section
    className="relative w-full py-20 md:py-28 border-t flex flex-col items-center px-6 overflow-hidden"
    style={{ backgroundColor: '#020202', borderColor: palette.border }}
  >
    {/* Watermark */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.025] select-none pointer-events-none text-center">
      <span className="font-serif text-[20vw] font-black uppercase whitespace-nowrap text-white leading-none">
        SPEAKER
      </span>
    </div>

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9 }}
      className="w-full max-w-6xl relative z-10 flex flex-col items-center"
    >
      {/* Section tag */}
      <div className="flex items-center gap-4 mb-10">
        <div className="h-px w-16 md:w-24" style={{ backgroundColor: palette.border }} />
        <span
          className="font-mono text-[10px] uppercase tracking-[0.4em]"
          style={{ color: palette.gold }}
        >
          The Managing Partner
        </span>
        <div className="h-px w-16 md:w-24" style={{ backgroundColor: palette.border }} />
      </div>

      <h2
        className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter text-white mb-3 text-center"
      >
        Mr. Deven{' '}
        <span style={{ color: palette.gold }}>Shah</span>
      </h2>
      <p
        className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-12"
        style={{ color: palette.textMuted }}
      >
        Industry Expert · Placement Strategist
      </p>

      {/* Speaker card */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 items-center">
        {/* Avatar placeholder with gold frame */}
        <div
          className="relative aspect-[3/4] w-full max-w-[260px] mx-auto border flex flex-col items-center justify-center overflow-hidden group"
          style={{ backgroundColor: '#050505', borderColor: palette.border }}
        >
          <img 
            src="/images/placement.png" 
            alt="Mr. Deven Shah"
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

          {/* Corner accents */}
          <div
            className="absolute top-3 left-3 w-5 h-5 border-t border-l z-10"
            style={{ borderColor: palette.gold }}
          />
          <div
            className="absolute bottom-3 right-3 w-5 h-5 border-b border-r z-10"
            style={{ borderColor: palette.gold }}
          />

          <div className="absolute bottom-6 text-center w-full px-3 z-10">
            <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: palette.green }}>
              Clearance: Guest Expert
            </p>
            <p className="font-mono text-[9px]" style={{ color: palette.textMuted }}>
              ID: DCG-2025-DS
            </p>
          </div>
        </div>

        {/* Text details */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="space-y-4 font-sans text-sm md:text-base text-zinc-300 leading-relaxed max-w-xl mb-8">
            <p>
              Mr. Deven Shah brought structured clarity to one of the most anxiety-inducing
              chapters of student life—the placement season. His session was less a lecture and
              more a <span style={{ color: palette.gold }}>strategy session for closers</span>.
            </p>
            <p>
              Drawing on real-world examples and battle-tested frameworks, he walked students
              through what top firms actually look for: not just credentials, but the ability to
              communicate value, adapt under pressure, and position themselves with precision.
            </p>
          </div>

          {/* Stat cards */}
          <div
            className="grid grid-cols-2 gap-4 mb-8 w-full max-w-sm mx-auto lg:mx-0"
          >
            {[
              { label: 'Expertise', value: 'Placements & Strategy' },
              { label: 'Status', value: 'Engaged' },
            ].map((s, i) => (
              <div
                key={i}
                className="p-4 border"
                style={{ backgroundColor: `${palette.cardBg}50`, borderColor: `${palette.border}80` }}
              >
                <p
                  className="font-mono text-[8px] uppercase tracking-widest mb-1"
                  style={{ color: palette.textMuted }}
                >
                  {s.label}
                </p>
                <p className="font-serif text-base text-white">{s.value}</p>
              </div>
            ))}
          </div>

          <a
            href="https://www.linkedin.com/search/results/all/?keywords=Deven+Shah"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 border hover:border-[#EDCBA8] bg-zinc-900/50 hover:bg-[#EDCBA8]/10 transition-all duration-300 group mx-auto lg:mx-0"
            style={{ borderColor: palette.border }}
          >
            <Linkedin size={18} className="text-zinc-500 group-hover:text-[#EDCBA8] transition-colors" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white whitespace-nowrap">
              View on LinkedIn
            </span>
          </a>
        </div>
      </div>
    </motion.div>
  </section>
);

/* ─────────────────── KEY TAKEAWAYS ─────────────────── */
const KeyTakeaways = () => {
  const takeaways = [
    {
      Icon: FileText,
      title: 'Impactful Resumes',
      desc: 'Craft resumes that cut through the noise—structured frameworks to present your story the way recruiters actually read them.',
    },
    {
      Icon: Target,
      title: 'Interview Mastery',
      desc: 'Master the strategy behind answering tough interview questions: from behavioural rounds to case-study stress tests.',
    },
    {
      Icon: TrendingUp,
      title: 'In-Demand Skills',
      desc: 'Identify and develop the professional competencies that top firms consistently seek in entry-level consultants.',
    },
    {
      Icon: Star,
      title: 'Standing Out',
      desc: 'Practical tactics to differentiate yourself in a hyper-competitive placement scenario—before and during the process.',
    },
  ];

  return (
    <section
      className="py-20 md:py-28 px-6 border-t relative"
      style={{ backgroundColor: palette.bg, borderColor: palette.border }}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at bottom left, #EDCBA8 0%, transparent 50%)',
        }}
      />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p
            className="font-mono text-[10px] uppercase tracking-[0.4em] mb-4"
            style={{ color: palette.green }}
          >
            Session Intelligence
          </p>
          <h2
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter"
            style={{ color: palette.gold }}
          >
            Key Takeaways
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {takeaways.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.12 }}
              className="group relative border p-8 flex flex-col gap-4 overflow-hidden transition-colors hover:bg-zinc-900"
              style={{ backgroundColor: palette.cardBg, borderColor: palette.border }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: palette.gold }}
              />
              <div
                className="w-10 h-10 flex items-center justify-center border"
                style={{ borderColor: `${palette.gold}40` }}
              >
                <t.Icon size={20} style={{ color: palette.gold }} />
              </div>
              <h3
                className="font-black text-lg uppercase tracking-tight"
                style={{ color: palette.gold }}
              >
                {t.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: palette.textMuted }}>
                {t.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────── EVENT IMPACT ─────────────────── */
const EventImpact = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const phases = [
    {
      tag: 'Overview',
      title: 'A Strong Opening Move',
      desc: 'DJS Consulting Group successfully conducted its first event of the year. The Placement & Strategy Masterclass marked a strong debut—showcasing seamless coordination and execution by both the Core and Co-Committee members.',
    },
    {
      tag: 'Highlights',
      title: 'Enthusiastic Turnout',
      desc: 'The masterclass witnessed active participation and engaging discussions throughout. Mr. Shah provided practical advice supported by real-world examples and structured frameworks, helping students understand what companies truly look for in candidates.',
    },
    {
      tag: 'Impact',
      title: 'A Clear Roadmap',
      desc: "The session offered students a clear roadmap to approach placements with confidence and clarity. Attendees gained actionable insights on positioning themselves as strong candidates for top firms.",
    },
    {
      tag: 'Looking Ahead',
      title: 'Building the Ecosystem',
      desc: 'DJS Consulting Group looks forward to hosting more impactful sessions and continuing to build a strong learning ecosystem for students. This event was just the beginning.',
    },
  ];

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-32 px-6 relative border-t"
      style={{ backgroundColor: palette.bg, borderColor: palette.border }}
    >
      <div className="max-w-4xl mx-auto relative">
        <h2
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-center mb-16 md:mb-24"
          style={{ color: palette.gold }}
        >
          Event Chronicle
        </h2>

        {/* Timeline line */}
        <div
          className="absolute left-[27px] md:left-1/2 md:-translate-x-1/2 top-[160px] md:top-[200px] bottom-0 w-[2px]"
          style={{ backgroundColor: palette.border }}
        >
          <motion.div
            className="w-full origin-top"
            style={{ height: lineHeight, backgroundColor: palette.green }}
          />
        </div>

        <div className="space-y-16 md:space-y-24">
          {phases.map((phase, i) => (
            <div
              key={i}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div
                className="absolute left-[23px] md:left-1/2 md:-translate-x-1/2 w-[10px] h-[10px] rounded-full z-10"
                style={{ backgroundColor: palette.gold, outline: `4px solid ${palette.bg}` }}
              />

              <div
                className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                  i % 2 === 0 ? 'md:text-right' : 'md:text-left'
                }`}
              >
                <p
                  className="font-mono text-[10px] md:text-xs uppercase tracking-widest mb-2"
                  style={{ color: palette.green }}
                >
                  {phase.tag}
                </p>
                <h3
                  className="text-xl md:text-3xl font-black uppercase mb-4"
                  style={{ color: palette.gold }}
                >
                  {phase.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed" style={{ color: palette.textMuted }}>
                  {phase.desc}
                </p>
              </div>
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────── ACKNOWLEDGEMENT ─────────────────── */
const Acknowledgement = () => (
  <section
    className="py-20 md:py-28 px-6 border-t relative flex justify-center items-center overflow-hidden"
    style={{ backgroundColor: '#020202', borderColor: palette.border }}
  >
    <div
      className="absolute inset-0 opacity-10 pointer-events-none"
      style={{
        background: 'radial-gradient(circle at center, #EDCBA8 0%, transparent 50%)',
      }}
    />

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9 }}
      className="relative z-10 max-w-3xl w-full text-center flex flex-col items-center"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="h-px w-12 md:w-20" style={{ backgroundColor: palette.border }} />
        <Users size={20} style={{ color: palette.gold }} />
        <div className="h-px w-12 md:w-20" style={{ backgroundColor: palette.border }} />
      </div>

      <p className="font-mono text-[10px] uppercase tracking-[0.4em] mb-4" style={{ color: palette.green }}>
        With Gratitude
      </p>
      <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8" style={{ color: palette.gold }}>
        Acknowledgement
      </h2>

      <blockquote
        className="font-serif text-base md:text-xl leading-relaxed mb-8 italic border-l-4 pl-6 py-2 text-left max-w-2xl"
        style={{ color: 'rgba(255,255,255,0.75)', borderColor: palette.gold }}
      >
        We extend our sincere gratitude to{' '}
        <span style={{ color: palette.gold }}>Mr. Deven Shah</span> for guiding our students
        and to all participants for their enthusiasm and engagement. As our first event, it
        marked a strong start for the team, showcasing seamless coordination and execution by
        both the Core and Co-Committee members.
      </blockquote>

      <div
        className="h-[2px] w-20 mb-8"
        style={{ background: `linear-gradient(to right, transparent, ${palette.gold}, transparent)` }}
      />

      <p
        className="font-black text-base md:text-xl uppercase tracking-widest"
        style={{ color: palette.green }}
      >
        Think Strategically. Win Confidently.
      </p>
    </motion.div>
  </section>
);

/* ─────────────────── ROOT EXPORT ─────────────────── */
export default function PlacementMasterclass() {
  return (
    <main
      className="font-sans flex flex-col min-h-screen pb-0"
      style={{ backgroundColor: palette.bg }}
    >
      <Hero />
      <SpeakerDossier />
      <KeyTakeaways />
      <EventImpact />
      <Acknowledgement />
    </main>
  );
}
