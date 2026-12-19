"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle2, Users, User, ArrowRight, Loader2, ShieldCheck, AlertCircle, Copy, Check, Crown, UserPlus } from "lucide-react";

type Props = {
  event: any;
  profile: any;
};

export default function RegisterForm({ event, profile }: Props) {
  const supabase = createClient();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [finalTeamCode, setFinalTeamCode] = useState<string | null>(null);
  const [pendingTeamCode, setPendingTeamCode] = useState("");
  const [registerError, setRegisterError] = useState<string | null>(null);
  const [codeCopied, setCodeCopied] = useState(false);

  useEffect(() => {
    // Generate code ONLY on the client to avoid hydration mismatch
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setPendingTeamCode(code);
  }, []);

  // Participation Mode
  const [registrationMode, setRegistrationMode] = useState<"individual" | "team">(
    event.participation_type === "team" ? "team" : "individual"
  );

  // Team Logic
  const [teamAction, setTeamAction] = useState<"create" | "join">("create");
  const [teamName, setTeamName] = useState("");
  const [joinCode, setJoinCode] = useState("");

  // ── Regex validators ──────────────────────────────────────────────────────
  const TEAM_NAME_REGEX = /^[a-zA-Z0-9\s\-]{2,30}$/;
  const JOIN_CODE_REGEX = /^[a-zA-Z0-9]{6}$/;

  const copyTeamCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea');
      el.value = code;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2000);
    }
  };

  const handleRegister = async () => {
    setLoading(true);
    setRegisterError(null);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setRegisterError("Please login first.");
      setLoading(false);
      return;
    }

    // ── Client-side regex validation ──────────────────────────────────────
    if (registrationMode === "team") {
      if (teamAction === "create" && teamName && !TEAM_NAME_REGEX.test(teamName.trim())) {
        setRegisterError("Team name must be 2–30 characters and contain only letters, numbers, spaces, or hyphens.");
        setLoading(false);
        return;
      }
      if (teamAction === "join" && !JOIN_CODE_REGEX.test(joinCode.trim())) {
        setRegisterError("Team code must be exactly 6 alphanumeric characters.");
        setLoading(false);
        return;
      }
    }

    try {
      if (registrationMode === "individual") {
        const { error } = await supabase.from("registrations").insert({
          event_id: event.id,
          user_id: user.id,
          registration_type: "individual",
          source: "Website",
        });
        if (error) throw error;
      } else {
        // TEAM FLOW
        if (teamAction === "create") {
          if (!teamName) throw new Error("Team name is required");
          console.log("code is", pendingTeamCode)
          // 1. Create Team
          const { data: team, error: teamError } = await supabase
            .from("teams")
            .insert({
              event_id: event.id,
              team_name: teamName,
              leader_user_id: user.id,
              team_code: pendingTeamCode,
            })
            .select()
            .single();

          if (teamError) throw teamError;

          // 2. Add Leader
          await supabase.from("team_members").insert({
            team_id: team.id,
            user_id: user.id,
            role: "leader",
          });

          // 3. Register Team
          await supabase.from("registrations").insert({
            event_id: event.id,
            user_id: user.id,
            team_id: team.id,
            registration_type: "team",
            source: "Website",
          });

          setFinalTeamCode(pendingTeamCode);
        } else {
          // JOIN TEAM
          const cleanCode = joinCode.trim().toUpperCase();
          if (!cleanCode) throw new Error("Team code is required");

          console.log("DEBUG: Attempting to join team...");
          console.log("DEBUG: Searching for Code:", cleanCode);
          console.log("DEBUG: In Event ID:", event.id);


          //gpt code here
          const { data: team, error: findError } = await supabase
            .from("teams")
            .select("id, team_name, event_id")
            .ilike("team_code", cleanCode) // case-insensitive match
            .filter("event_id", "eq", event.id) // avoids type mismatch issues
            .limit(1)
            .maybeSingle();

          if (findError) {
            // console.error("DEBUG: Supabase Find Error:", findError);
            throw new Error(`Database error: ${findError.message}`);
          }

          if (!team) {
            console.warn("DEBUG: No team found. Checking if RLS is blocking...");

            // EXTRA DEBUG CHECK (ignore event id)
            const { data: debugTeam } = await supabase
              .from("teams")
              .select("id, event_id")
              .ilike("team_code", cleanCode)
              .limit(1)
              .maybeSingle();

            if (debugTeam) {
              console.error("DEBUG: Team exists but event_id mismatch OR RLS blocking");
              console.error("Team event_id:", debugTeam.event_id);
              console.error("Current event_id:", event.id);
              throw new Error("Team found but belongs to a different event.");
            }

            throw new Error("Invalid team code. Please double check.");
          }

          // 2. Add Member
          const { error: joinError } = await supabase.from("team_members").insert({
            team_id: team.id,
            user_id: user.id,
            role: "member",
          });

          if (joinError) {
            console.error("DEBUG: Join Member Error:", joinError);
            throw joinError;
          }

          // 3. Register (as member)
          await supabase.from("registrations").insert({
            event_id: event.id,
            user_id: user.id,
            team_id: team.id,
            registration_type: "team",
            source: "Website",
          });
        }
      }

      setSuccess(true);
      setTimeout(() => {
        router.push(`/events/${event.id}`);
        router.refresh();
      }, 3000);

    } catch (err: any) {
      setRegisterError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#000000] flex items-center justify-center p-6 relative overflow-hidden">
        {/* --- Background Effects --- */}
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle, #6D28D9 0%, transparent 70%)' }}></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, #F39C12 0%, transparent 70%)' }}></div>

        <div className="w-full max-w-xl z-10 animate-in fade-in zoom-in duration-500">
          <div className="bg-[#0D0D10]/95 backdrop-blur-xl border border-[#1E293B]/80 rounded-3xl p-8 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden text-center">

            {/* --- Subtle top accent --- */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent"></div>

            <div className="relative mb-6 inline-block">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center mx-auto">
                <CheckCircle2 className="text-emerald-400 w-7 h-7" strokeWidth={1.5} />
              </div>
            </div>

            <h1 className="text-2xl font-bold tracking-tight mb-3 text-white">
              Registration Complete!
            </h1>

            <p className="text-[#94A3B8] text-sm mb-6">
              You&apos;re registered for <span className="text-[#EDCBA8] font-medium">{event.name}</span>
            </p>

            {finalTeamCode && (
              <div className="bg-[#080810] border border-[#1E293B]/80 p-6 rounded-2xl mb-6">
                <p className="text-xs font-semibold text-[#94A3B8]/60 mb-3 uppercase tracking-wide">Your Team Code</p>
                <div className="flex items-center justify-center gap-3">
                  <p className="text-3xl font-mono font-bold tracking-[0.2em] text-[#EDCBA8] select-all">{finalTeamCode}</p>
                  <button
                    onClick={() => copyTeamCode(finalTeamCode)}
                    className="p-2 rounded-lg bg-[#1E293B]/50 hover:bg-[#EDCBA8]/10 border border-[#1E293B] hover:border-[#EDCBA8]/30 transition-all"
                    title="Copy code"
                  >
                    {codeCopied ? (
                      <Check size={16} className="text-emerald-400" />
                    ) : (
                      <Copy size={16} className="text-[#94A3B8]/60" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#94A3B8]/50 mt-3 leading-relaxed">
                  Share this code with your teammates so they can join your team
                </p>
              </div>
            )}

            <div className="flex items-center gap-2 justify-center text-[#94A3B8]/50 text-sm">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Redirecting to event page...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#000000] flex justify-center p-6 relative overflow-hidden selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
      {/* --- Background Effects --- */}
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle, #6D28D9 0%, transparent 70%)' }}></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, #F39C12 0%, transparent 70%)' }}></div>

      <div className="w-full max-w-2xl z-10 pb-28">

        {/* --- Page Header --- */}
        <div className="text-center mb-8 pt-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2 text-white">
            Event Registration
          </h1>
          <p className="text-[#94A3B8] text-sm max-w-lg mx-auto leading-relaxed">
            Register for <span className="text-[#EDCBA8] font-medium">{event.name}</span>
          </p>
        </div>

        {/* --- Step Indicators --- */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#EDCBA8]/15 border border-[#EDCBA8]/30 flex items-center justify-center text-[#EDCBA8] text-xs font-bold">1</div>
            <span className="text-xs font-medium text-[#EDCBA8]">Verify</span>
          </div>
          <div className="w-8 h-[1px] bg-[#1E293B]"></div>
          <div className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${registrationMode ? "bg-[#EDCBA8]/15 border border-[#EDCBA8]/30 text-[#EDCBA8]" : "bg-[#1E293B]/50 border border-[#1E293B] text-[#94A3B8]/40"
              }`}>2</div>
            <span className={`text-xs font-medium ${registrationMode ? "text-[#EDCBA8]" : "text-[#94A3B8]/40"}`}>Register</span>
          </div>
          <div className="w-8 h-[1px] bg-[#1E293B]"></div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#1E293B]/50 border border-[#1E293B] flex items-center justify-center text-[#94A3B8]/40 text-xs font-bold">3</div>
            <span className="text-xs font-medium text-[#94A3B8]/40">Done</span>
          </div>
        </div>

        {/* SECTION 1: CONFIRM IDENTITY */}
        <div className="bg-[#0D0D10]/95 backdrop-blur-xl border border-[#1E293B]/80 rounded-3xl p-6 md:p-8 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden mb-6">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8]/40 to-transparent"></div>

          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-[#EDCBA8]/10 flex items-center justify-center border border-[#EDCBA8]/20">
              <User size={14} className="text-[#EDCBA8]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Your Details</h2>
              <p className="text-xs text-[#94A3B8]/50">Verified from your profile</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <InfoBox label="Full Name" value={profile.full_name} />
            <InfoBox label="College" value={profile.college_name} />
            <InfoBox label="Department" value={profile.department} />
            <InfoBox label="Year of Study" value={`${profile.year_of_study} Year`} />
          </div>
        </div>

        {/* SECTION 2: PARTICIPATION TYPE */}
        <div className="bg-[#0D0D10]/95 backdrop-blur-xl border border-[#1E293B]/80 rounded-3xl p-6 md:p-8 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden mb-28">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8]/40 to-transparent"></div>

          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-[#EDCBA8]/10 flex items-center justify-center border border-[#EDCBA8]/20">
              <Users size={14} className="text-[#EDCBA8]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Participation Mode</h2>
              <p className="text-xs text-[#94A3B8]/50">Choose how you want to participate</p>
            </div>
          </div>

          {event.participation_type === "both" ? (
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => setRegistrationMode("individual")}
                className={`group flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 ${registrationMode === "individual"
                  ? "border-[#EDCBA8]/40 bg-[#EDCBA8]/5"
                  : "border-[#1E293B]/80 bg-[#080810] hover:border-[#EDCBA8]/20"
                  }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${registrationMode === "individual" ? "bg-[#EDCBA8]/15" : "bg-[#1E293B]/50"
                  }`}>
                  <User size={16} className={registrationMode === "individual" ? "text-[#EDCBA8]" : "text-[#94A3B8]/50"} />
                </div>
                <div className="text-left">
                  <p className={`font-semibold text-sm transition-colors ${registrationMode === "individual" ? "text-white" : "text-[#94A3B8]"}`}>Individual</p>
                  <p className="text-[10px] text-[#94A3B8]/40">Solo registration</p>
                </div>
              </button>

              <button
                onClick={() => setRegistrationMode("team")}
                className={`group flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 ${registrationMode === "team"
                  ? "border-[#EDCBA8]/40 bg-[#EDCBA8]/5"
                  : "border-[#1E293B]/80 bg-[#080810] hover:border-[#EDCBA8]/20"
                  }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${registrationMode === "team" ? "bg-[#EDCBA8]/15" : "bg-[#1E293B]/50"
                  }`}>
                  <Users size={16} className={registrationMode === "team" ? "text-[#EDCBA8]" : "text-[#94A3B8]/50"} />
                </div>
                <div className="text-left">
                  <p className={`font-semibold text-sm transition-colors ${registrationMode === "team" ? "text-white" : "text-[#94A3B8]"}`}>Team</p>
                  <p className="text-[10px] text-[#94A3B8]/40">Create or join a team</p>
                </div>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-[#080810] border border-[#1E293B]/80 mb-6">
              {event.participation_type === "individual" ? <User size={16} className="text-[#EDCBA8]" /> : <Users size={16} className="text-[#EDCBA8]" />}
              <p className="text-sm text-[#94A3B8]">
                This event requires <span className="capitalize font-semibold text-[#EDCBA8]">{event.participation_type}</span> registration
              </p>
            </div>
          )}

          {/* TEAM DETAILS FORM */}
          {registrationMode === "team" && (
            <div className="pt-6 border-t border-[#1E293B]/50 animate-in slide-in-from-top-4 duration-500">
              {/* Toggle: Create vs Join */}
              <div className="flex bg-[#080810] p-1 rounded-xl mb-6 border border-[#1E293B]/80">
                <button
                  onClick={() => setTeamAction("create")}
                  className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${teamAction === "create"
                    ? "bg-gradient-to-r from-[#EDCBA8] to-[#dbb88e] text-[#1a1000] shadow-lg"
                    : "text-[#94A3B8] hover:text-white hover:bg-[#1E293B]/30"
                    }`}
                >
                  <Crown size={13} />
                  Create Team
                </button>
                <button
                  onClick={() => setTeamAction("join")}
                  className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${teamAction === "join"
                    ? "bg-gradient-to-r from-[#EDCBA8] to-[#dbb88e] text-[#1a1000] shadow-lg"
                    : "text-[#94A3B8] hover:text-white hover:bg-[#1E293B]/30"
                    }`}
                >
                  <UserPlus size={13} />
                  Join Team
                </button>
              </div>

              {teamAction === "create" ? (
                <div className="space-y-5">
                  {/* Team Name Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5">
                      Team Name <span className="text-red-400/60">*</span>
                    </label>
                    <input
                      placeholder="Enter your team name"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="form-input-focus w-full bg-[#080810] border border-[#1E293B]/80 rounded-xl py-3.5 px-4 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all"
                    />
                    <p className="text-xs text-[#94A3B8]/40 ml-0.5">You&apos;ll be the team leader</p>
                  </div>

                  {/* Team Code Display */}
                  <div className="p-5 bg-[#080810] border border-[#1E293B]/80 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-semibold text-[#94A3B8]/60 uppercase tracking-wide">Your Team Code</p>
                      <button
                        onClick={() => copyTeamCode(pendingTeamCode)}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1E293B]/50 hover:bg-[#EDCBA8]/10 border border-[#1E293B] hover:border-[#EDCBA8]/30 text-[10px] font-medium text-[#94A3B8] hover:text-[#EDCBA8] transition-all"
                      >
                        {codeCopied ? <Check size={11} /> : <Copy size={11} />}
                        {codeCopied ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <p className="text-2xl font-mono font-bold tracking-[0.2em] text-[#EDCBA8]">{pendingTeamCode}</p>
                    <p className="text-xs text-[#94A3B8]/40 mt-2">Share this code with teammates after registration</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5">
                      Team Code <span className="text-red-400/60">*</span>
                    </label>
                    <div className="relative">
                      <input
                        placeholder="Enter 6-character code"
                        value={joinCode}
                        onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                        maxLength={6}
                        className="form-input-focus w-full bg-[#080810] border border-[#1E293B]/80 rounded-xl py-3.5 px-4 text-white text-lg font-mono tracking-[0.3em] text-center placeholder-[#94A3B8]/25 focus:outline-none transition-all uppercase"
                      />
                      {joinCode.length === 6 && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          <CheckCircle2 size={16} className="text-emerald-400 animate-checkmark" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-[#94A3B8]/40 text-center">Ask your team leader for the 6-character code</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* FOOTER ACTION */}
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/95 to-transparent pt-6 pb-6 px-6 flex justify-center z-50">
          <div className="w-full max-w-2xl">
            {registerError && (
              <div className="mb-3 flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/8 border border-red-500/15 animate-shake">
                <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-red-400 text-[13px] leading-relaxed">{registerError}</p>
              </div>
            )}
            <button
              onClick={handleRegister}
              disabled={loading}
              className="w-full group relative overflow-hidden rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_-10px_40px_-10px_rgba(237,203,168,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#EDCBA8] to-[#dbb88e] group-hover:from-[#f2dbbe] group-hover:to-[#e8c9a0] transition-all duration-300"></div>
              <div className="relative py-4 px-6 flex items-center justify-center gap-2.5 text-[#1a1000] font-bold text-sm tracking-wide">
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Registration</span>
                    <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </div>
            </button>
            <p className="text-[11px] text-[#94A3B8]/30 text-center mt-2.5">
              By registering, you agree to the event guidelines
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3.5 bg-[#080810] rounded-xl border border-[#1E293B]/80 group hover:border-[#EDCBA8]/15 transition-colors">
      <p className="text-[10px] uppercase tracking-wider font-semibold text-[#94A3B8]/40 mb-1 group-hover:text-[#EDCBA8]/50 transition-colors">{label}</p>
      <p className="font-medium text-sm text-[#E2E8F0]">{value || "N/A"}</p>
    </div>
  );
}
