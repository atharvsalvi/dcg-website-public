"use client";

import React, { useEffect, useState } from "react";
import { DottedMap } from "./ui/DottedMap";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const pathname = usePathname();
  if (
    pathname.startsWith("/auth") ||
    pathname.startsWith("/login") ||
    pathname === "/onboarding" ||
    pathname === "/post-auth"  ||
    pathname.startsWith("/protected/dashboard")
  ) {
    return null;
  }

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/pastevents" },
    { name: "Resources", path: "/resources" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="relative bg-black text-gray-300 py-6 md:py-16 overflow-hidden">
      <DottedMap />

      {/* Main Content */}
      <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-y-6 md:gap-10">

        {/* Brand */}
        <div className="md:col-span-2">
          <h3 className="text-xl font-bold text-white mb-2">DCG</h3>
          <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
            DJS Consulting Group — student-led strategy & consulting initiative.
          </p>
        </div>

        {/* Right Side Stack */}
        <div className="md:col-span-2 grid grid-cols-3 gap-2 sm:gap-8">

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide text-sm md:text-base">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs md:text-sm">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="hover:text-[#EDCBA8] transition-colors duration-200 block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide text-sm md:text-base">
              Socials
            </h4>
            <ul className="space-y-2 text-xs md:text-sm">
              <li>
                <Link
                  href="https://www.instagram.com/dcg.djsce?igsh=MWNudDRnNm1oZXh2ZA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EDCBA8] transition-colors duration-200"
                >
                  Instagram
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.linkedin.com/company/djs-dcg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EDCBA8] transition-colors duration-200"
                >
                  LinkedIn
                </Link>
              </li>
              <li>
                <Link
                  href="https://x.com/DjsGroup53299"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EDCBA8] transition-colors duration-200"
                >
                  Twitter
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide text-sm md:text-base">
              Legal
            </h4>
            <ul className="space-y-2 text-xs md:text-sm">
              <li>
                <Link
                  href="/privacypolicy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EDCBA8] transition-colors duration-200"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EDCBA8] transition-colors duration-200"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative max-w-6xl mx-auto px-6 mt-8 md:mt-12 pt-6 md:pt-8 border-t border-[#EDCBA8]/40 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
        <p className="text-xs text-gray-500 text-center md:text-left">
          © {year ?? "2026"} DJS Consulting Group. Architected for Professional Excellence.
        </p>
      </div>
    </footer>
  );
}