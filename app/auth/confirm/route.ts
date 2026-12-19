import { createClient } from "@/lib/supabase/server";
import { type EmailOtpType } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = searchParams.get("next") ?? "/";

  if (!token_hash || !type) {
    redirect(`/auth/error?error=Invalid authentication request`);
  }

  const supabase = await createClient();

  // 1️⃣ Verify OTP
  const { error: otpError } = await supabase.auth.verifyOtp({
    type,
    token_hash,
  });

  if (otpError) {
    redirect(`/auth/error?error=${otpError.message}`);
  }

  // 4️⃣ All good → continue
  redirect(next);
}
