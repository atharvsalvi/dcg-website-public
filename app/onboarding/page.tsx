"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { User, Phone, School, BookOpen, GraduationCap, ChevronRight, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export default function OnboardingPage() {

  const supabase = createClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    college_name: "",
    department: "",
    year_of_study: "",
  });

  // Auto-focus first field
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  // ── Regex validators ──────────────────────────────────────────────────────
  const FULL_NAME_REGEX = /^[a-zA-Z\s]{2,60}$/;
  const PHONE_REGEX = /^[6-9]\d{9}$/;
  const TEXT_FIELD_REGEX = /^[a-zA-Z0-9\s\-&.,()]{2,100}$/;
  const YEAR_REGEX = /^([1-6]|[1-6](st|nd|rd|th))$/i;

  // Completion progress
  const completedFields = [
    form.full_name.trim().length >= 2,
    form.phone.trim().length === 10,
    form.college_name.trim().length >= 2,
    form.department.trim().length >= 2,
    form.year_of_study.trim().length >= 1,
  ];
  const completionCount = completedFields.filter(Boolean).length;
  const completionPercent = (completionCount / 5) * 100;

  const submit = async () => {
    // Block if per-field errors exist
    if (nameError || phoneError) return;

    setLoading(true);
    setFormError(null);

    // 1. Get Current User
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      alert("User not logged in");
      setLoading(false);
      return;
    }

    // 2. Validate inputs with regex
    if (!form.full_name.trim() || !FULL_NAME_REGEX.test(form.full_name.trim())) {
      setFormError("Full name must be 2–60 characters and contain only letters and spaces.");
      setLoading(false);
      return;
    }

    if (form.phone && !PHONE_REGEX.test(form.phone.trim())) {
      setFormError("Enter a valid Indian phone number (e.g. 9876543210 or +919876543210).");
      setLoading(false);
      return;
    }

    if (form.college_name && !TEXT_FIELD_REGEX.test(form.college_name.trim())) {
      setFormError("College name contains invalid characters.");
      setLoading(false);
      return;
    }

    if (form.department && !TEXT_FIELD_REGEX.test(form.department.trim())) {
      setFormError("Department name contains invalid characters.");
      setLoading(false);
      return;
    }

    if (form.year_of_study && !YEAR_REGEX.test(form.year_of_study.trim())) {
      setFormError("Year of study must be a number (1–6) or ordinal (1st, 2nd, 3rd…).");
      setLoading(false);
      return;
    }

    // 3. CREATE OR UPDATE PROFILE
    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        full_name: form.full_name,
        phone: form.phone,
        college_name: form.college_name,
        department: form.department,
        year_of_study: form.year_of_study,
        role: 'user',
      })
      .select();

    if (error) {
      console.error("Onboarding Error:", error);
      setFormError(error.message);
      setLoading(false);
      return;
    }

    // 4. Success Redirect
    const redirectUrl = localStorage.getItem("postLoginRedirect") || "/";
    localStorage.removeItem("postLoginRedirect");
    router.push(redirectUrl);
    router.refresh();
  };

  return (
    <div className="min-h-screen w-full bg-[#000000] flex flex-col items-center justify-start pt-28 md:pt-36 p-6 relative overflow-hidden selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
      {/* --- Atmospheric Depth --- */}
      <div
        className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6D28D9 0%, transparent 70%)' }}
      ></div>
      <div
        className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F39C12 0%, transparent 70%)' }}
      ></div>

      <div className="w-full max-w-xl z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="bg-[#0D0D10]/95 backdrop-blur-xl border border-[#1E293B]/80 rounded-3xl p-8 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden">

          {/* --- Subtle top accent --- */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8]/40 to-transparent"></div>

          {/* --- Header --- */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#EDCBA8]/20 to-[#EDCBA8]/5 border border-[#EDCBA8]/20 flex items-center justify-center mb-5">
              <User className="w-5 h-5 text-[#EDCBA8]" strokeWidth={1.5} />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 text-center text-white">
              Complete Your Profile
            </h1>

            <p className="text-[#94A3B8] text-sm text-center max-w-xs leading-relaxed">
              Tell us about yourself so we can personalize your experience
            </p>
          </div>

          {/* --- Progress Bar --- */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#94A3B8]/50">Profile Completion</span>
              <span className="text-xs font-semibold text-[#EDCBA8]">{completionCount}/5 fields</span>
            </div>
            <div className="h-1.5 bg-[#1E293B]/60 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#EDCBA8] to-[#dbb88e] rounded-full transition-all duration-500 ease-out"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>

          <div className="space-y-5">
            {/* --- Full Name --- */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5 flex items-center gap-2">
                Full Name <span className="text-red-400/60">*</span>
                {form.full_name.trim().length >= 2 && !nameError && (
                  <CheckCircle2 size={12} className="text-emerald-400 animate-checkmark" />
                )}
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/30 group-focus-within:text-[#EDCBA8] transition-colors duration-200">
                  <User size={16} />
                </div>
                <input
                  ref={nameRef}
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  className={`form-input-focus w-full bg-[#080810] border rounded-xl py-3.5 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all ${nameError
                    ? "border-red-500/50 focus:border-red-500/50"
                    : "border-[#1E293B]/80"
                    }`}
                  value={form.full_name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({ ...form, full_name: val });
                    if (val && /[^a-zA-Z\s]/.test(val)) {
                      setNameError("Name can only contain letters and spaces.");
                    } else {
                      setNameError(null);
                    }
                  }}
                />
              </div>
              {nameError && (
                <p className="text-red-400 text-xs ml-0.5 font-medium validation-enter">{nameError}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* --- Phone --- */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5 flex items-center gap-2">
                  Phone Number
                  {form.phone.trim().length === 10 && !phoneError && (
                    <CheckCircle2 size={12} className="text-emerald-400 animate-checkmark" />
                  )}
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/30 group-focus-within:text-[#EDCBA8] transition-colors duration-200">
                    <Phone size={16} />
                  </div>
                  <input
                    type="tel"
                    placeholder="9876543210"
                    maxLength={10}
                    inputMode="numeric"
                    autoComplete="tel"
                    className={`form-input-focus w-full bg-[#080810] border rounded-xl py-3.5 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all ${phoneError
                      ? "border-red-500/50 focus:border-red-500/50"
                      : "border-[#1E293B]/80"
                      }`}
                    value={form.phone}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm({ ...form, phone: val });
                      if (val && /\D/.test(val)) {
                        setPhoneError("Only digits allowed (0–9)");
                      } else {
                        setPhoneError(null);
                      }
                    }}
                  />
                </div>
                {phoneError && (
                  <p className="text-red-400 text-xs ml-0.5 font-medium validation-enter">{phoneError}</p>
                )}
              </div>

              {/* --- College --- */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5 flex items-center gap-2">
                  Institution
                  {form.college_name.trim().length >= 2 && (
                    <CheckCircle2 size={12} className="text-emerald-400 animate-checkmark" />
                  )}
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/30 group-focus-within:text-[#EDCBA8] transition-colors duration-200">
                    <School size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="Your college or university"
                    autoComplete="organization"
                    className="form-input-focus w-full bg-[#080810] border border-[#1E293B]/80 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all"
                    value={form.college_name}
                    onChange={(e) => setForm({ ...form, college_name: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* --- Department --- */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5 flex items-center gap-2">
                  Department
                  {form.department.trim().length >= 2 && (
                    <CheckCircle2 size={12} className="text-emerald-400 animate-checkmark" />
                  )}
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/30 group-focus-within:text-[#EDCBA8] transition-colors duration-200">
                    <BookOpen size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. Computer Science"
                    className="form-input-focus w-full bg-[#080810] border border-[#1E293B]/80 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                  />
                </div>
              </div>

              {/* --- Year --- */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5 flex items-center gap-2">
                  Year of Study
                  {form.year_of_study.trim().length >= 1 && (
                    <CheckCircle2 size={12} className="text-emerald-400 animate-checkmark" />
                  )}
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/30 group-focus-within:text-[#EDCBA8] transition-colors duration-200">
                    <GraduationCap size={16} />
                  </div>
                  <select
                    className="form-input-focus w-full bg-[#080810] border border-[#1E293B]/80 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none transition-all appearance-none cursor-pointer"
                    value={form.year_of_study}
                    onChange={(e) => setForm({ ...form, year_of_study: e.target.value })}
                  >
                    <option value="" className="bg-[#0D0D10] text-[#94A3B8]">Select year</option>
                    <option value="1" className="bg-[#0D0D10]">1st Year</option>
                    <option value="2" className="bg-[#0D0D10]">2nd Year</option>
                    <option value="3" className="bg-[#0D0D10]">3rd Year</option>
                    <option value="4" className="bg-[#0D0D10]">4th Year</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-[#94A3B8]/30">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            </div>

            {/* --- Error Message --- */}
            {formError && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/8 border border-red-500/15 animate-shake">
                <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-red-400 text-[13px] leading-relaxed">{formError}</p>
              </div>
            )}

            {/* --- Submit Button --- */}
            <button
              onClick={submit}
              disabled={loading || !form.full_name.trim()}
              className="w-full mt-2 group relative overflow-hidden rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#EDCBA8] to-[#dbb88e] group-hover:from-[#f2dbbe] group-hover:to-[#e8c9a0] transition-all duration-300"></div>
              <div className="relative py-3.5 px-6 flex items-center justify-center gap-2 text-[#1a1000] font-bold text-sm tracking-wide">
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    <span>Complete Profile</span>
                    <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </div>
        </div>

        <p className="text-center text-[#94A3B8]/20 mt-8 text-[11px] font-medium tracking-wide">
          Your information is securely stored and never shared
        </p>
      </div>
    </div>
  );
}
