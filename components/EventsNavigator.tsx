'use client'

import React, { useState } from 'react';
import Nexus from './Nexus';
import dynamic from 'next/dynamic';
import { Compass, Scale, Gavel } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Specter = dynamic(() => import('./Specter'));
const Seminar = dynamic(() => import('./Seminar'));

type TabId = 'nexus' | 'specter' | 'seminar';

// Each tab's label position is at the exact geometric centroid of its SVG segment.
// Segment angles: seminar=0-60°, nexus=60-120°, specter=120-180°
// Centroid midpoint angle at radius ~150 from centre (250,250):
const TABS = [
  {
    id: 'seminar' as TabId, label: 'SEMINAR', sub: 'Guest Lecture', Icon: Gavel,
    left: '76%', top: '65%'
  },      // Right Side
  {
    id: 'nexus' as TabId, label: 'NEXUS', sub: 'Case Competition', Icon: Compass,
    left: '50%', top: '80%'
  },      // Middle (Center)
  {
    id: 'specter' as TabId, label: 'SPECTER', sub: 'Strategy Battle', Icon: Scale,
    left: '24%', top: '65%'
  },      // Left Side
];

// Disc rotation to bring each tab's segment to bottom-center (90° position)
const ROT: Record<TabId, number> = { seminar: 60, nexus: 0, specter: -60 };
const SPR = { type: 'spring' as const, stiffness: 75, damping: 18 };

// SVG geometry constants
const CX = 250, CY = 250;

export default function EventsNavigator() {
  const [activeTab, setActiveTab] = useState<TabId>('nexus');

  return (
    <div className="w-full relative z-10 flex flex-col items-center flex-grow pt-16 pb-16 min-h-screen" style={{ backgroundColor: '#000000' }}>

      {/* ── SEAMLESS GLOBAL BACKGROUND ──
           This renders underneath both the navigator dial AND the event content,
           making them look exactly like a single unified application. */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0" style={{
        backgroundImage: `linear-gradient(#374151 1px, transparent 1px), linear-gradient(90deg, #374151 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] blur-[150px] rounded-full opacity-20 pointer-events-none z-0" style={{ backgroundColor: '#14532d' }} />

      <div className="flex justify-center w-full relative z-40 mb-4 px-4 sm:px-6">
        <div className="relative mx-auto overflow-hidden w-full max-w-[500px] aspect-[2/1]">

          {/* ── LAYER 1: ROTATING DISC (SVG) ── */}
          <motion.div
            className="absolute top-[-100%] left-0 w-full aspect-square"
            style={{ transformOrigin: '50% 50%', zIndex: 10 }}
            animate={{ rotate: ROT[activeTab] }}
            transition={SPR}
          >
            <svg viewBox="0 0 500 500" width="100%" height="100%"
              style={{ pointerEvents: 'none', position: 'absolute', inset: 0 }}>
              <defs>
                <filter id="gl" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="5" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <radialGradient id="labelGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF5E6" />
                  <stop offset="85%" stopColor="#EDCBA8" />
                  <stop offset="100%" stopColor="#c6a884" />
                </radialGradient>
                {/* Hyper-realistic Deep Charcoal Wax Gradient */}
                <radialGradient id="waxGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#222" />
                  <stop offset="40%" stopColor="#111" />
                  <stop offset="80%" stopColor="#080808" />
                  <stop offset="100%" stopColor="#050505" />
                </radialGradient>
              </defs>

              {/* Base Wax & Outer Edge - Charcoal Black */}
              <circle cx={CX} cy={CY} r={220} fill="url(#waxGrad)" />
              <circle cx={CX} cy={CY} r={218} fill="none" stroke="#2a2a2a" strokeWidth={2} />

              {/* Outer Lip edge */}
              <circle cx={CX} cy={CY} r={214} fill="none" stroke="#111" strokeWidth={7} />

              {/* Ultra-dense micro grooves (Track lines) */}
              {Array.from({ length: 85 }).map((_, i) => (
                <circle key={i} cx={CX} cy={CY} r={72 + i * 1.65} fill="none"
                  stroke={i % 12 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.5)'}
                  strokeWidth={i % 12 === 0 ? 0.7 : 1.2} />
              ))}

              {/* The "Tracks" - Visual Separators on a Vinyl Record */}
              {[115, 160, 200].map((r, i) => (
                <g key={`t-${r}`}>
                  <circle cx={CX} cy={CY} r={r} fill="none" stroke="#040404" strokeWidth={3.5} />
                  <circle cx={CX} cy={CY} r={r} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth={0.5} />
                </g>
              ))}

              {/* Solid Vintage Gold Paper Label */}
              <circle cx={CX} cy={CY} r={70} fill="url(#labelGrad)" />
              {/* Label Rim Detail */}
              <circle cx={CX} cy={CY} r={69} fill="none" stroke="#8a6e50" strokeWidth={1} />
              <circle cx={CX} cy={CY} r={66} fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth={0.5} strokeDasharray="2 2" />

              {/* Inner Label Thematic Ring (Dark Green from Suits palette) */}
              <circle cx={CX} cy={CY} r={37} fill="#0a2e1c" />
              <circle cx={CX} cy={CY} r={37} fill="none" stroke="#EDCBA8" strokeWidth={0.5} />

              {/* Center Spindle details */}
              <circle cx={CX} cy={CY} r={18} fill="#111" />
              <circle cx={CX} cy={CY} r={14} fill="#050505" />
              <circle cx={CX} cy={CY} r={8} fill="rgba(255,255,255,0.1)" />

              {/* The actual hole */}
              <circle cx={CX} cy={CY} r={4} fill="#000" />
            </svg>
          </motion.div>

          {/* ── LAYER 1.5: STATIC VINYL SHINE OVERLAY ── 
               The classic 45-degree angle reflection that stays static while record spins.
               This simulates real-world lighting hitting the micro-grooves. */}
          <div className="absolute top-[-100%] left-0 w-full aspect-square pointer-events-none z-15">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[88%] h-[88%] rounded-full opacity-90"
              style={{
                background: `conic-gradient(from 45deg at 50% 50%, 
                   transparent 0deg, 
                   rgba(255,255,255,0) 30deg, 
                   rgba(255,255,255,0.08) 45deg, 
                   rgba(237,203,168,0.15) 50deg, 
                   rgba(255,255,255,0.08) 55deg, 
                   rgba(255,255,255,0) 70deg, 
                   transparent 90deg,
                   transparent 210deg, 
                   rgba(255,255,255,0) 210deg, 
                   rgba(255,255,255,0.08) 225deg, 
                   rgba(237,203,168,0.15) 230deg, 
                   rgba(255,255,255,0.08) 235deg, 
                   rgba(255,255,255,0) 250deg, 
                   transparent 270deg)`
              }}
            />
          </div>

          {/* Removed EDGE FADES here to ensure the record rim stays sharp against the background */}

          {/* ── LAYER 3: LABELS (Synchronized Rotation) ── */}
          <motion.div
            className="absolute top-[-100%] left-0 w-full aspect-square pointer-events-none z-30"
            style={{ transformOrigin: '50% 50%' }}
            animate={{ rotate: ROT[activeTab] }}
            transition={SPR}
          >
            {TABS.map(tab => {
              const on = tab.id === activeTab;
              return (
                <div key={tab.id} className="absolute pointer-events-auto" style={{
                  left: tab.left, top: tab.top,
                  transform: 'translate(-50%, -50%)',
                }}>
                  <motion.button
                    className="flex flex-col items-center gap-0.5 sm:gap-1.5 cursor-pointer"
                    animate={{
                      rotate: -ROT[activeTab],
                      scale: on ? 1.15 : 0.92,
                      opacity: 1,
                    }}
                    transition={SPR}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <div className={`transition-all duration-300 ${on ? 'w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7' : 'w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-[22px] md:h-[22px]'}`}>
                      <tab.Icon
                        size="100%"
                        strokeWidth={on ? 2.2 : 2.0}
                        style={{
                          color: on ? '#FFF5E6' : '#FFEDD5',
                          filter: on
                            ? 'drop-shadow(0 0 12px rgba(255,245,230,1)) drop-shadow(0 0 24px rgba(237,203,168,0.8))'
                            : 'drop-shadow(0 0 8px rgba(237,203,168,0.8)) drop-shadow(0 0 16px rgba(198,168,124,0.5))',
                          transition: 'color 0.3s, filter 0.3s',
                        }}
                      />
                    </div>
                    <span className={`font-serif tracking-[0.3em] font-bold uppercase ${on ? 'text-[9px] sm:text-[12px] md:text-[16px]' : 'text-[7px] sm:text-[9px] md:text-[13px]'}`} style={{
                      color: on ? '#FFF5E6' : '#FFEDD5',
                      textShadow: on
                        ? '0 0 8px rgba(255,245,230,1), 0 0 20px rgba(237,203,168,0.9), 0 0 36px rgba(198,168,124,0.5)'
                        : '0 0 6px rgba(237,203,168,0.8), 0 0 14px rgba(198,168,124,0.5)',
                      transition: 'color 0.3s, font-size 0.3s, text-shadow 0.3s',
                    }}>
                      {tab.label}
                    </span>
                    {/* Subtitle inline — mobile only, sits directly below the title */}
                    {on && (
                      <span
                        className="block sm:hidden text-[6px] tracking-[0.2em] font-mono whitespace-nowrap mt-0.5"
                        style={{ color: '#EDCBA8', textShadow: '0 0 8px rgba(237,203,168,0.4)' }}
                      >
                        {tab.sub.toUpperCase()}
                      </span>
                    )}
                  </motion.button>
                </div>
              );
            })}
          </motion.div>

          {/* Subtitle — static HTML outside rotating div, desktop only */}
          <div className="hidden sm:block absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.span key={activeTab}
                initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.22 }}
                className="text-[10px] tracking-[0.3em] font-mono whitespace-nowrap font-semibold"
                style={{
                  color: '#EDCBA8',
                  textShadow: '0 0 8px rgba(237,203,168,0.4)'
                }}>
                {TABS.find(t => t.id === activeTab)?.sub.toUpperCase()}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="w-full min-h-screen">
        <AnimatePresence mode="wait">
          {activeTab === 'nexus' && (
            <motion.div key="nexus" initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.32 }}><Nexus /></motion.div>
          )}
          {activeTab === 'specter' && (
            <motion.div key="specter" initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.32 }}><Specter /></motion.div>
          )}
          {activeTab === 'seminar' && (
            <motion.div key="seminar" initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.32 }}><Seminar /></motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
