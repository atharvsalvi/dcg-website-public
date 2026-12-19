"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { loadAboutGlobe } from "./SceneHost";

import {
  Navbar as ResizableNavbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarButton,
} from "@/components/ui/resizable-navbar";

interface AuthItem {
  name: string;
  href: string;
  onClick?: (e: React.MouseEvent) => Promise<void> | void;
}

const AuthToggle = ({ user, isLoading }: { user: any; isLoading: boolean }) => {
  const router = useRouter();
  const supabase = createClient();
  const defaultTab = user ? "Dashboard" : "Sign Up";
  const [active, setActive] = useState(defaultTab);

  // Keep active highlight synced when user status resolves
  useEffect(() => {
    if (!isLoading) setActive(user ? "Dashboard" : "Sign Up");
  }, [user, isLoading]);

  const loggedOutItems: AuthItem[] = [
    { name: "Sign In", href: "/auth/login" },
    { name: "Sign Up", href: "/auth/sign-up" },
  ];

  const loggedInItems: AuthItem[] = [
    { name: "Dashboard", href: "/protected/dashboard" },
    {
      name: "Sign Out",
      href: "#",
      onClick: async (e: React.MouseEvent) => {
        e.preventDefault();
        await supabase.auth.signOut();
        router.push("/");
        router.refresh();
      },
    },
  ];

  const items = user ? loggedInItems : loggedOutItems;

  // Prevent rendering wrong buttons during hydration
  if (isLoading) {
    return (
      <div className="relative flex items-center rounded-full border border-[#EDCBA8]/20 bg-black/40 backdrop-blur-md p-1 overflow-hidden h-[36px] w-[160px] animate-pulse"></div>
    );
  }

  return (
    <div
      className="
        relative flex items-center
        rounded-full border border-[#EDCBA8]
        bg-black/40 backdrop-blur-md
        p-1 overflow-hidden
      "
      onMouseLeave={() => setActive(defaultTab)}
    >
      {items.map((item) => {
        const isActive = active === item.name;

        return (
          <Link
            key={item.name}
            href={item.href}
            onClick={item.onClick}
            onMouseEnter={() => setActive(item.name)}
            className="relative px-5 py-1.5 text-sm font-semibold z-10"
          >
            {isActive && (
              <motion.div
                layoutId="authHighlight"
                className="absolute inset-0 rounded-full bg-[#EDCBA8]"
                transition={{
                  type: "spring",
                  stiffness: 450,
                  damping: 32,
                }}
              />
            )}

            <span
              className={`
                relative z-20 transition-colors duration-200
                ${isActive ? "text-black" : "text-white"}
              `}
            >
              {item.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
};

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("");
  const supabase = createClient();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase.auth]);

  useEffect(() => {
    // Set active section strictly based on URL path instead of just intersection observer
    if (pathname === "/") {
      setActiveSection(
        window.location.hash ? `/${window.location.hash}` : "/#hero",
      );
    } else {
      setActiveSection(pathname);
    }

    const handleHashChange = () => {
      if (window.location.hash) {
        setActiveSection(`/${window.location.hash}`);
      }
    };
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [pathname]);

  // Ensure hooks are not called conditionally by placing the return null after all hooks
  if (
    pathname?.startsWith("/protected") || 
    pathname?.startsWith("/auth") ||
    pathname?.startsWith("/events/")
  ) {
    return null;
  }

  const navItems = [
    { name: "Home", link: "/#hero" },
    { name: "Events", link: "/pastevents" },
    { name: "About Us", link: "/about", preload: loadAboutGlobe },
    { name: "Resources", link: "/resources" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <ResizableNavbar>
      <NavBody className="bg-transparent shadow-none justify-center">
        <div className="flex items-center gap-20 rounded-full border border-[#4f4f4f]/90 bg-black/60 px-4 py-2 backdrop-blur">
          <div className="flex items-center gap-4">
            <Logo />
          </div>
          <NavItems
            items={navItems}
            className="static inset-auto w-auto flex-none"
            activeItem={activeSection}
          />
          <div className="hidden lg:flex items-center">
            <AuthToggle user={user} isLoading={isLoading} />
          </div>
        </div>
      </NavBody>

      <MobileNav className="lg:hidden">
        <MobileNavHeader>
          <Logo />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>
        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {navItems.map((item, idx) => {
            const isActive =
              activeSection === item.link ||
              (activeSection === "" && item.link === "/#hero");

            return (
              <Link
                key={idx}
                href={item.link}
                prefetch={item.link === "/about" || item.link === "/#hero" ? true : null}
                onPointerEnter={item.preload}
                onFocus={item.preload}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-lg font-medium transition-colors duration-200 flex items-center gap-2",
                  isActive
                    ? "text-white"
                    : "text-[#EDCBA8]/60 hover:text-[#EDCBA8]",
                )}
              >
                {isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-[#EDCBA8]" />
                )}
                {item.name}
              </Link>
            );
          })}
          <div className="flex w-full flex-col gap-3 pt-2">
            {isLoading ? (
              <div className="h-24 w-full animate-pulse bg-white/5 rounded-md" />
            ) : user ? (
              <>
                <NavbarButton
                  href="/protected/dashboard"
                  className="w-full border border-[#3f3f3f] text-[#EDCBA8] bg-transparent hover:bg-[#EDCBA8]/10 font-bold text-center flex justify-center items-center"
                  variant="secondary"
                >
                  Dashboard
                </NavbarButton>
                <button
                  onClick={async () => {
                    await supabase.auth.signOut();
                    setIsMobileMenuOpen(false);
                    router.push("/");
                    router.refresh();
                  }}
                  className="w-full bg-[#3A4237] text-white hover:bg-[#EDCBA8]/90 font-bold border-none py-2 px-4 rounded-md transition-colors"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <NavbarButton
                  href="/auth/login"
                  className="w-full border border-[#3f3f3f] text-[#EDCBA8] bg-transparent hover:bg-[#EDCBA8]/10 font-bold text-center flex justify-center items-center"
                  variant="secondary"
                >
                  Sign In
                </NavbarButton>
                <NavbarButton
                  href="/auth/sign-up"
                  className="w-full bg-[#3A4237] text-white hover:bg-[#EDCBA8]/90 font-bold border-none text-center flex justify-center items-center"
                >
                  Sign Up
                </NavbarButton>
              </>
            )}
          </div>
        </MobileNavMenu>
      </MobileNav>
    </ResizableNavbar>
  );
}

import Link from "next/link";
import Image from "next/image";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["700"], // 700 corresponds to font-bold
});

export const Logo = () => {
  return (
    <Link
      href="/"
      className="relative z-20 mr-4 flex items-center space-x-3 px-2 py-1 text-sm font-normal text-white"
    >
      <div className="h-10 w-10 rounded-full bg-[#EDCBA8] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/icon.png"
          alt="DCG Logo"
          width={60}
          height={60}
          className="object-cover"
        />
      </div>
      <span
        className={`${merriweather.className} font-bold text-xl tracking-tighter text-white`}
      >
        D C G
      </span>
    </Link>
  );
};
