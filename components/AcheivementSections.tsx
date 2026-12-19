"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Achievement = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  details?: string;
  gallery?: string[];
};

const achievements: Achievement[] = [
  {
    id: 1,
    title: "CASE ZERO Winners - DECIPHER",
    subtitle: "ATLAS SkillTech University · Overall College Champions",
    description:
      "DCG secured 1st place in CASE ZERO at DECIPHER, helping DJ Sanghvi win the Overall College Winner title.",
    imageUrl: "/achievements/decipher1.webp",
    details:
      "At DECIPHER hosted by ATLAS SkillTech University, DCG (DJS Consulting Group) showcased strong consulting skills, strategic thinking, and teamwork across multiple events. Vishv Shah, Vedika Sawant, and Tanmayee Kasar secured 1st place in CASE ZERO, while DCG members also represented the team in URBAN EMPIRE and Economist Table. This collective performance highlighted DCG’s commitment to excellence, collaboration, and real-world problem solving, and contributed to DJ Sanghvi College of Engineering winning the Overall College Winner position.",
    gallery: [
      "/achievements/decipher1.webp",
      "/achievements/decipher2.webp",
      "/achievements/decipher3.webp",
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

type AchievementsSectionProps = {
  onModalChange?: (isOpen: boolean) => void;
};

const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  onModalChange,
}) => {
  const [activeAchievement, setActiveAchievement] =
    useState<Achievement | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const html = document.documentElement;

    if (activeAchievement) {
      html.classList.add("overflow-hidden");
    } else {
      html.classList.remove("overflow-hidden");
    }

    return () => {
      html.classList.remove("overflow-hidden");
    };
  }, [activeAchievement]);

  const openModal = (achievement: Achievement) => {
    setActiveAchievement(achievement);
    setActiveImageIndex(0);
    onModalChange?.(true);
  };

  const closeModal = () => {
    setActiveAchievement(null);
    setActiveImageIndex(0);
    onModalChange?.(false);
  };

  const getActiveImageUrl = () => {
    if (!activeAchievement) return "";

    const hasGallery =
      activeAchievement.gallery && activeAchievement.gallery.length > 0;

    if (hasGallery) {
      return (
        activeAchievement.gallery![activeImageIndex] ||
        activeAchievement.imageUrl
      );
    }

    return activeAchievement.imageUrl;
  };

  return (
    <>
      <section
        id="achievements"
        data-nav="Achievements"
        className="w-full scroll-mt-32 z-10 content-visibility-auto py-20 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-3">
              Achievements
            </h2>
            <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-300">
              A snapshot of how DCG members apply structured problem-solving in
              competitions, industry, research, and campus initiatives.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center items-stretch gap-6">
            {achievements.map((achievement, index) => (
              <motion.article
                key={achievement.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group relative w-full max-w-[380px] h-80 md:h-96 rounded-2xl overflow-hidden
                           bg-slate-900/40 border border-emerald-400/30
                           shadow-lg shadow-black/40 backdrop-blur-sm
                           transition-all duration-300 ease-out
                           hover:-translate-y-3 hover:scale-[1.02]
                           hover:border-emerald-400 hover:shadow-[0_0_40px_rgba(16,185,129,0.55)]"
              >
                {achievement.imageUrl && (
                  <Image
                    src={achievement.imageUrl}
                    alt={achievement.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/65 to-black/88 pointer-events-none" />
                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-transparent via-emerald-500/30 to-emerald-400/20 mix-blend-screen transition-opacity duration-300" />

                <div className="relative z-10 h-full flex flex-col justify-end p-5 md:p-6">
                  <div className="mb-3">
                    <h3 className="text-lg md:text-xl font-semibold text-white mb-1.5">
                      {achievement.title}
                    </h3>
                    <p className="text-[13px] md:text-sm text-[#EDCBA8] mb-2">
                      {achievement.subtitle}
                    </p>
                    <p className="text-[13px] md:text-sm text-slate-100 leading-relaxed line-clamp-4">
                      {achievement.description}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => openModal(achievement)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#EDCBA8]/40
                                 bg-black/30 px-3 py-1.5 text-[11px] md:text-xs font-medium
                                 text-slate-100 hover:bg-black/60 hover:border-[#EDCBA8]/70
                                 transition-colors duration-200"
                    >
                      Know more
                      <span className="text-[#EDCBA8] text-sm">↗</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeAchievement && (
              <motion.div
                className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeModal}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 30 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden rounded-2xl
                             bg-gradient-to-br from-[#051712] via-[#020908] to-black
                             border border-[#EDCBA8]/40 shadow-2xl shadow-black/70"
                >
                  <button
                    onClick={closeModal}
                    className="absolute right-4 top-4 rounded-full border border-emerald-400/40
                               bg-black/40 p-2 text-white hover:bg-black/80 z-20 backdrop-blur-md"
                  >
                    ✕
                  </button>

                  {getActiveImageUrl() && (
                    <div className="relative w-full aspect-[16/9] md:aspect-auto md:h-[380px] shrink-0 bg-[#020908] overflow-hidden">
                      {/* Ambient Blurred Background */}
                      <Image
                        src={getActiveImageUrl()}
                        alt="ambient background"
                        fill
                        className="object-cover blur-2xl opacity-40 scale-125 pointer-events-none"
                        priority
                      />
                      
                      {/* Main Foreground Image */}
                      <Image
                        src={getActiveImageUrl()}
                        alt={activeAchievement.title}
                        fill
                        className="object-contain drop-shadow-2xl z-10 md:p-2"
                        priority
                      />
                    </div>
                  )}

                  <div className="p-6 space-y-4 overflow-y-auto min-h-0">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {activeAchievement.title}
                      </h3>
                      <p className="text-sm text-emerald-300">
                        {activeAchievement.subtitle}
                      </p>
                    </div>

                    <p className="text-slate-100 leading-relaxed">
                      {activeAchievement.details ??
                        activeAchievement.description}
                    </p>

                    {activeAchievement.gallery && (
                      <div className="grid grid-cols-3 gap-3 pt-2">
                        {activeAchievement.gallery.map((src, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveImageIndex(idx)}
                            className={`relative h-20 md:h-24 rounded-lg overflow-hidden border transition-all ${
                              idx === activeImageIndex
                                ? "border-emerald-400 ring-2 ring-emerald-500/30"
                                : "border-slate-600/50 hover:border-slate-400/80 hover:brightness-110"
                            }`}
                          >
                            <Image
                              src={src}
                              alt={`gallery thumbnail ${idx + 1}`}
                              fill
                              className="object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};

export default AchievementsSection;