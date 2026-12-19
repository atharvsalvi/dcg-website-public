// Loader.tsx
'use client'

import React, { memo } from "react";

const Loader = memo(() => {
  return (
    <div className="loader-container">
      <style>{`
        .loader-container {
          position: fixed;
          inset: 0;
          z-index: 999999;
          background-color: #000000;
          display: flex;
          align-items: center;
          justify-content: center;
          contain: strict;
          will-change: opacity;
        }

        .loader-svg {
          width: 90px;
          height: 90px;
          transform: translate3d(0, 0, 0);
          will-change: transform;
          filter: drop-shadow(0 0 15px rgba(239, 213, 180, 0.15));
        }

        .core-glow {
          fill: url(#coreGradient);
          transform-origin: center;
          will-change: transform, opacity;
          animation: corePulse 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate;
        }

        .trace-ring-outer {
          fill: none;
          stroke: url(#goldGradient);
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-dasharray: 120 180;
          transform-origin: center;
          will-change: transform;
          animation: ringSpin 4s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;
        }

        .trace-ring-inner {
          fill: none;
          stroke: url(#emeraldGradient);
          stroke-width: 4;
          stroke-linecap: round;
          stroke-dasharray: 150;
          stroke-dashoffset: 150;
          transform-origin: center;
          will-change: stroke-dashoffset, transform;
          animation: 
            ringDraw 2s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate,
            ringSpinReverse 3s linear infinite;
        }

        .accent-diamond {
          fill: #EFD5B4;
          transform-origin: center;
          will-change: transform, opacity, filter;
          animation: diamondBreathe 2s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate;
        }

        @keyframes corePulse {
          0% { transform: scale(0.6) translateZ(0); opacity: 0.4; }
          100% { transform: scale(1.15) translateZ(0); opacity: 0.95; }
        }

        @keyframes ringDraw {
          0% { stroke-dashoffset: 140; }
          100% { stroke-dashoffset: 30; }
        }

        @keyframes ringSpin {
          0% { transform: rotate(0deg) translateZ(0); }
          100% { transform: rotate(360deg) translateZ(0); }
        }

        @keyframes ringSpinReverse {
          0% { transform: rotate(360deg) translateZ(0); }
          100% { transform: rotate(0deg) translateZ(0); }
        }

        @keyframes diamondBreathe {
          0% { transform: scale(0.5) rotate(45deg) translateZ(0); opacity: 0.6; }
          100% { transform: scale(1.2) rotate(45deg) translateZ(0); opacity: 1; filter: drop-shadow(0 0 8px rgba(239, 213, 180, 0.6)); }
        }
      `}</style>

      <svg viewBox="0 0 100 100" className="loader-svg" aria-hidden="true">
        <defs>
          <linearGradient id="coreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#07120c" />
            <stop offset="50%" stopColor="#113126" />
            <stop offset="100%" stopColor="#23614d" />
          </linearGradient>
          <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3a6045" />
            <stop offset="100%" stopColor="#7ba385" />
          </linearGradient>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c5a059" />
            <stop offset="50%" stopColor="#EFD5B4" />
            <stop offset="100%" stopColor="#8b6d33" />
          </linearGradient>
        </defs>

        {/* Deep emerald pulsing background */}
        <circle cx="50" cy="50" r="24" className="core-glow" />
        
        {/* Inner dynamic emerald tracking ring */}
        <circle cx="50" cy="50" r="32" className="trace-ring-inner" />
        
        {/* Outer elegant gold tracking ring */}
        <circle cx="50" cy="50" r="42" className="trace-ring-outer" />
        
        {/* Royal glowing diamond center accent replacing the dot */}
        <rect x="47" y="47" width="6" height="6" className="accent-diamond" />
      </svg>
    </div>
  );
});

Loader.displayName = "Loader";

export default Loader;
