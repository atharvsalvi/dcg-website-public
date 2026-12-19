"use client";
import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import Image from "next/image";
import {
    LayoutDashboard,
    CalendarDays,
    Users,
    LogOut,
    Home,
    BookOpen,
    Menu,
    X,
} from "lucide-react";

const sidebarLinks = [
    { name: "Dashboard", href: "/protected/dashboard", icon: LayoutDashboard },
    { name: "Events", href: "/pastevents", icon: CalendarDays },
    { name: "Resources", href: "/resources", icon: BookOpen },
    { name: "About Us", href: "/about", icon: Users },
    { name: "Home", href: "/", icon: Home },
];

export default function DashboardSidebar() {
    const router = useRouter();
    const pathname = usePathname();
    const supabase = createClient();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push("/");
        router.refresh();
    };

    const NavContent = () => (
        <>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 px-3 mb-10">
                <div className="h-10 w-10 rounded-full bg-[#EDCBA8] flex items-center justify-center overflow-hidden">
                    <Image
                        src="/images/icon.png"
                        alt="DCG Logo"
                        width={60}
                        height={60}
                        className="object-cover"
                    />
                </div>
                <span className="font-bold text-xl tracking-tight text-white">DCG</span>
            </Link>

            {/* Nav Links */}
            <nav className="flex-1 space-y-1">
                {sidebarLinks.map((link) => {
                    const isActive = pathname === link.href;
                    const Icon = link.icon;

                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`
                                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                                ${isActive
                                    ? "bg-[#EDCBA8]/10 text-[#EDCBA8] border border-[#EDCBA8]/20"
                                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04] border border-transparent"
                                }
                            `}
                        >
                            <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-[#EDCBA8]" : "text-zinc-500"}`} />
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Section */}
            <div className="space-y-1 pt-4 border-t border-white/[0.06]">
                <button
                    onClick={handleSignOut}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-zinc-400 hover:text-red-400 hover:bg-red-500/[0.06] transition-all duration-200"
                >
                    <LogOut className="w-5 h-5 flex-shrink-0" />
                    Sign Out
                </button>
            </div>
        </>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col w-[260px] fixed top-0 left-0 h-screen bg-[#0A0A0A] border-r border-white/[0.06] px-4 py-8 overflow-y-auto z-40">
                <NavContent />
            </aside>

            {/* Mobile Top Bar */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/[0.06] px-4 py-3 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-[#EDCBA8] flex items-center justify-center overflow-hidden">
                        <Image
                            src="/images/icon.png"
                            alt="DCG Logo"
                            width={40}
                            height={40}
                            className="object-cover"
                        />
                    </div>
                    <span className="font-bold text-lg tracking-tight text-white">DCG</span>
                </Link>
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors"
                >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Slide-out Menu */}
            {mobileMenuOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                    {/* Drawer */}
                    <aside className="lg:hidden fixed top-0 left-0 z-50 w-[280px] h-screen bg-[#0A0A0A] border-r border-white/[0.06] px-4 py-8 overflow-y-auto animate-in slide-in-from-left duration-300">
                        <NavContent />
                    </aside>
                </>
            )}
        </>
    );
}
