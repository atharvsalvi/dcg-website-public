import Link from "next/link";
import { Mail, CheckCircle2, ChevronRight, ArrowRight } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-[#000000] flex items-center justify-center p-6 relative overflow-hidden selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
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
        <div className="bg-[#0D0D10]/95 backdrop-blur-xl border border-[#1E293B]/80 rounded-3xl p-8 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden text-center">

          {/* --- Subtle top accent --- */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent"></div>

          <div className="flex flex-col items-center mb-8">
            {/* Success icon */}
            <div className="relative mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center">
                <Mail className="text-[#EDCBA8] w-7 h-7" strokeWidth={1.5} />
                <div className="absolute -bottom-1.5 -right-1.5 bg-emerald-500 rounded-full p-1 border-[3px] border-[#0D0D10]">
                  <CheckCircle2 size={10} className="text-white" />
                </div>
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 text-white">
              Account Created!
            </h1>

            <p className="text-[#94A3B8] text-sm max-w-sm leading-relaxed">
              We&apos;ve sent a verification email to your inbox. Please check your email and click the link to activate your account.
            </p>
          </div>

          {/* Steps indicator */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                <CheckCircle2 size={12} className="text-emerald-400" />
              </div>
              <span className="text-xs font-medium text-emerald-400">Sign Up</span>
            </div>
            <div className="w-6 h-[1px] bg-[#EDCBA8]/30"></div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#EDCBA8]/15 border border-[#EDCBA8]/30 flex items-center justify-center text-[#EDCBA8] text-[10px] font-bold animate-pulse">2</div>
              <span className="text-xs font-medium text-[#EDCBA8]">Verify Email</span>
            </div>
            <div className="w-6 h-[1px] bg-[#1E293B]"></div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#1E293B]/50 border border-[#1E293B] flex items-center justify-center text-[#94A3B8]/40 text-[10px] font-bold">3</div>
              <span className="text-xs font-medium text-[#94A3B8]/40">Login</span>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-[#080810] border border-[#1E293B]/80 rounded-xl p-4 mb-6 text-left">
            <p className="text-xs font-semibold text-[#94A3B8]/60 mb-2">Didn&apos;t receive the email?</p>
            <ul className="text-xs text-[#94A3B8]/40 space-y-1.5">
              <li className="flex items-start gap-2">
                <ArrowRight size={10} className="mt-1 text-[#EDCBA8]/40 flex-shrink-0" />
                Check your spam or junk folder
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight size={10} className="mt-1 text-[#EDCBA8]/40 flex-shrink-0" />
                Make sure you entered the correct email
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight size={10} className="mt-1 text-[#EDCBA8]/40 flex-shrink-0" />
                Wait a few minutes and try again
              </li>
            </ul>
          </div>

          <Link
            href="/auth/login"
            className="w-full group relative overflow-hidden rounded-xl transition-all duration-200 active:scale-[0.98] block"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#EDCBA8] to-[#dbb88e] group-hover:from-[#f2dbbe] group-hover:to-[#e8c9a0] transition-all duration-300"></div>
            <div className="relative py-3.5 px-6 flex items-center justify-center gap-2 text-[#1a1000] font-bold text-sm tracking-wide">
              <span>Continue to Sign In</span>
              <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}
