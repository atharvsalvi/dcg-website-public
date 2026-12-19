"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { UserRound } from "lucide-react";
import type { MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";

// --- TYPES ---
type TeamMember = {
  id: string;
  name?: string;
  position: string;
  src?: string;
  instagram?: string;
  linkedin?: string;
};

type TeamSection = {
  sectionTitle: string;
  members: TeamMember[];
};

// --- DATA ---
const teamData: TeamSection[] = [
  {
    sectionTitle: "Faculty & Administrative Core",
    members: [
      {
        id: "fac1-25",
        name: "Nilesh Patil",
        position: "Faculty Coordinator",
        src: "/CORE/Nilesh Patil.webp",
        instagram: "https://instagram.com/",
        linkedin: "https://linkedin.com/",
      },
      {
        id: "chair-25",
        name: "Vishv Shah",
        position: "Chairperson",
        src: "/CORE/Vishv Shah.webp",
        instagram: "https://www.instagram.com/vishv__shah/",
        linkedin: "https://www.linkedin.com/in/vishv-shah-098913216/",
      },
      {
        id: "vchair-25",
        name: "Shrutik Acharya",
        position: "Vice Chairperson",
        src: "/CORE/Shrutik Acharya.webp",
        instagram: "https://www.instagram.com/shroooteek/",
        linkedin: "https://linkedin.com/in/shrutik-acharya/",
      },
    ],
  },
  {
    sectionTitle: "Technical & Executive Core",
    members: [
      {
        id: "sec1-25",
        name: "Jui Jagtap",
        position: "Secretary",
        src: "/CORE/Jui Jagtap.webp",
        instagram: "https://instagram.com/",
        linkedin: "https://linkedin.com/",
      },
      {
        id: "sec2-25",
        name: "Stuti Agnihotri",
        position: "Secretary",
        src: "/CORE/Stuti Agnihotri.webp",
        instagram: "https://instagram.com/",
        linkedin: "https://linkedin.com/",
      },
      {
        id: "treas-25",
        name: "Neel Mehta",
        position: "Treasurer",
        src: "/CORE/Neel Mehta.webp",
        instagram: "https://www.instagram.com/neel_mehtaa/",
        linkedin: "https://www.linkedin.com/in/neel-ajay-mehta/",
      },
      {
        id: "th-25",
        name: "Taufiq Hashmi",
        position: "Tech Head",
        src: "/CORE/Taufiq Hashmi.webp",
        instagram: "https://www.instagram.com/taufiqhashmi1/",
        linkedin: "https://linkedin.com/in/taufiq-hashmi",
      },
    ],
  },
  {
    sectionTitle: "Department Heads",
    members: [
      {
        id: "mh-25",
        name: "Pranjal Chaudhari",
        position: "Corporate Relations Lead",
        src: "/CORE/Pranjal Chaudhari.webp",
        instagram: "https://www.instagram.com/",
        linkedin: "https://linkedin.com/in/pranjalchaudhari/",
      },
      {
        id: "dh-25",
        name: "Vrushti Kulkarni",
        position: "Strategy and Case Lead",
        src: "/CORE/Vrushti Kulkarni.webp",
        instagram: "https://www.instagram.com/kulkarni.vrushti/",
        linkedin: "https://linkedin.com/in/vrushti-kulkarni/",
      },
      {
        id: "crl1-25",
        name: "Vedika Sawant",
        position: "Content and Research Lead",
        src: "/CORE/Vedika Sawant.webp",
        instagram: "https://www.instagram.com/vedikaasawant?igsh=Nzdua2htYm0wNXRp",
        linkedin: "https://www.linkedin.com/in/vedikasawant?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      },
      {
        id: "ml1-25",
        name: "Tanmayee Kasar",
        position: "Marketing Lead",
        src: "/CORE/Tanmayee Kasar.webp",
        instagram: "https://www.instagram.com/tan_mayeee._",
        linkedin: "https://linkedin.com/",
      },
      {
        id: "prl1-25",
        name: "Brahmi Matey",
        position: "Public Relations Lead",
        src: "/CORE/Brahmi Matey.webp",
        instagram: "https://www.instagram.com/brahmimatey_/",
        linkedin: "https://linkedin.com/in/brahmi-matey/",
      },
      {
        id: "prl2-25",
        name: "Niranjan Raina",
        position: "Public Relations Lead",
        src: "/CORE/Niranjan Raina.webp",
        instagram: "https://www.instagram.com/niranjan.raina/",
        linkedin: "https://linkedin.com/in/niranjan-raina",
      },
      {
        id: "opl1-25",
        name: "Aakash Tambwekar",
        position: "Operations Lead",
        src: "/CORE/Aakash Tambwekar.webp",
        instagram: "https://www.instagram.com/aa._.kash___/",
        linkedin: "https://www.linkedin.com/in/aakash-tambwekar-4250531ab/",
      },
      {
        id: "opl2-25",
        name: "Vansh Shah",
        position: "Operations Lead",
        src: "/CORE/Vansh Shah.webp",
        instagram: "https://www.instagram.com/vansh__shah16/",
        linkedin: "https://www.linkedin.com/in/vansh-shah-6912b9271/",
      },
    ],
  },
];

// --- MEMBER CARD ---
const team2026: TeamSection[] = [
  {
    sectionTitle: "Administrative Core",
    members: [
      { id: "admin-1", name: "Nilesh Patil", position: "Faculty Coordinator" },
      { id: "admin-2", name: "Arpita Rathi", position: "Chairperson" },
    ],
  },
  {
    sectionTitle: "Executive Core",
    members: [
      { id: "executive-1", name: "Prithviraj Chauhan", position: "Executive Core" },
      { id: "executive-2", name: "Preet Pancholi", position: "Executive Core" },
    ],
  },
  {
    sectionTitle: "Department Heads",
    members: [
      { id: "corporate", name: "Vaishnavi Gupta", position: "Corporate Relations" },
      { id: "strategy-1", name: "Nihar Desai", position: "Strategy and Case" },
      { id: "strategy-2", name: "Vishwam Thakkar", position: "Strategy and Case" },
      { id: "content", name: "Labdhi Shah", position: "Content and Research" },
      { id: "pr", name: "Manthan Bhadreshwara", position: "Public Relations" },
      { id: "tech-1", name: "Maitri Shah", position: "Tech" },
      { id: "tech-2", name: "Atharv Salvi", position: "Tech" },
      { id: "marketing", name: "Sahil Sawlani", position: "Marketing" },
      { id: "logistics", name: "Rudra", position: "Logistics" },
    ],
  },
];

function MemberCard({ member }: { member: TeamMember }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;
    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -10;
    const rotateY = ((x - cx) / cx) * 10;
    // Apply 3D tilt to OUTER wrapper (no overflow/border-radius here)
    wrapper.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    // Spotlight CSS vars on the inner card
    inner.style.setProperty("--spotlight-x", `${x}px`);
    inner.style.setProperty("--spotlight-y", `${y}px`);
    inner.style.setProperty("--spotlight-opacity", "1");
  };

  const handleMouseLeave = () => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;
    wrapper.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    inner.style.setProperty("--spotlight-opacity", "0");
  };

  return (
    <div
      ref={wrapperRef}
      className="team-card-wrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={innerRef} className="team-card">
        {/* Spotlight overlay */}
        <div className="team-card-spotlight" aria-hidden />

        {/* Full-bleed image */}
        {member.src ? (
          <Image
            src={member.src}
            alt={member.name ?? member.position}
            width={300}
            height={380}
            className="team-card-image"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-b from-[#EDCBA8]/10 to-transparent pb-16">
            <UserRound aria-hidden="true" size={88} strokeWidth={1} className="text-[#EDCBA8]/40" />
          </div>
        )}

        {/* Glass info panel — floats at the bottom over the image */}
        <div className="team-card-info">
          {/* Gradient scrim above the pane l */}
          <div className="team-card-scrim" aria-hidden />

          <div className="team-card-text">
            <p className="team-card-name">{member.name ?? member.position}</p>
            {member.name && <p className="team-card-position">{member.position}</p>}
          </div>

          <div className="team-card-socials">
            {member.instagram ? (
              <Link href={member.instagram} target="_blank" rel="noopener noreferrer" className="team-social-btn" aria-label="Instagram">
                <InstagramIcon />
              </Link>
            ) : (
              <span className="team-social-btn" role="img" aria-label="Instagram"><InstagramIcon /></span>
            )}
            {member.linkedin ? (
              <Link href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-social-btn" aria-label="LinkedIn">
                <LinkedInIcon />
              </Link>
            ) : (
              <span className="team-social-btn" role="img" aria-label="LinkedIn"><LinkedInIcon /></span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- MAIN COMPONENT ---
export default function TeamCards() {
  const [session, setSession] = useState("2026-2027");
  // Next.js can restore the About page with its previous selection still mounted.
  useLayoutEffect(() => {
    setSession("2026-2027");
  }, []);
  const currentSections = session === "2025-2026" ? teamData : team2026;

  return (
    <>
      <style>{`
        /* ── Outer tilt wrapper (no overflow or border-radius — avoids glitch) ── */

        /* ── Inner Glass Card ── */
        .team-card {
          --spotlight-x: 50%;
          --spotlight-y: 50%;
          --spotlight-opacity: 0;
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 4;
          border-radius: 20px;
          background: rgba(84, 84, 84, 0.26);
          // border: 1px solid rgba(57, 56, 56, 0.27);
          overflow: hidden;
          cursor: default;
        }
        .team-card-wrapper:hover .team-card {
          border-color: rgba(0, 67, 7, 0.77);
        }
        /* Top-right corner glow — gold fading to green */
        .team-card::before {
          content: "";
          position: absolute;
          top: -100px;
          right: -100px;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(9, 174, 31, 0.17) 0%,
            rgba(9, 174, 31, 0.06) 50%,
            transparent 70%
          );
          pointer-events: none;
          z-index: 2;
          transition: opacity 0.4s ease;
        }
        .team-card-wrapper:hover .team-card::before {
          opacity: 1.4;
        }
        /* Spotlight glow layer */
        .team-card-spotlight {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          z-index: 3;
          opacity: var(--spotlight-opacity);
          transition: opacity 0.25s ease;
          background: radial-gradient(
            180px circle at var(--spotlight-x) var(--spotlight-y),
            rgba(255, 255, 255, 0.1) 0%,
            transparent 80%
          );
        }

        /* ── Full-bleed image ── */
        .team-card-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          z-index: 0;
        }

        /* ── Info panel floating at the bottom ── */
        .team-card-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 2;
          padding: 14px 14px 14px;
          background: rgba(5, 37, 8, 0.54);
          backdrop-filter: blur(16px) saturate(180%);
          -webkit-backdrop-filter: blur(16px) saturate(180%);
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        /* Gradient scrim above the info panel — blends image into glass */
        .team-card-scrim {
          position: absolute;
          bottom: 100%;
          left: 0;
          right: 0;
          height: 130px;
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(255, 255, 255, 0) 100%
          );
          pointer-events: none;
        }
        .team-card-text {
          flex: 1;
          min-width: 0;
        }

        /* ── Name ── */
        .team-card-name {
          font-size: 1rem;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 0.01em;
          margin-bottom: 3px;
        }

        /* ── Position ── */
        .team-card-position {
          font-size: 0.7rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.55);
          letter-spacing: 0.05em;
        }
        .team-card-socials {
          display: flex;
          gap: 8px;
          flex-shrink: 0;
        }
        .team-social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background:transparent;
          // border: 1px solid rgba(255, 255, 255, 0.2);
          transition: transform 0.2s ease, background 0.2s ease;
          flex-shrink: 0;
        }
        a.team-social-btn:hover {
          transform: scale(1.15);
          background: rgba(255, 255, 255, 0.22);
        }
        .team-social-btn--insta {}
        .team-social-btn--linkedin {}

        /* ── Section Title ── */
        .team-section-title {
          font-size: 1.6rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 36px;
          letter-spacing: -0.02em;
          position: relative;
          display: block;
          text-align: center;
        }
        .team-section-title::after {
          content: "";
          display: block;
          margin: 8px auto 0;
          height: 3px;
          width: 60px;
          background: linear-gradient(90deg, transparent, #ffffff55, transparent);
          border-radius: 2px;
        }


        /* ── Cards Grid ── */
        .team-cards-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 24px;
        }
        .team-card-wrapper {
          width: 260px;
          will-change: transform;
          transition: transform 0.15s ease, box-shadow 0.3s ease;
          border-radius: 20px;
        }
      `}</style>

      <section className="w-full max-w-6xl mx-auto py-16 px-4">
        {/* Header & Year Selector */}
        <div className="flex flex-col items-center mb-16 gap-2">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white text-center">
            MEET THE TEAM
          </h2>
          <div className="relative flex items-center gap-2 text-lg md:text-xl font-bold text-white/50 tracking-widest uppercase has-[:focus-visible]:outline has-[:focus-visible]:outline-offset-4">
            Session {session}
            <span aria-hidden="true" className="border-x-[5px] border-t-[6px] border-x-transparent border-t-current" />
            <select
              aria-label="Team session"
              value={session}
              onChange={(event) => setSession(event.target.value)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            >
              <option value="2026-2027">2026–2027</option>
              <option value="2025-2026">2025–2026</option>
            </select>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-20">
          {currentSections.map((section) => (
            <div key={section.sectionTitle}>
              <h3 className="team-section-title">{section.sectionTitle}</h3>
              <div className="team-cards-grid">
                {section.members.map((member) => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

// --- ICONS ---

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="white"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="white"
    >
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}
