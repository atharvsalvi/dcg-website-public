import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import ProtectedShell from "./ProtectedShell";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-[#EDCBA8] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <AuthCheck>
        <ProtectedShell>{children}</ProtectedShell>
      </AuthCheck>
    </Suspense>
  );
}

async function AuthCheck({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/auth/login");
  }

  return <>{children}</>;
}