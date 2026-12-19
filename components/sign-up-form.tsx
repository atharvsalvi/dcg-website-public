"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect, useMemo } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { Mail, Lock, ChevronRight, Loader2, Eye, EyeOff, AlertCircle, Check, X, ShieldCheck } from "lucide-react";

const ALLOWED_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "ymail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "msn.com",
  "yahoo.co.uk",
  "yahoo.co.in",
  "yahoo.fr",
  "yahoo.com.br",
  "hotmail.co.uk",
  "hotmail.fr",
  "aol.com",
  "comcast.net",
  "rediffmail.com",
  "wanadoo.fr",
  "orange.fr",
  "free.fr",
  "gmx.de",
  "web.de",
  "yandex.ru",
  "mail.ru",
  "libero.it",
  "uol.com.br",
  "bol.com.br",
];

const isAllowedDomain = (email: string) => {
  const domain = email.split("@")[1]?.toLowerCase();
  return (
    !!domain &&
    (ALLOWED_DOMAINS.includes(domain) ||
      domain.endsWith(".onmicrosoft.com"))
  );
};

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

export function SignUpForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [repeatPassword, setRepeatPassword] = useState("");
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  const router = useRouter();

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
  const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{12,}$/;

  const isEmailValid = EMAIL_REGEX.test(email);
  const passwordReqs = usePasswordRequirements(password);
  const strength = getPasswordStrength(passwordReqs);
  const passwordsMatch = repeatPassword.length > 0 && password === repeatPassword;
  const passwordsMismatch = repeatPassword.length > 0 && password !== repeatPassword;

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    if (!EMAIL_REGEX.test(email)) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    if (!PASSWORD_REGEX.test(password)) {
      setError(
        "Password must be at least 12 characters and include an uppercase letter, a lowercase letter, a number, and a special character."
      );
      setIsLoading(false);
      return;
    }

    if (password !== repeatPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (!captchaToken) {
      setError("Please complete the CAPTCHA challenge.");
      setIsLoading(false);
      return;
    }

    if (!acceptedTerms) {
      setError("You must agree to the Terms & Conditions and Privacy Policy.");
      setIsLoading(false);
      return;
    }

    if (!isAllowedDomain(email)) {
      setError(
        "Sign up with this email domain is not allowed. Please use an approved email address."
      );
      setIsLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/protected`,
          captchaToken: captchaToken,
        },
      });

      if (error) throw error;

      router.push("/auth/sign-up-success");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
      setCaptchaToken(null);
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
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#EDCBA8]/40 to-transparent"></div>

        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#EDCBA8]/20 to-[#EDCBA8]/5 border border-[#EDCBA8]/20 flex items-center justify-center mb-5">
            <ShieldCheck className="w-5 h-5 text-[#EDCBA8]" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight mb-2 text-center text-white">
            Create Account
          </h1>
          <p className="text-[#94A3B8] text-sm text-center max-w-xs leading-relaxed">
            Set up your professional account in seconds
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <button
            type="button"
            onClick={async () => {
              const supabase = createClient();
              await supabase.auth.signInWithOAuth({
                provider: "google",
                options: { redirectTo: `${window.location.origin}/auth/callback` },
              });
            }}
            className="w-full group/google flex items-center justify-center gap-3 bg-[#080810] hover:bg-[#0f0f1a] border border-[#1E293B]/80 hover:border-[#EDCBA8]/30 rounded-xl py-3.5 px-6 text-white/90 hover:text-white font-medium text-sm transition-all duration-300 active:scale-[0.98] cursor-pointer hover:shadow-[0_0_20px_-6px_rgba(237,203,168,0.15)]"
          >
            <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center group-hover/google:bg-white/15 transition-colors duration-300">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            </div>
            Continue with Google
          </button>

          <button
            type="button"
            onClick={async () => {
              const supabase = createClient();
              await supabase.auth.signInWithOAuth({
                provider: "github",
                options: { redirectTo: `${window.location.origin}/auth/callback` },
              });
            }}
            className="w-full group/github flex items-center justify-center gap-3 bg-[#080810] hover:bg-[#0f0f1a] border border-[#1E293B]/80 hover:border-[#EDCBA8]/30 rounded-xl py-3.5 px-6 text-white/90 hover:text-white font-medium text-sm transition-all duration-300 active:scale-[0.98] cursor-pointer hover:shadow-[0_0_20px_-6px_rgba(237,203,168,0.15)]"
          >
            <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center group-hover/github:bg-white/15 transition-colors duration-300">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </div>
            Continue with GitHub
          </button>

          <button
            type="button"
            onClick={async () => {
              const supabase = createClient();
              await supabase.auth.signInWithOAuth({
                provider: "linkedin_oidc",
                options: { redirectTo: `${window.location.origin}/auth/callback` },
              });
            }}
            className="w-full group/linkedin flex items-center justify-center gap-3 bg-[#080810] hover:bg-[#0f0f1a] border border-[#1E293B]/80 hover:border-[#EDCBA8]/30 rounded-xl py-3.5 px-6 text-white/90 hover:text-white font-medium text-sm transition-all duration-300 active:scale-[0.98] cursor-pointer hover:shadow-[0_0_20px_-6px_rgba(237,203,168,0.15)]"
          >
            <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center group-hover/linkedin:bg-white/15 transition-colors duration-300">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </div>
            Continue with LinkedIn
          </button>
        </div>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 border-t border-dashed border-[#1E293B]"></div>
          <span className="text-[11px] font-semibold text-[#94A3B8]/40 uppercase tracking-[0.2em]">or</span>
          <div className="flex-1 border-t border-dashed border-[#1E293B]"></div>
        </div>

        <form onSubmit={handleSignUp} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5 flex items-center gap-2">
              Email Address
              {emailTouched && email && (
                isEmailValid ? (
                  <span className="text-emerald-400 text-[10px] font-medium animate-checkmark inline-flex items-center gap-1">✓ Valid</span>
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

          <div className="space-y-2">
            <label htmlFor="password" className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5">
              Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/30 group-focus-within:text-[#EDCBA8] transition-colors duration-200">
                <Lock size={16} />
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                required
                autoComplete="new-password"
                className="form-input-focus w-full bg-[#080810] border border-[#1E293B]/80 rounded-xl py-3.5 pl-11 pr-12 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => { if (!password) setPasswordFocused(false); }}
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

            {(passwordFocused || password) && (
              <div className="space-y-3 pt-1 validation-enter">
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

                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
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

          <div className="space-y-2">
            <label htmlFor="repeat-password" className="text-xs font-semibold text-[#94A3B8]/70 ml-0.5 flex items-center gap-2">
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
                id="repeat-password"
                type={showRepeatPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                required
                autoComplete="new-password"
                className={`form-input-focus w-full bg-[#080810] border rounded-xl py-3.5 pl-11 pr-12 text-white text-sm placeholder-[#94A3B8]/25 focus:outline-none transition-all ${passwordsMismatch
                  ? "border-red-500/40"
                  : passwordsMatch
                    ? "border-emerald-500/30"
                    : "border-[#1E293B]/80"
                  }`}
                value={repeatPassword}
                onChange={(e) => setRepeatPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#94A3B8]/40 hover:text-[#EDCBA8] transition-colors"
                aria-label={showRepeatPassword ? "Hide repeat password" : "Show repeat password"}
              >
                {showRepeatPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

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

          <div className="flex items-start gap-2 text-sm text-[#94A3B8]/70 mt-1">
            <input
              type="checkbox"
              id="terms"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-[3px] accent-[#EDCBA8] cursor-pointer"
            />
            <label htmlFor="terms" className="leading-relaxed">
              I agree to the{" "}
              <Link
                href="/terms"
                className="text-[#EDCBA8] hover:underline"
                target="_blank"
              >
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-[#EDCBA8] hover:underline"
                target="_blank"
              >
                Privacy Policy
              </Link>.
            </label>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/8 border border-red-500/15 animate-shake">
              <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-red-400 text-[13px] leading-relaxed">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || !acceptedTerms}
            className="w-full group relative overflow-hidden rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-1"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#EDCBA8] to-[#dbb88e] group-hover:from-[#f2dbbe] group-hover:to-[#e8c9a0] transition-all duration-300"></div>
            <div className="relative py-3.5 px-6 flex items-center justify-center gap-2 text-[#1a1000] font-bold text-sm tracking-wide">
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <span>Create Account</span>
                  <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </div>
          </button>

          <div className="pt-3 text-center">
            <p className="text-sm text-[#94A3B8]/60">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-[#EDCBA8] font-medium hover:underline underline-offset-4 decoration-[#EDCBA8]/30 transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}