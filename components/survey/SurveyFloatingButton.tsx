"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

export default function SurveyFloatingButton() {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start pointer-events-none">
      {/* Floating Action Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto"
      >
        <Link
          href="/survey"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EDCBA8] text-black shadow-[0_4px_20px_rgba(237,203,168,0.5)] transition-all hover:shadow-[0_6px_25px_rgba(237,203,168,0.7)]"
          aria-label="Take AI Consulting Survey"
        >
          <Rocket className="h-6 w-6" />
        </Link>
      </motion.div>
    </div>
  );
}
