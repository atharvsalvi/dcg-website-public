"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect, useMemo } from "react";
import { Lock, Eye, EyeOff, Loader2, ChevronRight, AlertCircle, ShieldCheck, Check, X } from "lucide-react";

// Password requirement checker
function usePasswordRequirements(password: string) {
  return useMemo(() => ({
    length: password.length >= 12,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  }), [password]);
}

function getPasswordStrength(reqs: ReturnType<typeof usePasswordRequirements>): { score: number; label: string; color: string } {
  const count = Object.values(reqs).filter(Boolean).length;
  if (count <= 1) return { score: 1, label: "Weak", color: "bg-red-500" };
  if (count <= 2) return { score: 2, label: "Fair", color: "bg-orange-500" };
  if (count <= 3) return { score: 3, label: "Good", color: "bg-amber-400" };
  if (count <= 4) return { score: 4, label: "Strong", color: "bg-emerald-400" };
  return { score: 5, label: "Excellent", color: "bg-emerald-400" };
}

export function UpdatePasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const passwordRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    passwordRef.current?.focus();
  }, []);

  // ── Regex validators ──────────────────────────────────────────────────────
  const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{12,}$/;

  const passwordReqs = usePasswordRequirements(password);
  const strength = getPasswordStrength(passwordReqs);
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;
  const passwordsMismatch = confirmPassword.length > 0 && password !== confirmPassword;

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    // ── Client-side regex validation ──────────────────────────────────────
    if (!PASSWORD_REGEX.test(password)) {
      setError(
        "Password must be at least 12 characters and include an uppercase letter, a lowercase letter, a number, and a special character."
      );
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      // Update this route to redirect to an authenticated route. The user already has an active session.
      router.push("/protected");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const requirementItems = [
    { key: "length", label: "At least 12 characters", met: passwordReqs.length },
    { key: "uppercase", label: "One uppercase letter", met: passwordReqs.uppercase },
    { key: "lowercase", label: "One lowercase letter", met: passwordReqs.lowercase },
    { key: "number", label: "One number", met: passwordReqs.number },
    { key: "special", label: "One special character", met: passwordReqs.special },
  ];

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="bg-[#0D0D10]/95 backdrop-blur-xl border border-[#1E293B]/80 rounded-3xl p-8 md:p-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden">
        {/* --- Subtle top accent --- */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8]/40 to-transparent"></div>

        {/* --- Header --- */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#EDCBA8]/20 to-[#EDCBA8]/5 border border-[#EDCBA8]/20 flex items-center justify-center mb-5">
            <ShieldCheck className="w-5 h-5 text-[#EDCBA8]" strokeWidth={1.5} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight mb-2 text-center text-white">
            Set New Password
          </h1>

          <p className="text-[#94A3B8] text-sm text-center max-w-xs leading-relaxed">
            Choose a strong, unique password for your account
          </p>
        </div>

        <form onSubmit={handleUpdatePassword} className="space-y-5">
          {/* --- New Password Field --- */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5">
              New Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/30 group-focus-within:text-[#EDCBA8] transition-colors duration-200">
                <Lock size={16} />
              </div>
              <input
                ref={passwordRef}
                id="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                className="form-input-focus w-full bg-[#080810] border border-[#1E293B]/80 rounded-xl py-3.5 pl-11 pr-12 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => { if (!password) setPasswordFocused(false); }}
                placeholder="Create your new password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#94A3B8]/40 hover:text-[#EDCBA8] transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* --- Password Strength Meter --- */}
            {(passwordFocused || password) && (
              <div className="space-y-3 pt-1 pb-2 validation-enter">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1 flex-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`strength-segment h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= strength.score
                          ? `${strength.color} active`
                          : "bg-[#1E293B]/60"
                          }`}
                      />
                    ))}
                  </div>
                  <span className={`text-[11px] font-semibold tracking-wide min-w-[60px] text-right ${strength.score <= 1 ? "text-red-400" :
                    strength.score <= 2 ? "text-orange-400" :
                      strength.score <= 3 ? "text-amber-400" :
                        "text-emerald-400"
                    }`}>
                    {password ? strength.label : ""}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 pb-1">
                  {requirementItems.map((req) => (
                    <div key={req.key} className="flex items-center gap-1.5">
                      {req.met ? (
                        <Check size={12} className="text-emerald-400 flex-shrink-0" />
                      ) : (
                        <X size={12} className="text-[#94A3B8]/25 flex-shrink-0" />
                      )}
                      <span className={`text-[11px] transition-colors ${req.met ? "text-emerald-400/90" : "text-[#94A3B8]/40"
                        }`}>
                        {req.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* --- Confirm Password Field --- */}
          <div className="space-y-2">
            <label htmlFor="confirm-password" className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5 flex items-center gap-2">
              Confirm Password
              {passwordsMatch && (
                <span className="text-emerald-400 text-[10px] font-medium animate-checkmark inline-flex items-center gap-1">✓ Match</span>
              )}
              {passwordsMismatch && (
                <span className="text-red-400/80 text-[10px] font-medium">Passwords don&apos;t match</span>
              )}
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/30 group-focus-within:text-[#EDCBA8] transition-colors duration-200">
                <Lock size={16} />
              </div>
              <input
                id="confirm-password"
                type={showConfirm ? "text" : "password"}
                required
                autoComplete="new-password"
                className={`form-input-focus w-full bg-[#080810] border rounded-xl py-3.5 pl-11 pr-12 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all ${passwordsMismatch
                  ? "border-red-500/40"
                  : passwordsMatch
                    ? "border-emerald-500/30"
                    : "border-[#1E293B]/80"
                  }`}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your new password"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#94A3B8]/40 hover:text-[#EDCBA8] transition-colors"
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* --- Error Message --- */}
          {error && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/8 border border-red-500/15 animate-shake">
              <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-red-400 text-[13px] leading-relaxed">{error}</p>
            </div>
          )}

          {/* --- Submit Button --- */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full group relative overflow-hidden rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-1"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#EDCBA8] to-[#dbb88e] group-hover:from-[#f2dbbe] group-hover:to-[#e8c9a0] transition-all duration-300"></div>
            <div className="relative py-3.5 px-6 flex items-center justify-center gap-2 text-[#1a1000] font-bold text-sm tracking-wide">
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <span>Update Password</span>
                  <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </div>
          </button>
        </form>
      </div>
    </div>
  );
}
