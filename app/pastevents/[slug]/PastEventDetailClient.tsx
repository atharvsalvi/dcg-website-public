'use client'

import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  User,
  Calendar,
  Linkedin,
  ImageOff,
  FileText,
  Target,
  TrendingUp,
  Star,
  type LucideIcon,
} from 'lucide-react';
import type { PastEvent } from '@/data/pastEvents';

/* ─── Palette ─── */
const gold = '#EDCBA8';
const green = '#22c55e';
const muted = '#9ca3af';
const border = '#374151';
const cardBg = '#111827';

/* ─── Icon map ─── */
const ICON_MAP: Record<string, LucideIcon> = {
  FileText, Target, TrendingUp, Star,
};

/* ─── Props ─── */
type Props = { event: PastEvent };

export default function PastEventDetailClient({ event }: Props) {
  const router = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">

      {/* ══════════════ HERO ══════════════ */}
      <section
        ref={heroRef}
        className="relative w-full min-h-[70vh] md:min-h-[80vh] flex flex-col justify-end overflow-hidden"
      >
        {/* Parallax image or gradient backdrop */}
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          {event.coverImage ? (
            <img
              src={event.coverImage}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          ) : (
            /* No-image hero — premium dark gradient */
            <div className="w-full h-full bg-[#050810]">
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  background: `radial-gradient(ellipse 80% 60% at 50% 0%, rgba(237,203,168,0.18) 0%, transparent 70%)`,
                }}
              />
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage: `linear-gradient(45deg, #EDCBA8 1px, transparent 1px), linear-gradient(-45deg, #EDCBA8 1px, transparent 1px)`,
                  backgroundSize: '40px 40px',
                }}
              />
              {/* Large watermark text */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none overflow-hidden">
                <span className="font-black text-[18vw] uppercase whitespace-nowrap text-white leading-none">
                  DCG
                </span>
              </div>
            </div>
          )}
        </motion.div>

        {/* Gradient overlay (always) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => router.push('/pastevents')}
          className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-black/50 backdrop-blur-sm hover:border-[#EDCBA8]/40 hover:bg-[#EDCBA8]/10 transition-all duration-300 group"
        >
          <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-[#EDCBA8] transition-colors" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 group-hover:text-[#EDCBA8] transition-colors">
            Back
          </span>
        </motion.button>

        {/* Hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 px-6 sm:px-10 pb-14 md:pb-20 max-w-5xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span
                className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md border"
                style={{ color: green, borderColor: `${green}30`, backgroundColor: `${green}12` }}
              >
                Concluded
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: muted }}>
                {event.tag}
              </span>
            </div>

            <h1
              className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-5"
              style={{ color: '#ffffff' }}
            >
              {event.title}
            </h1>

            <p className="font-mono text-sm" style={{ color: gold }}>
              {event.subtitle}
            </p>

            {/* Meta row */}
            <div className="flex flex-wrap gap-4 mt-6">
              {event.speaker && (
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" style={{ color: gold }} />
                  <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    {event.speaker}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" style={{ color: gold }} />
                <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {event.date}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════ BODY ══════════════ */}
      <div className="relative z-10">

        {/* ── Overview ── */}
        <section
          className="py-16 md:py-20 px-6 border-b"
          style={{ borderColor: border, backgroundColor: '#030508' }}
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75 }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] mb-4" style={{ color: gold }}>
                Overview
              </p>
              <p className="text-lg md:text-xl leading-relaxed font-light" style={{ color: 'rgba(255,255,255,0.8)' }}>
                {event.overview}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Speaker Dossier (if speaker exists) ── */}
        {event.speaker && (
          <section
            className="py-16 md:py-20 px-6 border-b overflow-hidden"
            style={{ borderColor: border, backgroundColor: '#020204' }}
          >
            {/* Background watermark */}
            <div className="absolute left-0 right-0 flex justify-center opacity-[0.025] select-none pointer-events-none overflow-hidden">
              <span className="font-black text-[12vw] uppercase whitespace-nowrap text-white">
                SPEAKER
              </span>
            </div>
            <div className="max-w-5xl mx-auto relative z-10">
              <div className="flex items-center gap-4 mb-10">
                <div className="h-px flex-1" style={{ backgroundColor: border }} />
                <p className="font-mono text-[10px] uppercase tracking-[0.4em]" style={{ color: gold }}>
                  The Speaker
                </p>
                <div className="h-px flex-1" style={{ backgroundColor: border }} />
              </div>

              <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center md:items-start">
                {/* Avatar frame */}
                <div
                  className="relative flex-shrink-0 w-36 h-44 border flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: '#050505', borderColor: border }}
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{ background: `radial-gradient(ellipse, rgba(237,203,168,0.2) 0%, transparent 70%)` }}
                  />
                  <User className="w-12 h-12 opacity-10" style={{ color: gold }} />
                  {/* corner accents */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t border-l" style={{ borderColor: gold }} />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r" style={{ borderColor: gold }} />
                  <div className="absolute bottom-0 left-0 right-0 p-2 text-center">
                    <p className="font-mono text-[8px] uppercase tracking-widest" style={{ color: green }}>Guest Expert</p>
                  </div>
                </div>

                {/* Speaker text */}
                <div className="flex flex-col text-center md:text-left items-center md:items-start">
                  <h2
                    className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-2"
                    style={{ color: '#ffffff' }}
                  >
                    {event.speaker.split(' ').slice(0, -1).join(' ')}{' '}
                    <span style={{ color: gold }}>{event.speaker.split(' ').slice(-1)}</span>
                  </h2>
                  {event.speakerRole && (
                    <p
                      className="font-mono text-xs uppercase tracking-widest mb-8 pb-4 border-b"
                      style={{ color: muted, borderColor: border }}
                    >
                      {event.speakerRole}
                    </p>
                  )}

                  <div className="space-y-4 text-sm md:text-base leading-relaxed max-w-xl mb-8" style={{ color: muted }}>
                    <p>
                      {event.speaker} brought structured clarity to one of the most anxiety-inducing
                      chapters of student life. Their session was less a lecture and more a{' '}
                      <span style={{ color: gold }}>strategy session for closers.</span>
                    </p>
                    <p>
                      Drawing on real-world examples and battle-tested frameworks, they walked students
                      through what top firms actually look for: not just credentials, but the ability
                      to communicate value, adapt under pressure, and position themselves with precision.
                    </p>
                  </div>

                  {event.speakerLinkedin && (
                    <a
                      href={event.speakerLinkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-3 px-6 py-3 border hover:border-[#EDCBA8] bg-zinc-900/50 hover:bg-[#EDCBA8]/10 transition-all duration-300 group"
                      style={{ borderColor: border }}
                    >
                      <Linkedin className="w-4 h-4 text-zinc-500 group-hover:text-[#EDCBA8] transition-colors" />
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                        View on LinkedIn
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Event Highlights ── */}
        <section
          className="py-16 md:py-20 px-6 border-b"
          style={{ borderColor: border, backgroundColor: '#030508' }}
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75 }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] mb-8" style={{ color: gold }}>
                Event Highlights
              </p>
              <ul className="space-y-4">
                {event.highlights.map((h, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 text-sm md:text-base leading-relaxed"
                    style={{ color: 'rgba(255,255,255,0.75)' }}
                  >
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: green }} />
                    {h}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* ── Gallery (if images exist) ── */}
        {event.galleryImages && event.galleryImages.length > 0 && (
          <section
            className="py-16 md:py-20 px-6 border-b"
            style={{ borderColor: border, backgroundColor: '#020204' }}
          >
            <div className="max-w-6xl mx-auto">
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] mb-8" style={{ color: gold }}>
                Gallery
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {event.galleryImages.map((img, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-zinc-900 group"
                  >
                    <img
                      src={img}
                      alt={`${event.title} gallery ${i + 1}`}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    />
                    {/* Subtle overlay on hover */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Key Takeaways ── */}
        <section
          className="py-16 md:py-20 px-6 border-b"
          style={{ borderColor: border, backgroundColor: '#000000' }}
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75 }}
              className="text-center mb-12"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] mb-3" style={{ color: green }}>
                Session Intelligence
              </p>
              <h2
                className="text-3xl md:text-5xl font-black uppercase tracking-tighter"
                style={{ color: gold }}
              >
                Key Takeaways
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {event.takeaways.map((t, i) => {
                const Icon = ICON_MAP[t.icon] ?? FileText;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group relative border p-6 flex flex-col gap-4 overflow-hidden transition-colors hover:bg-zinc-900"
                    style={{ backgroundColor: cardBg, borderColor: border }}
                  >
                    <div className="absolute top-0 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-500" style={{ backgroundColor: gold }} />
                    <div
                      className="w-9 h-9 flex items-center justify-center border"
                      style={{ borderColor: `${gold}40` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: gold }} />
                    </div>
                    <h3 className="font-black text-sm uppercase tracking-tight" style={{ color: gold }}>
                      {t.title}
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: muted }}>
                      {t.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Impact ── */}
        <section
          className="py-16 md:py-20 px-6 border-b"
          style={{ borderColor: border, backgroundColor: '#030508' }}
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75 }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] mb-4" style={{ color: gold }}>
                Impact
              </p>
              <p className="text-lg md:text-xl leading-relaxed font-light" style={{ color: 'rgba(255,255,255,0.8)' }}>
                {event.impact}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Acknowledgement ── */}
        <section
          className="py-16 md:py-24 px-6 relative overflow-hidden flex justify-center items-center"
          style={{ backgroundColor: '#020204' }}
        >
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ background: 'radial-gradient(circle at center, #EDCBA8 0%, transparent 50%)' }}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9 }}
            className="relative z-10 max-w-3xl text-center flex flex-col items-center"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 md:w-20" style={{ backgroundColor: border }} />
              <p className="font-mono text-[10px] uppercase tracking-[0.4em]" style={{ color: gold }}>
                With Gratitude
              </p>
              <div className="h-px w-12 md:w-20" style={{ backgroundColor: border }} />
            </div>

            <blockquote
              className="font-serif text-base md:text-xl leading-relaxed italic border-l-4 pl-6 py-2 text-left mb-10"
              style={{ borderColor: gold, color: 'rgba(255,255,255,0.75)' }}
            >
              {event.acknowledgement}
            </blockquote>

            <div
              className="h-[2px] w-20 mb-8"
              style={{ background: `linear-gradient(to right, transparent, ${gold}, transparent)` }}
            />

            {event.closingLine && (
              <p className="font-black text-sm md:text-lg uppercase tracking-widest" style={{ color: green }}>
                {event.closingLine}
              </p>
            )}

            {/* Back button */}
            <button
              onClick={() => router.push('/pastevents')}
              className="mt-10 flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:border-[#EDCBA8]/40 hover:bg-[#EDCBA8]/10 transition-all duration-300 group"
            >
              <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-[#EDCBA8] transition-colors" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 group-hover:text-[#EDCBA8] transition-colors">
                Back to Events
              </span>
            </button>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
