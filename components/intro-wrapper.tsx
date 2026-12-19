'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';

export default function IntroWrapper({
  intro,
  children,
}: {
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  const [isDone, setIsDone] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (isDone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsDone(true);
      return;
    }

    try {
      if (sessionStorage.getItem("dcg-intro-seen")) {
        setIsDone(true);
        return;
      }
    } catch {
      // Storage may be disabled in private browsing.
    }

    // A slow first hydration may arrive after the CSS animation has finished.
    if (overlay.current && getComputedStyle(overlay.current).visibility === "hidden") {
      finish();
      return;
    }
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [isDone]);

  const finish = () => {
    try {
      sessionStorage.setItem("dcg-intro-seen", "1");
    } catch {
      // Storage may be disabled in private browsing.
    }
    setIsDone(true);
  };

  return (
    <>
      {!isDone && (
        <div
          ref={overlay}
          aria-hidden="true"
          className="dcg-intro-overlay fixed inset-0 z-[100] bg-black"
          onAnimationEnd={(event) => {
            if (event.animationName === "dcgIntroExit") finish();
          }}
        >
          {intro}
        </div>
      )}
      {children}
    </>
  );
}
