'use client'

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { Mail, Loader2, ChevronRight, AlertCircle, KeyRound, CheckCircle2, ArrowLeft } from "lucide-react";

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [emailTouched, setEmailTouched] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  // ── Regex validators ──────────────────────────────────────────────────────
  const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
  const isEmailValid = EMAIL_REGEX.test(email);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    // ── Client-side regex validation ──────────────────────────────────────
    if (!EMAIL_REGEX.test(email)) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    if (!captchaToken) {
      setError("Please complete the CAPTCHA challenge.");
      setIsLoading(false);
      return;
    }

    try {
      // The url which will be included in the email. This URL needs to be configured in your redirect URLs in the Supabase dashboard at https://supabase.com/dashboard/project/_/auth/url-configuration
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/update-password`,
        captchaToken: captchaToken,
      });
      if (error) throw error;
      setSuccess(true);
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
      setCaptchaToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="bg-[#0D0D10]/95 backdrop-blur-xl border border-[#1E293B]/80 rounded-3xl p-8 md:p-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden">
        {/* --- Subtle top accent --- */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8]/40 to-transparent"></div>

        {/* --- Header --- */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#EDCBA8]/20 to-[#EDCBA8]/5 border border-[#EDCBA8]/20 flex items-center justify-center mb-5">
            {success ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />
            ) : (
              <KeyRound className="w-5 h-5 text-[#EDCBA8]" strokeWidth={1.5} />
            )}
          </div>

          <h1 className="text-2xl font-bold tracking-tight mb-2 text-center text-white">
            {success ? "Check Your Email" : "Reset Password"}
          </h1>

          <p className="text-[#94A3B8] text-sm text-center max-w-xs leading-relaxed">
            {success
              ? "We've sent password reset instructions to your email address."
              : "Enter your email and we'll send you a link to reset your password."}
          </p>
        </div>

        {success ? (
          <div className="space-y-6">
            {/* Success confirmation */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/8 border border-emerald-500/15">
              <Mail className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-emerald-400 text-sm font-medium mb-1">Email sent successfully</p>
                <p className="text-[#94A3B8]/60 text-xs leading-relaxed">
                  Check your inbox and spam folder for the reset link. The link expires in 1 hour.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => { setSuccess(false); setCaptchaToken(null); }}
                className="w-full py-3 px-4 rounded-xl border border-[#1E293B]/80 bg-[#080810] text-[#94A3B8] text-sm font-medium hover:text-white hover:border-[#EDCBA8]/30 transition-all"
              >
                Didn&apos;t receive it? Try Again
              </button>

              <Link
                href="/auth/login"
                className="w-full py-3 px-4 rounded-xl text-sm font-medium text-center flex items-center justify-center gap-2 text-[#94A3B8]/60 hover:text-[#EDCBA8] transition-colors"
              >
                <ArrowLeft size={14} />
                Back to Sign In
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleForgotPassword} className="space-y-5">
            {/* --- Email Field --- */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5 flex items-center gap-2">
                Email Address
                {emailTouched && email && (
                  isEmailValid ? (
                    <span className="text-emerald-400 text-[10px] font-medium animate-checkmark inline-flex items-center gap-1">✓</span>
                  ) : (
                    <span className="text-red-400/80 text-[10px] font-medium">Invalid format</span>
                  )
                )}
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/30 group-focus-within:text-[#EDCBA8] transition-colors duration-200">
                  <Mail size={16} />
                </div>
                <input
                  ref={emailRef}
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="form-input-focus w-full bg-[#080810] border border-[#1E293B]/80 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailTouched(true)}
                />
              </div>
            </div>

            {/* --- CAPTCHA --- */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5">Verification</label>
              <div className="w-full bg-[#080810] border border-[#1E293B]/80 rounded-xl overflow-hidden transition-all hover:border-[#1E293B] flex justify-center py-2.5">
                <div className="scale-[0.85] origin-center">
                  <Turnstile
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                    onSuccess={(token) => setCaptchaToken(token)}
                    onError={() => setError("CAPTCHA validation failed")}
                    onExpire={() => setCaptchaToken(null)}
                    options={{
                      theme: 'dark',
                      size: 'normal',
                      appearance: 'always'
                    }}
                    className="!max-w-full"
                  />
                </div>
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
                    <span>Send Reset Link</span>
                    <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </div>
            </button>

            {/* --- Footer Link --- */}
            <div className="pt-3 text-center">
              <Link
                href="/auth/login"
                className="text-sm text-[#94A3B8]/60 hover:text-[#EDCBA8] transition-colors inline-flex items-center gap-1.5"
              >
                <ArrowLeft size={14} />
                Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
