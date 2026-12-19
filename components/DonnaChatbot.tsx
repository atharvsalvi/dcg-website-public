'use client'

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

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

export const DonnaChatbot = () => {
  const pathname = usePathname();
  const isEventPage = /^\/events\/[^/]+$/.test(pathname);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [shouldHide, setShouldHide] = useState(false);
  const [log, setLog] = useState<{ msg: string, role: 'donna' | 'user' }[]>([
    { msg: "I'm Donna. I know what you need before you even know you need it. Are you here to prep for the boardroom, or are you just going to stare at me?", role: 'donna' }
  ]);
  const endOfLogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if we are on the intro page (usually home page with an intro)
    const checkIntro = () => {
      const introEl = document.querySelector('.intro');
      if (introEl && !introEl.classList.contains('hide')) {
        setShouldHide(true);
      } else {
        setShouldHide(false);
      }
    };

    checkIntro();
    // Use an interval to monitor the intro's departure
    const interval = setInterval(checkIntro, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!shouldHide) {
      endOfLogRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [log, isTyping, shouldHide]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userQuery = input.trim();
    setLog(prev => [...prev, { msg: userQuery, role: 'user' }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let response = "I don't have time for vague questions. Ask me something real—like how to survive the networking phase, how to get shortlisted, or what this whole Insignia Carnival actually is. Be specific.";
      const q = userQuery.toLowerCase();

      if (q.includes("donna") || q.includes("who are you")) {
        response = "I'm Donna. I know everything, I see everything, and I'm usually right. Now, what do you want?";
      } else if (q.includes("dcg") || q.includes("organizer") || q.includes("who runs this")) {
        response = "DCG is the entity running this whole carnival. Think of them as the Managing Partners. They pull the strings, set the rules, and decide if you're worth their time.";
      } else if (q.includes("insignia") || q.includes("carnival") || q.includes("events")) {
        response = "Insignia is the main arena. It’s a high-stakes consulting battlefield organized by DCG. It consists of three divisions: Nexus for networking, Specter for the flagship case study, and the ZS Seminar for insider intel.";
      } else if (q.includes("nexus") || q.includes("bullpen") || q.includes("network") || q.includes("alliance")) {
        response = "Nexus is where you prove you aren't completely useless. It's a real-life consulting networking test in the bullpen. You fly solo as an individual associate. Read the room, build alliances, and secure your leverage. Fail here, and you don't even get to see the case files.";
      } else if (q.includes("specter") || q.includes("case study") || q.includes("competition")) {
        response = "Specter is the crown jewel case competition. Four rounds of absolute bloodbath. Round 0 is a qualifying MCQ on Unstop. Round 1 is Business Foundation. Round 2 throws a crisis at you to see if you break. Round 3 is the Fundraising Duel. Survive that, and maybe you earn a seat at the table.";
      } else if (q.includes("round 0") || q.includes("mcq") || q.includes("unstop") || q.includes("qualify")) {
        response = "Round 0 is a 30 to 60-minute qualifying MCQ on Unstop. It tests your basic competence—business fundamentals, logical reasoning, consulting problem solving, data interpretation, and quantitative aptitude. It weeds out the weak. Don't embarrass yourself.";
      } else if (q.includes("syllabus") || q.includes("topics") || q.includes("cagr") || q.includes("mece")) {
        response = "What's on the test? Everything you should already know if you want to be here. Business models, unit economics, MECE structuring, puzzles, CAGR, and break-even analysis. If you don't know what those are, close your laptop now.";
      } else if (q.includes("round 1") || q.includes("foundation") || q.includes("sector") || q.includes("niche")) {
        response = "Round 1 is where you build your foundation. You pick a broad sector and a specific niche. And listen to me carefully: once finalized, you cannot change your sector or niche. Don't come crying to me later when you realize you picked the wrong market.";
      } else if (q.includes("deliverable") || q.includes("tam") || q.includes("sam") || q.includes("som") || q.includes("uvp")) {
        response = "For Round 1, you need to deliver a startup description, problem statement, target persona, your UVP, and your market sizing—TAM, SAM, and SOM. You'll present this via a PPT or a 60-75 minute offline case solving round. Make it bulletproof.";
      } else if (q.includes("m&a") || q.includes("merger") || q.includes("acquisition") || q.includes("buy or build")) {
        response = "The Mergers & Acquisitions module. You get a virtual budget and profiles of four startups. You have to decide whether to acquire one or build in-house. You need to justify synergies, integration risks, and ROI. If you blow the firm's money, Harvey will have your head. It’s strictly evaluated in Round 2.";
      } else if (q.includes("round 2") || q.includes("crisis") || q.includes("adapt") || q.includes("scenario")) {
        response = "Round 2 is Crisis and Strategy Adaptation. Just when you think you're smart, we pull the rug out. Market demand shifts, competitors attack, or regulations change. You have to reassess your assumptions, modify financial projections, and update your strategy. Adapt, or pack your bags.";
      } else if (q.includes("round 3") || q.includes("fundraising") || q.includes("duel") || q.includes("pitch")) {
        response = "The final round is the Fundraising Duel. It simulates a high-pressure investor environment. You set your pre-money valuation, capital needed, equity dilution, and ESOP pool. Then, you defend your logic against an investor panel.";
      } else if (q.includes("zero sum") || q.includes("two teams") || q.includes("simultaneous")) {
        response = "The Duel means exactly what it sounds like. Two teams pitch simultaneously to the same investor panel. Only one team gets the funding and the win. It's a literal zero-sum game. If you can't handle objections, stay in the bullpen.";
      } else if (q.includes("seminar") || q.includes("zs") || q.includes("masterclass")) {
        response = "The Seminar is a consulting masterclass run by a ZS manager. It's insider intelligence and real-world frameworks handed to you on a silver platter. If you don't use it to your advantage, you deserve to lose.";
      } else if (q.includes("team") || q.includes("solo") || q.includes("size") || q.includes("individual")) {
        response = "For Nexus and Round 0 of Specter, you're an individual operative. You better have a photographic memory. For the later rounds of Specter, you'll operate as a team. All members must participate actively. A divided firm is a bankrupt firm.";
      } else if (q.includes("rule") || q.includes("plagiarism") || q.includes("ethics") || q.includes("deadline") || q.includes("cheat")) {
        response = "Deadlines are strict. Late submissions go in the trash. No plagiarism, and no external help during live rounds. If you misrepresent data or cheat, you'll be disqualified so fast it'll make your head spin. And remember: case materials are strictly confidential.";
      } else if (q.includes("judge") || q.includes("evaluate") || q.includes("criteria") || q.includes("win")) {
        response = "They're evaluating your logical structuring, depth of analysis, strategic maturity, and how well you handle objections. And before you ask—the judges' decisions are final and binding. No appeals.";
      } else if (q.includes("theme") || q.includes("suits") || q.includes("harvey") || q.includes("mike") || q.includes("louis")) {
        response = "Do you really need to ask? Everything here runs on Pearson Specter energy. Sharp suits, sharper minds. We don't play the odds, we play the man. If you can't handle the pressure, get out of my office.";
      } else {
        response = "I don't have time for vague questions. Ask me about DCG, Insignia, Nexus, Specter, the ZS Seminar, or the specific rules and rounds. Be specific, I have a firm to run.";
      }

      setLog(prev => [...prev, { msg: response, role: 'donna' }]);
      setIsTyping(false);
    }, 1200);
  };

  const quickPrompts = ["How does NEXUS start?", "Getting Shortlisted", "What is Insignia?"];

  if (shouldHide || isEventPage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[300px] sm:w-[340px] md:w-[400px] shadow-2xl flex flex-col overflow-hidden border"
            style={{ backgroundColor: palette.bg, borderColor: palette.border }}
          >
            <div className="flex justify-between items-center p-4 border-b" style={{ borderColor: palette.border, backgroundColor: palette.cardBg }}>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: palette.green }} />
                <div className="flex flex-col">
                  <span className="font-mono font-bold uppercase tracking-widest text-[10px]" style={{ color: palette.gold }}>THE DONNA</span>
                  <span className="font-mono text-[8px] uppercase tracking-widest" style={{ color: palette.textMuted }}>Firm Intelligence Unit</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} style={{ color: palette.textMuted }} className="hover:text-white transition-colors">✕</button>
            </div>

            <div className="p-4 h-[300px] md:h-[350px] overflow-y-auto font-sans text-sm space-y-4 custom-scrollbar" style={{ backgroundColor: palette.bg }}>
              {log.map((entry, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i}
                  className={`flex flex-col ${entry.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <p
                    className="p-3 max-w-[85%] leading-relaxed border text-xs sm:text-sm"
                    style={{
                      backgroundColor: entry.role === 'user' ? palette.cardBg : 'transparent',
                      borderColor: entry.role === 'user' ? palette.border : palette.goldDark,
                      color: entry.role === 'user' ? palette.textMuted : palette.gold,
                      borderTopRightRadius: entry.role === 'user' ? 0 : '12px',
                      borderTopLeftRadius: entry.role === 'donna' ? 0 : '12px',
                      borderBottomRightRadius: '12px', borderBottomLeftRadius: '12px'
                    }}
                  >
                    {entry.msg}
                  </p>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-1 p-3 border w-16 justify-center" style={{ borderColor: palette.goldDark, borderTopRightRadius: '12px', borderBottomRightRadius: '12px', borderBottomLeftRadius: '12px' }}>
                  <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ backgroundColor: palette.gold }} />
                  <span className="w-1.5 h-1.5 rounded-full animate-bounce delay-75" style={{ backgroundColor: palette.gold }} />
                  <span className="w-1.5 h-1.5 rounded-full animate-bounce delay-150" style={{ backgroundColor: palette.gold }} />
                </div>
              )}
              <div ref={endOfLogRef} />
            </div>

            <div className="px-4 pb-2 flex gap-2 overflow-x-auto custom-scrollbar whitespace-nowrap" style={{ backgroundColor: palette.bg }}>
              {quickPrompts.map(p => (
                <button
                  key={p}
                  onClick={() => setInput(p)}
                  className="px-3 py-1 text-[10px] font-mono uppercase border transition-colors hover:brightness-125 shrink-0"
                  style={{ borderColor: palette.border, color: palette.green, backgroundColor: palette.cardBg }}
                >
                  {p}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="border-t p-4 flex items-center gap-4" style={{ borderColor: palette.border, backgroundColor: palette.cardBg }}>
              <span className="font-mono font-bold" style={{ color: palette.green }}>&gt;</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Depose Donna..."
                className="w-full bg-transparent border-none outline-none font-mono text-xs placeholder-gray-500"
                style={{ color: palette.gold }}
              />
              <button type="submit" className="font-mono text-[10px] uppercase tracking-widest transition-colors hover:text-white" style={{ color: palette.textMuted }}>Execute</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative group border-2 flex items-center justify-center font-black tracking-widest shadow-[0_0_20px_rgba(237,203,168,0.1)] px-4 py-3 sm:px-6 sm:py-4 overflow-hidden"
        style={{ backgroundColor: palette.cardBg, borderColor: palette.gold, color: palette.gold }}
      >
        <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300" style={{ backgroundColor: palette.gold }} />

        <div className="relative z-10 flex items-center gap-2 sm:gap-3 group-hover:text-black transition-colors">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: palette.green }} />
          <span className="text-xs sm:text-base">THE DONNA</span>
        </div>

        {!isOpen && (
          <div className="absolute -top-10 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black border px-3 py-1 text-[8px] font-mono uppercase tracking-widest whitespace-nowrap pointer-events-none" style={{ borderColor: palette.border, color: palette.textMuted }}>
            Access Firm Intelligence
          </div>
        )}
      </motion.button>
      
      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: ${palette.bg}; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: ${palette.border}; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: ${palette.goldDark}; }
      `}} />
    </div>
  );
};
