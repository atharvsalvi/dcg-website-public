"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

const panelClass = "[grid-area:1/1] motion-reduce:!transition-none aria-hidden:pointer-events-none aria-hidden:select-none";

export default function VisionMissionScroll({ children }: { children: [ReactNode, ReactNode] }) {
  const track = useRef<HTMLDivElement>(null);
  const [showMission, setShowMission] = useState(false);
  const [animate, setAnimate] = useState(false);

  useLayoutEffect(() => {
    const element = track.current!;
    let mission = false;
    let animating = false;

    function update(restore: boolean) {
      const { top, height } = element.getBoundingClientRect();
      if (!height || document.hidden) return;
      const progress = -top / Math.max(1, height - window.innerHeight);
      const next = progress >= (mission ? 0.44 : 0.56);
      const inside = progress > 0 && progress < 1;
      if (!restore && next === mission && (inside || !animating)) return;
      mission = next;
      animating = !restore && inside;
      setAnimate(animating);
      setShowMission(next);
    }

    const restore = () => update(true);
    const onScroll = () => update(false);
    // Cached routes can become visible before the router restores the scroll position.
    restore();
    const frame = requestAnimationFrame(restore);
    const observer = new ResizeObserver(restore);
    observer.observe(element);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pageshow", restore);
    document.addEventListener("visibilitychange", restore);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pageshow", restore);
      document.removeEventListener("visibilitychange", restore);
    };
  }, []);

  const fade = (visible: boolean) => ({
    opacity: visible ? 1 : 0,
    transition: animate ? `opacity 400ms ease ${visible ? 400 : 0}ms` : "none",
  });
  return (
    <div ref={track} className="relative w-full">
      <div className="sticky top-0 grid min-h-svh content-center gap-4 px-6 pb-10 pt-24 md:grid-cols-[2fr_3fr] md:items-center md:gap-10 md:px-[7vw]">
        <div className="grid overflow-hidden text-4xl font-black uppercase tracking-tighter text-[#EDCBA8] md:text-[clamp(3.5rem,6.5vw,7rem)] md:leading-none">
          <h2 id="vision-title" className={panelClass} aria-hidden={showMission} style={fade(!showMission)}>
            Vision
          </h2>
          <h2 id="mission-title" className={panelClass} aria-hidden={!showMission} style={{
            transform: showMission ? "translateY(0)" : "translateY(105%)",
            transition: animate ? "transform 550ms ease-in-out 200ms" : "none",
          }}>
            Mission
          </h2>
        </div>
        <div className="grid items-center text-left">
          <section aria-labelledby="vision-title" className={panelClass} aria-hidden={showMission} style={fade(!showMission)}>
            {children[0]}
          </section>
          <section aria-labelledby="mission-title" className={panelClass} aria-hidden={!showMission} style={fade(showMission)}>
            {children[1]}
          </section>
        </div>
      </div>
      <div aria-hidden="true" className="h-[170svh]" />
    </div>
  );
}
