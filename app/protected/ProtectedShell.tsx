"use client";

import { usePathname } from "next/navigation";


export default function ProtectedShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isDashboard = pathname.startsWith("/protected/dashboard");

    // Dashboard has its own sidebar layout — skip Navbar + wrapper
    if (isDashboard) {
        return <main className="min-h-screen bg-[#000000] text-foreground">{children}</main>;
    }

    // All other protected pages get the normal Navbar layout
    return (
        <main className="min-h-screen bg-[#000000] text-foreground">
            <div className="flex flex-col items-center">
                <div className="w-full max-w-6xl p-6 pt-24 pb-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    {children}
                </div>

                <footer className="w-full max-w-6xl mx-auto px-6 py-12 mt-auto border-t border-[#1E293B]/50 flex items-center justify-between text-xs text-[#94A3B8]/60 uppercase tracking-widest font-medium">
                    <p>Optimized for Growth.</p>
                </footer>
            </div>
        </main>
    );
}
