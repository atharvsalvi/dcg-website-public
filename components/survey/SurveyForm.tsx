"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Loader2, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

const questions = [
  {
    id: 1,
    type: "multi-select",
    text: "How would you best describe AI's role in consulting? (Select all that apply)",
    options: ["Replacement", "Accelerator", "Assistant", "Advisor"],
  },
  {
    id: 2,
    type: "short-text",
    text: "AI will transform consulting primarily by enhancing:",
    placeholder: "e.g., Problem solving",
  },
  {
    id: 3,
    type: "short-text",
    text: "What should students focus on if they aspire to work in consulting?",
    placeholder: "e.g., Data analysis",
  },
  {
    id: 4,
    type: "rating",
    text: "How prepared do you feel to work with AI tools in consulting?",
    minLabel: "Not prepared",
    maxLabel: "Very prepared",
    scale: 5,
  },
  {
    id: 5,
    type: "long-text",
    text: "What concerns, if any, do you have about AI's impact on consulting careers?",
    placeholder: "Type your thoughts here...",
  },
];

// ── helpers ──────────────────────────────────────────────────────────────────

/** Return (or create) a stable anonymous user-id stored in localStorage. */
function getUserId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("seminar_user_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("seminar_user_id", id);
  }
  return id;
}

/** localStorage key for a specific question's answered state. */
const answeredKey = (qNum: number) => `answered_q${qNum}`;

/** Persist the user's answer for a question. */
function saveAnswered(qNum: number, answer: string) {
  localStorage.setItem(answeredKey(qNum), answer);
}

/** Retrieve a previously saved answer (or null). */
function getSavedAnswer(qNum: number): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(answeredKey(qNum));
}

// ─────────────────────────────────────────────────────────────────────────────

export default function SeminarSystem() {
  const supabase = createClient();

  const [globalQuestion, setGlobalQuestion] = useState<number | null>(null);
  const [localAnswer, setLocalAnswer] = useState<string>("");
  /** answer the user already submitted for the current question (from DB or localStorage) */
  const [submittedAnswer, setSubmittedAnswer] = useState<string | null>(null);
  const [responses, setResponses] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // We keep a ref to the single active responses-channel so we can clean it up.
  const responsesChannelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  // ── fetchResults: always refetch from DB ────────────────────────────────
  const fetchResults = useCallback(
    async (qNum: number) => {
      const { data } = await supabase
        .from("responses")
        .select("*")
        .eq("question_number", qNum)
        .order("created_at", { ascending: false });

      if (data) setResponses(data);
    },
    [supabase]
  );

  // ── subscribe to responses for the given question ───────────────────────
  const subscribeToResponses = useCallback(
    (qNum: number) => {
      // Remove previous subscription if any
      if (responsesChannelRef.current) {
        supabase.removeChannel(responsesChannelRef.current);
        responsesChannelRef.current = null;
      }

      const channel = supabase
        .channel("responses") // single static channel name prevents duplicates
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "responses" },
          () => {
            // Always refetch to avoid double-appending and mismatched state
            fetchResults(qNum);
          }
        )
        .subscribe();

      responsesChannelRef.current = channel;
    },
    [supabase, fetchResults]
  );

  // ── 1. On mount: fetch current_question + subscribe to state changes ────
  useEffect(() => {
    // Determine the answered state for a given question number.
    const resolveSubmittedAnswer = async (qNum: number): Promise<string | null> => {
      // First, check localStorage (fast path).
      const saved = getSavedAnswer(qNum);
      if (saved) return saved;

      // Fallback: query DB for this user's answer.
      const userId = getUserId();
      if (!userId) return null;
      const { data } = await supabase
        .from("responses")
        .select("answer")
        .eq("question_number", qNum)
        .eq("user_id", userId)
        .maybeSingle();

      if (data?.answer) {
        saveAnswered(qNum, data.answer);
        return data.answer;
      }
      return null;
    };

    const bootstrap = async () => {
      // 1a. Fetch current question from DB.
      const { data, error } = await supabase
        .from("current_state")
        .select("current_question")
        .eq("id", 1)
        .single();

      let qNum: number;

      if (error) {
        // PGRST116 = no rows found → seed the row with question 1
        if ((error as any).code === "PGRST116") {
          await supabase
            .from("current_state")
            .upsert({ id: 1, current_question: 1 });
          qNum = 1;
        } else {
          // Genuine network / auth error – fall back so UI is not stuck forever
          console.error("Failed to fetch current_state:", error);
          qNum = 1;
        }
      } else {
        qNum = data.current_question ?? 1;
      }

      setGlobalQuestion(qNum);

      // 1b. Check if user already answered this question.
      const prevAnswer = await resolveSubmittedAnswer(qNum);
      setSubmittedAnswer(prevAnswer);

      // 1c. Fetch existing responses & subscribe.
      await fetchResults(qNum);
      subscribeToResponses(qNum);
    };

    bootstrap();

    // Subscribe to global question changes (speaker advances).
    const stateChannel = supabase
      .channel("current_state_changes")
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "current_state",
          filter: "id=eq.1",
        },
        async (payload) => {
          if (!payload.new) return;
          const newQ: number = (payload.new as any).current_question;

          setGlobalQuestion(newQ);
          setLocalAnswer("");

          // Re-check answered state for the new question.
          const prevAnswer = await resolveSubmittedAnswer(newQ);
          setSubmittedAnswer(prevAnswer);

          // Fetch fresh results and re-subscribe.
          await fetchResults(newQ);
          subscribeToResponses(newQ);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(stateChannel);
      if (responsesChannelRef.current) {
        supabase.removeChannel(responsesChannelRef.current);
        responsesChannelRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── handleSubmit ─────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!localAnswer || isSubmitting || submittedAnswer) return;

    const userId = getUserId();
    if (!userId) return;

    // Disable immediately to prevent double-clicks.
    setIsSubmitting(true);

    // Guard: check if this user already submitted for this question.
    const { data: existing } = await supabase
      .from("responses")
      .select("id")
      .eq("question_number", globalQuestion)
      .eq("user_id", userId)
      .maybeSingle();

    if (existing) {
      // Already answered – sync UI state and bail out.
      saveAnswered(globalQuestion!, localAnswer);
      setSubmittedAnswer(localAnswer);
      setIsSubmitting(false);
      return;
    }

    const { error } = await supabase.from("responses").insert([
      {
        question_number: globalQuestion,
        answer: localAnswer,
        user_id: userId,
      },
    ]);

    if (error) {
      console.error("Failed to submit response:", error);
      setIsSubmitting(false);
      return;
    }

    // Optimistically add own answer to responses so it shows the instant
    // the results view appears — before the DB round-trip completes.
    setResponses((prev) => [
      { question_number: globalQuestion, answer: localAnswer, user_id: userId },
      ...prev,
    ]);

    // Persist to localStorage so reload shows results.
    saveAnswered(globalQuestion!, localAnswer);
    setSubmittedAnswer(localAnswer);
    setIsSubmitting(false);
    // Also refetch from DB to get accurate data (dedupes the optimistic entry).
    fetchResults(globalQuestion!);
  };

  // ── updateGlobalState (admin / speaker) ──────────────────────────────────
  const updateGlobalState = async (newQuestion: number) => {
    const { error } = await supabase
      .from("current_state")
      .update({ current_question: newQuestion })
      .eq("id", 1);

    if (error) {
      console.error("Failed to update global state:", error);
    }
    // Optimistically update local state; real-time will also fire.
    setGlobalQuestion(newQuestion);
    setLocalAnswer("");
    setSubmittedAnswer(getSavedAnswer(newQuestion));
    fetchResults(newQuestion);
    subscribeToResponses(newQuestion);
  };

  // ── Loading state ─────────────────────────────────────────────────────────
  if (globalQuestion === null) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-white/50">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-[#EDCBA8]" />
        <p>Connecting to live seminar...</p>
      </div>
    );
  }

  const currentQ = questions.find((q) => q.id === globalQuestion);
  const hasSubmitted = submittedAnswer !== null;

  // Seminar ended
  if (!currentQ && globalQuestion > questions.length) {
    return (
      <div className="w-full max-w-2xl mx-auto flex flex-col justify-center items-center h-[500px] bg-[#111] border border-[#EDCBA8]/20 rounded-2xl shadow-2xl p-6 text-center">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-4">
          Seminar Complete
        </h2>
        <p className="text-[#EDCBA8] mb-8 max-w-md mx-auto text-lg">
          Thank you for participating! The session has concluded.
        </p>
        <button
          onClick={() => updateGlobalState(1)}
          className="text-white/40 text-sm underline mt-12 hover:text-white"
        >
          Restart Seminar
        </button>
      </div>
    );
  }

  if (!currentQ) return null;

  const variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="w-full max-w-2xl mx-auto min-h-[550px] max-h-[85vh] flex flex-col p-6 bg-[#111] border border-[#EDCBA8]/20 rounded-2xl shadow-2xl relative overflow-y-auto custom-scrollbar">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-[#EDCBA8]/10 blur-[80px] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center mb-6 z-10 border-b border-white/5 pb-4">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-white/60 text-sm font-medium tracking-wide uppercase">
            Live Seminar
          </span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={globalQuestion}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variants}
          className="flex-1 flex flex-col w-full z-10"
        >
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-relaxed">
              {currentQ.text}
            </h2>
          </div>

          {!hasSubmitted ? (
            /* ================= INPUT MODE ================= */
            <div className="flex-1 flex flex-col justify-center w-full">
              {currentQ.type === "select" && (
                <div className="space-y-3 w-full">
                  {currentQ.options?.map((opt) => {
                    const isSelected = localAnswer === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setLocalAnswer(opt)}
                        disabled={isSubmitting}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 text-left",
                          isSelected
                            ? "bg-[#EDCBA8]/10 border-[#EDCBA8] text-[#EDCBA8]"
                            : "bg-[#222] border-transparent text-white/90 hover:bg-[#333]"
                        )}
                      >
                        <span className="text-lg font-medium">{opt}</span>
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                            isSelected ? "border-[#EDCBA8]" : "border-white/20"
                          )}
                        >
                          {isSelected && (
                            <div className="w-2.5 h-2.5 bg-[#EDCBA8] rounded-full" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQ.type === "multi-select" && (
                <div className="space-y-3 w-full">
                  {currentQ.options?.map((opt) => {
                    const selected = localAnswer.split(",").filter(Boolean);
                    const isChecked = selected.includes(opt);
                    const toggle = () => {
                      const next = isChecked
                        ? selected.filter((s) => s !== opt)
                        : [...selected, opt];
                      setLocalAnswer(next.join(","));
                    };
                    return (
                      <button
                        key={opt}
                        onClick={toggle}
                        disabled={isSubmitting}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 text-left",
                          isChecked
                            ? "bg-[#EDCBA8]/10 border-[#EDCBA8] text-[#EDCBA8]"
                            : "bg-[#222] border-transparent text-white/90 hover:bg-[#333]"
                        )}
                      >
                        <span className="text-lg font-medium">{opt}</span>
                        <div
                          className={cn(
                            "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all",
                            isChecked
                              ? "border-[#EDCBA8] bg-[#EDCBA8]"
                              : "border-white/20 bg-transparent"
                          )}
                        >
                          {isChecked && (
                            <svg
                              className="w-3 h-3 text-black"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={3}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </div>
                      </button>
                    );
                  })}
                  {localAnswer && (
                    <p className="text-white/40 text-sm mt-1">
                      {localAnswer.split(",").filter(Boolean).length} selected
                    </p>
                  )}
                </div>
              )}

              {currentQ.type === "short-text" && (
                <input
                  type="text"
                  value={localAnswer}
                  onChange={(e) => setLocalAnswer(e.target.value)}
                  placeholder={currentQ.placeholder}
                  disabled={isSubmitting}
                  className="w-full bg-transparent border-b-2 border-white/20 focus:border-[#EDCBA8] text-white p-4 outline-none transition-colors text-xl"
                  autoFocus
                />
              )}

              {currentQ.type === "long-text" && (
                <textarea
                  value={localAnswer}
                  onChange={(e) => setLocalAnswer(e.target.value)}
                  placeholder={currentQ.placeholder}
                  rows={5}
                  disabled={isSubmitting}
                  className="w-full bg-[rgba(255,255,255,0.05)] border-b-2 border-white/20 focus:border-[#EDCBA8] text-white p-4 resize-none outline-none transition-colors text-lg rounded-t-xl"
                  autoFocus
                />
              )}

              {currentQ.type === "rating" && (
                <div className="space-y-6 w-full flex flex-col items-center my-8">
                  <div className="flex justify-between w-full max-w-sm gap-2">
                    {[1, 2, 3, 4, 5].map((val) => {
                      const isSelected = localAnswer === val.toString();
                      return (
                        <button
                          key={val}
                          onClick={() => setLocalAnswer(val.toString())}
                          disabled={isSubmitting}
                          className={cn(
                            "w-14 h-14 flex items-center justify-center rounded-full text-xl font-bold transition-all duration-200",
                            isSelected
                              ? "bg-[#EDCBA8] text-black scale-110 shadow-[0_0_20px_rgba(237,203,168,0.5)]"
                              : "bg-[#222] text-white/70 hover:bg-[#333] hover:text-white"
                          )}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-between w-full max-w-sm text-sm text-white/50 px-2 font-medium uppercase tracking-wider">
                    <span>{currentQ.minLabel}</span>
                    <span>{currentQ.maxLabel}</span>
                  </div>
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={!localAnswer || isSubmitting}
                className={cn(
                  "mt-10 w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all duration-300 text-lg",
                  localAnswer && !isSubmitting
                    ? "bg-[#EDCBA8] hover:bg-[#e0b78c] text-black shadow-[0_4px_14px_0_rgba(237,203,168,0.39)]"
                    : "bg-[#222] text-white/30 cursor-not-allowed"
                )}
              >
                {isSubmitting ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  "Submit Answer"
                )}
              </button>
            </div>
          ) : (
            /* ================= LIVE RESULTS MODE ================= */
            <div className="flex-1 w-full flex flex-col h-full overflow-hidden pb-10">
              <div className="mb-4 text-[#EDCBA8] text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                <PlayCircle size={16} /> Live Results
              </div>

              {currentQ.type === "select" && (
                <div className="space-y-4">
                  {currentQ.options?.map((opt) => {
                    const count = responses.filter((r) => r.answer === opt).length;
                    return (
                      <div
                        key={opt}
                        className={cn(
                          "relative w-full rounded-xl overflow-hidden border p-4 transition-all",
                          submittedAnswer === opt
                            ? "border-[#EDCBA8]/60 bg-[#EDCBA8]/5"
                            : "border-[#EDCBA8]/10 bg-[#222]"
                        )}
                      >
                        <div className="flex justify-between items-center text-lg z-10 relative">
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                "font-medium",
                                submittedAnswer === opt ? "text-[#EDCBA8]" : "text-white/90"
                              )}
                            >
                              {opt}
                            </span>
                          </div>
                          <span className="font-bold text-white tracking-widest">{count}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {currentQ.type === "multi-select" && (() => {
                const mySelections = submittedAnswer?.split(",").filter(Boolean) ?? [];
                const totalResponses = responses.length;
                const maxCount = Math.max(
                  1,
                  ...(currentQ.options?.map((opt) =>
                    responses.filter((r) =>
                      r.answer.split(",").map((s: string) => s.trim()).includes(opt)
                    ).length
                  ) ?? [])
                );
                return (
                  <div className="space-y-4">
                    {currentQ.options?.map((opt) => {
                      const count = responses.filter((r) =>
                        r.answer.split(",").map((s: string) => s.trim()).includes(opt)
                      ).length;
                      const pct = maxCount > 0 ? (count / maxCount) * 100 : 0;
                      const isMine = mySelections.includes(opt);
                      return (
                        <div
                          key={opt}
                          className={cn(
                            "relative w-full rounded-xl overflow-hidden border p-4 transition-all",
                            isMine
                              ? "border-[#EDCBA8]/60 bg-[#EDCBA8]/5"
                              : "border-[#EDCBA8]/10 bg-[#222]"
                          )}
                        >
                          {/* Progress bar */}
                          <div
                            style={{ width: `${pct}%` }}
                            className={cn(
                              "absolute left-0 top-0 h-full transition-all duration-1000 rounded-xl",
                              isMine ? "bg-[#EDCBA8]/20" : "bg-white/5"
                            )}
                          />
                          <div className="flex justify-between items-center text-lg z-10 relative">
                            <div className="flex items-center gap-2">
                              {isMine && (
                                <svg
                                  className="w-4 h-4 text-[#EDCBA8] shrink-0"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={3}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                              )}
                              <span
                                className={cn(
                                  "font-medium",
                                  isMine ? "text-[#EDCBA8]" : "text-white/90"
                                )}
                              >
                                {opt}
                              </span>
                            </div>
                            <span className="font-bold text-white tracking-widest">{count}</span>
                          </div>
                        </div>
                      );
                    })}
                    <p className="text-white/30 text-xs mt-2">
                      {totalResponses} participant{totalResponses !== 1 ? "s" : ""} responded · multiple selections allowed
                    </p>
                  </div>
                );
              })()}

              {currentQ.type === "rating" && (
                <div className="space-y-3 mt-4">
                  {[5, 4, 3, 2, 1].map((r) => {
                    // Compare as string since answers are stored as strings
                    const count = responses.filter(
                      (res) => String(res.answer) === String(r)
                    ).length;
                    const isSel = submittedAnswer === r.toString();
                    const maxCount = Math.max(
                      1,
                      ...([1, 2, 3, 4, 5].map(
                        (v) => responses.filter((res) => String(res.answer) === String(v)).length
                      ))
                    );
                    const pct = (count / maxCount) * 100;

                    return (
                      <div key={r} className="flex items-center gap-4">
                        <span className="text-white/60 font-medium w-4">{r}</span>
                        <span className="text-white/30 text-[10px]">★</span>
                        <div className="flex-1 bg-[#222] h-6 rounded-md relative overflow-hidden">
                          <div
                            style={{ width: `${pct}%` }}
                            className={cn(
                              "absolute left-0 top-0 h-full transition-all duration-1000",
                              isSel ? "bg-[#EDCBA8]" : "bg-[#EDCBA8]/40"
                            )}
                          />
                        </div>
                        <span className="font-bold text-white w-6 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {(currentQ.type === "short-text" || currentQ.type === "long-text") && (
                <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar max-h-80 border-t border-[#EDCBA8]/10 pt-4">
                  {responses.map((r, i) => (
                    <div
                      key={i}
                      className="bg-[#222] p-4 rounded-xl text-white/90 text-lg border border-white/5 whitespace-pre-wrap word-break"
                    >
                      {r.answer}
                    </div>
                  ))}
                  {responses.length === 0 && (
                    <span className="text-white/40 italic">Waiting for responses...</span>
                  )}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 pt-4 border-t border-white/10 z-10 w-full flex justify-end">
        <button
          onClick={() => updateGlobalState(globalQuestion! + 1)}
          className="bg-white text-black font-bold uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-[#EDCBA8] transition-colors flex items-center gap-2 text-sm"
        >
          Next Question <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
