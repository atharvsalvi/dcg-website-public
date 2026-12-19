'use client'

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, User, ArrowUpRight, ImageOff } from 'lucide-react';
import { PAST_EVENTS } from '@/data/pastEvents';

const gold = '#EDCBA8';
const green = '#22c55e';
const muted = '#9ca3af';
const border = '#374151';

export default function PastEventsSection() {

  return (
    <section
      className="relative w-full py-20 md:py-28 px-6 border-t overflow-hidden"
      style={{ backgroundColor: '#000000', borderColor: border }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#EDCBA8 1px, transparent 1px), linear-gradient(90deg, #EDCBA8 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Gold glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] blur-[130px] opacity-8 pointer-events-none"
        style={{ backgroundColor: '#EDCBA8' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-12 md:w-24" style={{ backgroundColor: border }} />
            <p className="font-mono text-[10px] uppercase tracking-[0.4em]" style={{ color: gold }}>
              DCG Archive
            </p>
            <div className="h-px w-12 md:w-24" style={{ backgroundColor: border }} />
          </div>
          <h2
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4"
            style={{ color: gold }}
          >
            Past Events
          </h2>
          <p className="text-sm max-w-md" style={{ color: muted }}>
            A chronicle of impactful sessions and experiences hosted by DJS Consulting Group.
          </p>
        </motion.div>

        {/* ── Card Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PAST_EVENTS.map((event, i) => (
            <Link key={event.slug} href={`/pastevents/${event.slug}`} className="block">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative flex flex-col rounded-2xl border overflow-hidden cursor-pointer transition-all duration-500 hover:border-[#EDCBA8]/40 hover:shadow-[0_0_50px_-15px_rgba(237,203,168,0.25)] hover:-translate-y-1 h-full"
                style={{ backgroundColor: '#0d1117', borderColor: border }}
              >
              {/* ── Cover Image / Placeholder ── */}
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0a0f16]">
                {event.coverImage ? (
                  <img
                    src={event.coverImage}
                    alt={event.title}
                    className="w-full h-full object-cover transition-all duration-700 scale-100 group-hover:scale-105"
                  />
                ) : null}

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/20 to-transparent" />

                {/* Status badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className="font-mono text-[9px] uppercase tracking-widest px-2 py-1 rounded-md border"
                    style={{ color: green, borderColor: `${green}30`, backgroundColor: `${green}12` }}
                  >
                    Concluded
                  </span>
                </div>

                {/* Arrow icon top-right on hover */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center border"
                    style={{ backgroundColor: `${gold}15`, borderColor: `${gold}30` }}
                  >
                    <ArrowUpRight className="w-4 h-4" style={{ color: gold }} />
                  </div>
                </div>
              </div>

              {/* ── Card Body ── */}
              <div className="flex flex-col flex-1 p-5 gap-3">
                {/* Tag */}
                <p className="font-mono text-[9px] uppercase tracking-widest" style={{ color: muted }}>
                  {event.tag}
                </p>

                {/* Title */}
                <h3
                  className="text-lg font-black uppercase tracking-tight leading-tight group-hover:text-[#EDCBA8] transition-colors duration-300"
                  style={{ color: '#fff' }}
                >
                  {event.title}
                </h3>

                {/* Subtitle */}
                <p className="text-xs font-mono" style={{ color: `${gold}90` }}>
                  {event.subtitle}
                </p>

                {/* Divider */}
                <div className="h-px w-full" style={{ backgroundColor: `${border}80` }} />

                {/* Meta row */}
                <div className="flex flex-wrap gap-3">
                  {event.speaker && (
                    <div className="flex items-center gap-1.5">
                      <User className="w-3 h-3" style={{ color: gold }} />
                      <span className="font-mono text-[10px]" style={{ color: muted }}>
                        {event.speaker}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" style={{ color: gold }} />
                    <span className="font-mono text-[10px]" style={{ color: muted }}>
                      {event.date}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-auto pt-3">
                  <div
                    className="w-full py-2.5 rounded-xl border text-center font-mono text-[10px] uppercase tracking-widest transition-all duration-300 group-hover:bg-[#EDCBA8] group-hover:text-black group-hover:border-[#EDCBA8]"
                    style={{ borderColor: `${gold}30`, color: gold, backgroundColor: `${gold}08` }}
                  >
                    View Full Recap
                  </div>
                </div>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8]/0 group-hover:via-[#EDCBA8]/60 to-transparent transition-all duration-500" />
            </motion.div>
          </Link>
          ))}

          {/* ── "Coming Soon" placeholder card ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: PAST_EVENTS.length * 0.1 }}
            className="relative flex flex-col rounded-2xl border overflow-hidden"
            style={{ backgroundColor: '#080b10', borderColor: `${border}50`, borderStyle: 'dashed' }}
          >
            <div className="flex-1 flex flex-col items-center justify-center p-10 gap-4 min-h-[260px]">
              <div
                className="w-12 h-12 rounded-full border flex items-center justify-center opacity-30"
                style={{ borderColor: gold }}
              >
                <span className="text-2xl font-black" style={{ color: gold }}>+</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-center opacity-30" style={{ color: gold }}>
                More events coming soon
              </p>
            </div>
          </motion.div>
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center font-mono text-[10px] uppercase tracking-widest mt-12"
          style={{ color: `${muted}50` }}
        >
          Stay tuned · DCG hosts sessions year-round
        </motion.p>
      </div>
    </section>
  );
}
