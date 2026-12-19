"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type SurveyData = {
  q1?: string;
  q2?: string;
  q3?: string;
  q4?: number;
  q5?: string;
  timestamp?: string;
};

export default function SurveyAnalytics({ userAnswers }: { userAnswers?: SurveyData }) {
  const [data, setData] = useState<SurveyData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = () => {
      fetch("/api/survey")
        .then((res) => res.json())
        .then((json: any) => {
          if (Array.isArray(json)) {
            setData(json);
          } else {
            setData([]);
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    };

    // Initial fetch
    fetchData();

    // Poll for real-time updates every 5 seconds
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const q1Options = ["Replacement", "Accelerator", "Assistant", "Advisor"];
  
  const q1Stats = useMemo(() => {
    let total = 0;
    const counts: Record<string, number> = {};
    data.forEach((d) => {
      if (d.q1) {
        counts[d.q1] = (counts[d.q1] || 0) + 1;
        total++;
      }
    });
    return q1Options.map(opt => ({
      opt,
      count: counts[opt] || 0,
      percent: total > 0 ? ((counts[opt] || 0) / total) * 100 : 0
    })).sort((a, b) => b.count - a.count);
  }, [data]);

  const groupTextAnswers = (key: 'q2' | 'q3') => {
    const counts: Record<string, number> = {};
    data.forEach((d) => {
      if (d[key]) {
        // lowercased and stripped of excessive punctuation
        const norm = d[key]!.toLowerCase().trim().replace(/[^\w\s-]/g, '');
        if (norm) {
          counts[norm] = (counts[norm] || 0) + 1;
        }
      }
    });
    return Object.keys(counts)
      .map(k => ({ word: k, count: counts[k] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8); // top 8 responses
  };

  const q2Stats = useMemo(() => groupTextAnswers('q2'), [data]);
  const q3Stats = useMemo(() => groupTextAnswers('q3'), [data]);

  const q4Stats = useMemo(() => {
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;
    let count = 0;
    data.forEach((d) => {
      if (d.q4) {
        counts[d.q4] = (counts[d.q4] || 0) + 1;
        sum += d.q4;
        count++;
      }
    });
    return {
      avg: count > 0 ? (sum / count).toFixed(1) : "0.0",
      total: count,
      counts
    };
  }, [data]);

  const q5Feed = useMemo(() => {
    return data
      .filter((d) => d.q5 && d.q5.trim().length > 0)
      .sort((a, b) => {
        if (!a.timestamp || !b.timestamp) return 0;
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      });
  }, [data]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 h-64 text-white/50">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-[#EDCBA8]" />
        <p>Loading real-time data...</p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center p-8 text-white/50 bg-[#111] rounded-xl border border-white/5 mx-auto max-w-sm">
        No survey data available yet.
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Q1: AI Role (WhatsApp poll style) */}
        <div className="bg-[#111] p-6 rounded-2xl border border-[#EDCBA8]/10 shadow-lg">
          <h3 className="text-lg font-medium text-white/90 mb-6">AI's Expected Role</h3>
          <div className="space-y-3">
            {q1Stats.map((item) => {
              const isSelected = userAnswers?.q1 === item.opt;
              return (
                <div key={item.opt} className={cn("relative w-full rounded-xl overflow-hidden border transition-all", isSelected ? "border-[#EDCBA8]/40 shadow-[0_0_10px_rgba(237,203,168,0.1)]" : "border-[#EDCBA8]/5 bg-[#222]")}>
                  <div 
                    style={{ width: `${item.percent}%` }} 
                    className={cn("absolute left-0 top-0 h-full transition-all duration-1000", isSelected ? "bg-[#EDCBA8]/20" : "bg-white/5")} 
                  />
                  <div className="relative z-10 px-4 py-3 flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                      <span className={cn("font-medium", isSelected ? "text-[#EDCBA8]" : "text-white/90")}>{item.opt}</span>
                      {isSelected && <span className="text-[#111] bg-[#EDCBA8] text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">You</span>}
                    </div>
                    <div className="text-right">
                      <span className={cn("font-semibold mr-2", isSelected ? "text-[#EDCBA8]" : "text-white/80")}>
                        {Math.round(item.percent)}%
                      </span>
                      <span className="text-white/40 text-xs">({item.count})</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Q4: Preparedness Rating */}
        <div className="bg-[#111] p-6 rounded-2xl border border-[#EDCBA8]/10 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-medium text-white/90 mb-4">Preparedness Rating</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl font-bold text-[#EDCBA8] tracking-tighter">
                <span className="text-3xl text-[#EDCBA8]/60 mr-1">★</span>
                {q4Stats.avg}
              </div>
              <div className="text-sm text-white/50 leading-tight">Average Rating<br/>out of 5<br/>({q4Stats.total} responses)</div>
            </div>
          </div>

          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = q4Stats.counts[star] || 0;
              const percent = q4Stats.total > 0 ? (count / q4Stats.total) * 100 : 0;
              const isSelected = userAnswers?.q4 === star;
              return (
                <div key={star} className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 w-8 text-white/60">
                    {star} <span className="text-[10px]">★</span>
                  </div>
                  <div className="flex-1 h-3 bg-[#222] rounded-full overflow-hidden relative">
                    <div 
                      style={{ width: `${percent}%` }} 
                      className={cn("absolute left-0 top-0 h-full transition-all duration-1000 rounded-full", isSelected ? "bg-[#EDCBA8] shadow-[0_0_8px_rgba(237,203,168,0.5)]" : "bg-[#EDCBA8]/40")}
                    />
                  </div>
                  <div className="w-10 text-right text-white/40 text-xs font-medium">
                    {count}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Q2 & Q3 grouped text answers */}
        <div className="bg-[#111] p-6 rounded-2xl border border-[#EDCBA8]/10 shadow-lg space-y-6">
          <div>
            <h3 className="text-base font-semibold text-white/90 mb-3 border-b border-[#EDCBA8]/10 pb-2">Top Areas of Enhancement</h3>
            <div className="flex flex-col gap-2">
              {q2Stats.length > 0 ? q2Stats.map((item, i) => (
                <div key={i} className="flex justify-between items-center px-4 py-2 bg-[#222] border border-[#EDCBA8]/5 rounded-lg">
                  <span className="capitalize text-sm font-medium text-[#EDCBA8]/90">{item.word}</span>
                  <span className="text-xs font-medium text-white/40 bg-black/40 px-2 py-1 rounded-md">{item.count} responses</span>
                </div>
              )) : <span className="text-white/40 text-sm">Not enough data.</span>}
            </div>
          </div>
          <div>
            <h3 className="text-base font-semibold text-white/90 mb-3 border-b border-[#EDCBA8]/10 pb-2">Student Focus Areas</h3>
            <div className="flex flex-col gap-2">
              {q3Stats.length > 0 ? q3Stats.map((item, i) => (
                <div key={i} className="flex justify-between items-center px-4 py-2 bg-[#222] border border-[#EDCBA8]/5 rounded-lg">
                  <span className="capitalize text-sm font-medium text-white/80">{item.word}</span>
                  <span className="text-xs font-medium text-white/40 bg-black/40 px-2 py-1 rounded-md">{item.count} responses</span>
                </div>
              )) : <span className="text-white/40 text-sm">Not enough data.</span>}
            </div>
          </div>
        </div>

        {/* Q5 Live Feed */}
        <div className="bg-[#111] p-6 rounded-2xl border border-[#EDCBA8]/10 shadow-lg flex flex-col h-full opacity-90 overflow-hidden max-h-[500px]">
          <h3 className="text-lg font-medium text-white/90 mb-4 sticky top-0 bg-[#111] pb-2 z-10 border-b border-[#EDCBA8]/10 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EDCBA8] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EDCBA8]"></span>
            </span>
            Live Concerns Feed
          </h3>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            {q5Feed.length > 0 ? (
              q5Feed.map((item, idx) => (
                <div key={idx} className="bg-[#222] p-4 rounded-xl rounded-tl-none relative before:content-[''] before:absolute before:top-0 before:-left-2 before:w-0 before:h-0 before:border-l-[10px] before:border-l-transparent before:border-t-[10px] before:border-t-[#222]">
                  <p className="text-sm text-white/80 italic leading-relaxed break-words">"{item.q5}"</p>
                </div>
              ))
            ) : (
              <p className="text-white/40 italic text-sm">No feedback provided yet. Waiting for thoughts...</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
