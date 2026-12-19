"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProfessionalVentureBriefcase() {
  const [phase, setPhase] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [depthMultiplier, setDepthMultiplier] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      setDepthMultiplier(window.innerWidth < 768 ? 0.6 : 1);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const zStep = 3 * depthMultiplier;
  const zTop = 30 * depthMultiplier;

  const colors = {
    background: "#0a0a0c",
    leather: "#1c1c1e",
    leatherDark: "#0d0d0f",
    leatherEdge: "#2a2a2c",
    gold: "#d4af37",
    goldHighlight: "#fbe8a6",
    goldDark: "#997a00",
    cyan: "#03b3c3",
    red: "#cc0000",
  };

  const handleContainerTrigger = () => {
    if (phase === 0) setPhase(1);
  };

  const handleScannerClick = (e: React.PointerEvent | React.MouseEvent) => {
    e.stopPropagation();
    if (phase === 1) {
      setPhase(2);
      setTimeout(() => {
        setPhase(3);
        setTimeout(() => {
          setPhase(4);
        }, 600);
      }, 1500);
    }
  };

  const openDocument = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (phase === 4) {
      setIsExpanded(true);
    }
  };

  return (
    <>
      <section
        className="relative min-h-[100vh] w-full flex flex-col items-center justify-center overflow-hidden [perspective:2500px] py-24"
        style={{ backgroundColor: colors.background }}
      >
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <div className="w-[600px] h-[600px] lg:w-[1000px] lg:h-[1000px] bg-white/5 rounded-full blur-[120px] lg:blur-[180px]" />
        </div>

        <div className="absolute top-10 w-full text-center z-20 pointer-events-none">
          <AnimatePresence mode="wait">
            {phase === 0 && (
              <motion.p
                key="0"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-mono text-xs md:text-sm lg:text-base tracking-[0.4em] uppercase"
                style={{ color: colors.cyan }}
              >
                <span className="hidden md:inline">
                  Scroll or Click to Initialize
                </span>
                <span className="inline md:hidden">Tap to Initialize</span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          onViewportEnter={() => {
            if (phase === 0) setPhase(1);
          }}
          viewport={{ margin: "-200px" }}
          className="absolute w-1 h-1"
        />

        <motion.div
          onTap={handleContainerTrigger}
          className={`relative w-[340px] h-[240px] md:w-[640px] md:h-[420px] lg:w-[800px] lg:h-[480px] xl:w-[960px] xl:h-[540px] ${phase === 0 ? "cursor-pointer" : ""}`}
          style={{ transformStyle: "preserve-3d" }}
          animate={{
            rotateX: phase === 0 ? -15 : 65,
            rotateY: phase === 0 ? -25 : 0,
            rotateZ: phase === 0 ? 180 : 0,
            y: phase === 0 ? 20 : phase === 4 ? 60 : 20,
            scale: phase === 0 ? 0.85 : 1,
          }}
          transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Base of Briefcase */}
          <div
            style={{
              transformStyle: "preserve-3d",
              transform: "translateZ(-1px)",
            }}
            className="absolute inset-0"
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={`base-${i}`}
                className="absolute inset-0 rounded-2xl md:rounded-3xl"
                style={{
                  backgroundColor:
                    i === 0 || i === 15 ? colors.leatherDark : colors.leather,
                  border: `1px solid ${colors.leatherEdge}`,
                  transform: `translateZ(${-i * zStep}px)`,
                  boxShadow: i === 15 ? "0 0 50px rgba(0,0,0,0.8)" : "none",
                }}
              />
            ))}

            {/* --- 3D BASE HANDLE (OPPOSITE SIDE) --- */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                transformStyle: "preserve-3d",
                transform: `translateZ(${-15 * zStep}px)`,
              }}
            >
              <div
                className="absolute bottom-[-30px] md:bottom-[-45px] lg:bottom-[-55px] left-1/2 -translate-x-1/2 w-40 md:w-56 lg:w-72 h-16 md:h-20 lg:h-24 flex justify-between items-start"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className="w-6 md:w-8 h-10 md:h-12 -mt-2 md:-mt-4 rounded-sm shadow-xl z-0"
                  style={{
                    background: `linear-gradient(to bottom, ${colors.goldHighlight}, ${colors.goldDark})`,
                    transform: "translateZ(-2px)",
                  }}
                />
                <div
                  className="w-6 md:w-8 h-10 md:h-12 -mt-2 md:-mt-4 rounded-sm shadow-xl z-0"
                  style={{
                    background: `linear-gradient(to bottom, ${colors.goldHighlight}, ${colors.goldDark})`,
                    transform: "translateZ(-2px)",
                  }}
                />

                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={`base-grip-${i}`}
                    className="absolute inset-0 rounded-b-[2rem] md:rounded-b-[3rem] border-[14px] md:border-[18px] lg:border-[22px]"
                    style={{
                      borderColor:
                        i === 7 ? colors.leather : colors.leatherDark,
                      borderTopColor: "transparent",
                      transform: `translateZ(${-i * (2 * depthMultiplier)}px)`,
                      boxShadow:
                        i === 0 ? "0 10px 20px rgba(0,0,0,0.6)" : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            <div
              className="absolute inset-3 md:inset-4 lg:inset-5 rounded-xl md:rounded-2xl shadow-[inset_0_0_80px_#000000] p-0 flex overflow-hidden"
              style={{
                backgroundColor: "#050505",
                border: `1px solid #1a1a1a`,
                transform: `translateZ(1px)`,
              }}
            >
              <div className="w-full h-full relative p-2 md:p-6 lg:p-8 perspective-[1200px]">
                <motion.div
                  onClick={openDocument}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "bottom center",
                  }}
                  animate={{
                    z: phase === 4 ? zTop : 0,
                    opacity: phase === 4 ? (isExpanded ? 0 : 1) : 0,
                    rotateX: phase === 4 ? -2 : 0,
                  }}
                  transition={{
                    delay: phase === 4 && !isExpanded ? 0.4 : 0,
                    duration: 0.8,
                    ease: "easeOut",
                  }}
                  className={`w-full h-full bg-[#fcfcfc] flex flex-col justify-between p-6 md:p-10 lg:p-12 shadow-2xl rounded-sm border border-black/10 ${phase === 4 ? "cursor-pointer group" : ""}`}
                >
                  <div>
                    <div className="flex justify-between items-start border-b-2 border-black/10 pb-4 mb-4 md:mb-6">
                      <div>
                        <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-black tracking-tighter mb-2 md:mb-3 uppercase">
                          AI FOCUS
                        </h3>
                        <div className="w-16 md:w-20 h-1 md:h-1.5 bg-[#cc0000]" />
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[10px] md:text-xs text-black/50 uppercase tracking-widest">
                          Status
                        </p>
                        <p className="font-mono text-xs md:text-sm font-bold text-[#cc0000]">
                          Upcoming
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-black font-black text-lg md:text-2xl lg:text-3xl uppercase tracking-wide">
                        AI & Its Influence <br />
                        in Consulting.
                      </p>
                      <p className="text-black/70 text-[10px] md:text-sm leading-relaxed font-medium max-w-2xl">
                        Explore how Artificial Intelligence is transforming the consulting industry, particularly in data-driven roles at firms like ZS Associates.
                      </p>

                      <div className="w-full md:w-3/4 h-8 md:h-10 bg-black/5 border border-black/10 flex items-center px-4 mt-4">
                        <div className="w-full h-2 md:h-3 bg-black/20 rounded-sm animate-pulse" />
                      </div>
                    </div>
                  </div>

                  {phase === 4 && (
                    <div className="absolute inset-0 bg-black/5 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="bg-black text-white px-8 py-3 rounded-full font-black uppercase tracking-widest text-xs md:text-sm shadow-xl">
                        Click to Decrypt Details
                      </span>
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </div>

          {/* Lid of Briefcase */}
          <motion.div
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
            }}
            animate={{
              rotateX: phase === 4 ? 110 : phase === 3 ? 3 : 0,
            }}
            transition={{
              duration: phase === 4 ? 1.4 : 0.3,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="absolute inset-0 z-20"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={`lid-${i}`}
                className="absolute inset-0 rounded-2xl md:rounded-3xl"
                style={{
                  backgroundColor: colors.leather,
                  border: `1px solid ${colors.leatherEdge}`,
                  transform: `translateZ(${i * zStep}px)`,
                  backfaceVisibility: i === 0 ? "visible" : "hidden",
                }}
              />
            ))}

            {/* Top Surface of the Lid */}
            <div
              className="absolute inset-0 rounded-2xl md:rounded-3xl shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] border border-white/5"
              style={{
                backgroundColor: colors.leatherDark,
                transform: `translateZ(${11 * zStep + 1}px)`,
                backfaceVisibility: "hidden",
                transformStyle: "preserve-3d",
              }}
            >
              {/* --- 3D MAIN HANDLE --- */}
              <div
                className="absolute bottom-[-30px] md:bottom-[-45px] lg:bottom-[-55px] left-1/2 -translate-x-1/2 w-40 md:w-56 lg:w-72 h-16 md:h-20 lg:h-24 flex justify-between items-start"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className="w-6 md:w-8 h-10 md:h-12 -mt-2 md:-mt-4 rounded-sm shadow-xl z-0"
                  style={{
                    background: `linear-gradient(to bottom, ${colors.goldHighlight}, ${colors.goldDark})`,
                    transform: "translateZ(2px)",
                  }}
                />
                <div
                  className="w-6 md:w-8 h-10 md:h-12 -mt-2 md:-mt-4 rounded-sm shadow-xl z-0"
                  style={{
                    background: `linear-gradient(to bottom, ${colors.goldHighlight}, ${colors.goldDark})`,
                    transform: "translateZ(2px)",
                  }}
                />

                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={`grip-${i}`}
                    className="absolute inset-0 rounded-b-[2rem] md:rounded-b-[3rem] border-[14px] md:border-[18px] lg:border-[22px]"
                    style={{
                      borderColor:
                        i === 7 ? colors.leather : colors.leatherDark,
                      borderTopColor: "transparent",
                      transform: `translateZ(${i * (2 * depthMultiplier)}px)`,
                      boxShadow:
                        i === 0 ? "0 10px 20px rgba(0,0,0,0.6)" : "none",
                    }}
                  />
                ))}
              </div>

              {/* --- 3D LOCKS --- */}
              {/* Left Lock */}
              <div
                className="absolute bottom-2 md:bottom-3 left-[12%] md:left-[18%] w-20 md:w-28 h-12 md:h-16 rounded-md shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-20"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "translateZ(4px)",
                }}
              >
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={`llock-${i}`}
                    className="absolute inset-0 rounded-md border border-[#856a16]"
                    style={{
                      background: `linear-gradient(to bottom right, ${colors.goldHighlight}, ${colors.gold})`,
                      transform: `translateZ(${i * 1.5}px)`,
                    }}
                  />
                ))}
                <div
                  className="absolute inset-0 rounded-md shadow-inner flex items-center justify-between px-2 md:px-3"
                  style={{ transform: "translateZ(6px)" }}
                >
                  <div className="flex gap-1 md:gap-1.5">
                    <div className="w-2.5 md:w-3.5 h-6 md:h-8 bg-[#111] rounded-sm border-t border-b border-gray-600 flex flex-col justify-evenly items-center shadow-inner">
                      <div className="w-full h-px bg-gray-700"></div>
                    </div>
                    <div className="w-2.5 md:w-3.5 h-6 md:h-8 bg-[#111] rounded-sm border-t border-b border-gray-600 flex flex-col justify-evenly items-center shadow-inner">
                      <div className="w-full h-px bg-gray-700"></div>
                    </div>
                    <div className="w-2.5 md:w-3.5 h-6 md:h-8 bg-[#111] rounded-sm border-t border-b border-gray-600 flex flex-col justify-evenly items-center shadow-inner">
                      <div className="w-full h-px bg-gray-700"></div>
                    </div>
                  </div>
                  <div className="w-3 md:w-4 h-5 md:h-6 bg-gradient-to-b from-[#ffe066] to-[#cc9900] rounded-sm shadow-[inset_0_0_2px_rgba(0,0,0,0.5)]" />
                </div>
                <motion.div
                  initial={false}
                  animate={{ rotateX: phase >= 3 ? 140 : 0 }}
                  transition={{ type: "spring", stiffness: 120, damping: 12 }}
                  style={{
                    transformOrigin: "top center",
                    transform: "translateZ(7px)",
                  }}
                  className="absolute top-0 left-[35%] w-[30%] h-[140%] bg-gradient-to-b from-[#fdf0a6] to-[#b38f00] rounded-b-lg border border-[#664d00] shadow-lg z-30 flex flex-col items-center pt-1 md:pt-2"
                >
                  <div className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-black/40 shadow-inner" />
                </motion.div>
              </div>

              {/* Right Lock */}
              <div
                className="absolute bottom-2 md:bottom-3 right-[12%] md:right-[18%] w-20 md:w-28 h-12 md:h-16 rounded-md shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-20"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "translateZ(4px)",
                }}
              >
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={`rlock-${i}`}
                    className="absolute inset-0 rounded-md border border-[#856a16]"
                    style={{
                      background: `linear-gradient(to bottom right, ${colors.goldHighlight}, ${colors.gold})`,
                      transform: `translateZ(${i * 1.5}px)`,
                    }}
                  />
                ))}
                <div
                  className="absolute inset-0 rounded-md shadow-inner flex items-center justify-between px-2 md:px-3"
                  style={{ transform: "translateZ(6px)" }}
                >
                  <div className="w-3 md:w-4 h-5 md:h-6 bg-gradient-to-b from-[#ffe066] to-[#cc9900] rounded-sm shadow-[inset_0_0_2px_rgba(0,0,0,0.5)]" />
                  <div className="flex gap-1 md:gap-1.5">
                    <div className="w-2.5 md:w-3.5 h-6 md:h-8 bg-[#111] rounded-sm border-t border-b border-gray-600 flex flex-col justify-evenly items-center shadow-inner">
                      <div className="w-full h-px bg-gray-700"></div>
                    </div>
                    <div className="w-2.5 md:w-3.5 h-6 md:h-8 bg-[#111] rounded-sm border-t border-b border-gray-600 flex flex-col justify-evenly items-center shadow-inner">
                      <div className="w-full h-px bg-gray-700"></div>
                    </div>
                    <div className="w-2.5 md:w-3.5 h-6 md:h-8 bg-[#111] rounded-sm border-t border-b border-gray-600 flex flex-col justify-evenly items-center shadow-inner">
                      <div className="w-full h-px bg-gray-700"></div>
                    </div>
                  </div>
                </div>
                <motion.div
                  initial={false}
                  animate={{ rotateX: phase >= 3 ? 140 : 0 }}
                  transition={{ type: "spring", stiffness: 120, damping: 12 }}
                  style={{
                    transformOrigin: "top center",
                    transform: "translateZ(7px)",
                  }}
                  className="absolute top-0 right-[35%] w-[30%] h-[140%] bg-gradient-to-b from-[#fdf0a6] to-[#b38f00] rounded-b-lg border border-[#664d00] shadow-lg z-30 flex flex-col items-center pt-1 md:pt-2"
                >
                  <div className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-black/40 shadow-inner" />
                </motion.div>
              </div>

              {/* FINGERPRINT SCANNER */}
              <motion.div
                animate={{ opacity: phase === 0 ? 0 : phase >= 3 ? 0 : 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                style={{ transform: "translateZ(5px)" }}
              >
                <AnimatePresence>
                  {(phase === 1 || phase === 2) && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-6 lg:mb-10 font-sans font-bold tracking-widest text-xs md:text-sm lg:text-base bg-black/60 px-6 lg:px-10 py-2 lg:py-4 rounded-full border border-cyan-500/30 text-white backdrop-blur-md shadow-2xl"
                    >
                      SCAN FINGERPRINT TO OPEN
                    </motion.p>
                  )}
                </AnimatePresence>

                <div
                  onPointerDown={handleScannerClick}
                  className={`relative w-28 h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 rounded-full flex items-center justify-center group pointer-events-auto ${phase === 1 || phase === 2 ? "cursor-pointer" : ""}`}
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{
                      scale: phase === 1 || phase === 2 ? 1 : 0.8,
                      opacity: phase === 1 || phase === 2 ? 1 : 0,
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full border-[2px] lg:border-[3px] shadow-[0_0_40px_rgba(3,179,195,0.3)] bg-black/40 backdrop-blur-sm transition-all group-hover:shadow-[0_0_60px_rgba(3,179,195,0.6)] group-hover:border-cyan-400"
                    style={{ borderColor: colors.cyan }}
                  />

                  <AnimatePresence>
                    {phase === 2 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative z-10 text-[#03b3c3] drop-shadow-[0_0_15px_rgba(3,179,195,1)]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 2C8 2 4 5 4 10V14C4 18.4 7.6 22 12 22C16.4 22 20 18.4 20 14V10C20 5 16 2 12 2Z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M8 10V14C8 16.2 9.8 18 12 18C14.2 18 16 16.2 16 14V10"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 6V14"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16 10V11"
                          />
                        </svg>

                        <motion.div
                          animate={{ top: ["0%", "100%", "0%"] }}
                          transition={{ duration: 1.5, ease: "linear" }}
                          className="absolute left-0 right-0 h-1 lg:h-1.5 bg-cyan-200 shadow-[0_0_15px_#03b3c3] z-20 mix-blend-screen rounded-full"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            <div
              className="absolute inset-0 rounded-2xl md:rounded-3xl shadow-[inset_0_0_80px_#000000] flex items-center justify-center"
              style={{
                backgroundColor: colors.leatherDark,
                border: `1px solid ${colors.leatherEdge}`,
                transform: "translateZ(-1px) rotateX(180deg)",
                backfaceVisibility: "hidden",
              }}
            >
              <p
                className="font-black text-6xl md:text-9xl lg:text-[12rem] tracking-widest opacity-5"
                style={{ color: "#ffffff" }}
              >
                DCG
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExpanded(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pt-20 md:p-8 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#fcfcfc] relative flex flex-col p-6 md:p-10 shadow-2xl rounded-sm"
            >
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-4 right-4 md:top-6 md:right-6 text-black/40 hover:text-[#cc0000] font-black text-xl transition-colors z-20"
              >
                ✕
              </button>

              <div className="pr-6 mb-6 md:mb-8">
                <p className="font-mono text-[10px] md:text-xs text-black/50 uppercase tracking-widest mb-1">
                  Topic: Industry Insights | Status: Upcoming
                </p>
                <h3 className="text-3xl md:text-5xl font-black text-black tracking-tighter uppercase leading-none">
                  SEMINAR
                </h3>
                <div className="w-12 md:w-16 h-1 md:h-1.5 bg-[#cc0000] mt-3 md:mt-4" />
              </div>

              <div className="mb-8 md:mb-10 flex flex-col">
                <h4 className="text-black font-black text-2xl md:text-4xl uppercase tracking-wide mb-4">
                  AI In Consulting.
                </h4>
                
                <p className="text-black/80 text-sm md:text-base leading-relaxed font-medium">
                  Explore how AI is transforming data-driven consulting at firms like ZS Associates. Discover how top consultants balance analytical thinking with cutting-edge AI tools to solve complex problems and deliver superior client insights.
                </p>

                <p className="text-[#cc0000] font-bold text-sm md:text-base italic mt-8">
                  Are you ready for the future?
                </p>
              </div>

              <div className="mt-auto flex justify-center md:justify-end">
                <a
                  href="/pastevents" 
                  className="w-full md:w-auto inline-block px-8 py-4 text-center font-black uppercase tracking-widest text-xs md:text-sm transition-all hover:bg-[#a30000] bg-[#cc0000] text-white rounded-sm shadow-xl"
                >
                  Reserve Your Seat
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}