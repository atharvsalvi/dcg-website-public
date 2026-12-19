"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";

export const loadAboutGlobe = () => import("./AboutGlobe");
const AboutGlobe = dynamic(loadAboutGlobe, { ssr: false });
const HomeBackground = dynamic(() => import("./HomeBackground"), { ssr: false });
type SceneSlot = React.RefCallback<HTMLDivElement>;
const GlobeContext = createContext<SceneSlot | null>(null);
const HeroContext = createContext<SceneSlot | null>(null);

function useSceneHost() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const attach = useCallback((slot: HTMLDivElement | null) => {
    if (!slot) return;
    // Keep the canvas outside the cached route's lifecycle. Detaching it
    // pauses rendering through the scene's IntersectionObserver.
    containerRef.current ??= document.createElement("div");
    const container = containerRef.current;
    container.className = "h-full w-full";
    slot.appendChild(container);
    setHost(container);
    return () => {
      if (container.parentNode === slot) container.remove();
    };
  }, []);
  return { host, attach };
}

export function SceneHost({ children }: { children: ReactNode }) {
  const globe = useSceneHost();
  const hero = useSceneHost();
  return (
    <GlobeContext.Provider value={globe.attach}>
      <HeroContext.Provider value={hero.attach}>{children}</HeroContext.Provider>
      {globe.host && createPortal(<AboutGlobe />, globe.host)}
      {hero.host && createPortal(<HomeBackground />, hero.host)}
    </GlobeContext.Provider>
  );
}

export function GlobeSlot() {
  const attach = useContext(GlobeContext);
  return (
    <div className="group/globe relative w-full h-[280px] sm:h-[360px] md:h-[500px] overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 grid place-items-center group-has-[canvas]/globe:hidden">
        <span role="status" aria-label="Loading globe" className="size-8 animate-spin rounded-full border-2 border-[#EDCBA8]/20 border-t-[#EDCBA8]" />
      </div>
      <div ref={attach} className="absolute inset-0" />
    </div>
  );
}

export function HeroSlot() {
  const attach = useContext(HeroContext);
  return <div ref={attach} className="h-full w-full" />;
}
