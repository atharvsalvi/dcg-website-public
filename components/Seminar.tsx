'use client'

import React from 'react';
import { motion, useScroll } from 'framer-motion';
import { Scale, Briefcase, FileSignature, ArrowRight, Fingerprint, Linkedin } from 'lucide-react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';

const palette = {
  bg: "#030303",
  firmNavy: "#0a1128",
  gold: "#c5a059",
  silver: "#e2e8f0",
  textMuted: "#64748b",
  bloodRed: "#7f1d1d"
};

export default function Seminar() {
  return (
    <main className="font-sans flex flex-col min-h-screen bg-black overflow-hidden selection:bg-[#c5a059] selection:text-black">
      {/* Hero Section */}
      <section className="relative w-full min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 z-10 pt-16 pb-12 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full max-w-5xl text-center flex flex-col items-center"
        >
          <div className="flex items-center gap-3 sm:gap-6 mb-6 sm:mb-8 opacity-80">
            <span className="w-8 sm:w-16 h-[1px] bg-[#c5a059]" />
            <span className="font-serif text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.4em] uppercase text-[#c5a059] whitespace-nowrap">
              Pearson Specter x ZS
            </span>
            <span className="w-8 sm:w-16 h-[1px] bg-[#c5a059]" />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif font-bold uppercase tracking-tight leading-none mb-6 text-white whitespace-nowrap">
            The <span className="italic font-light text-[#c5a059]">Leverage</span>
          </h1>

          <blockquote className="max-w-2xl text-lg sm:text-xl md:text-3xl font-serif italic leading-tight mb-8 sm:mb-10 text-zinc-300 border-l-4 border-[#c5a059] pl-4 sm:pl-6 py-2 text-left">
            "When you're backed against the wall, break the goddamn thing down."
            <footer className="text-[10px] sm:text-xs font-sans tracking-widest uppercase mt-4 text-zinc-500 not-italic">
              — Harvey Specter
            </footer>
          </blockquote>

          <div className="max-w-2xl text-xs sm:text-sm md:text-base font-light tracking-wide leading-relaxed mb-10 sm:mb-12 text-zinc-400 px-2">
            <p>
              AI isn't just another associate in the bullpen. It's the new leverage. You either know how to use it to close the deal, or you get left out of the room. This isn't a lecture; it's a strategy session for closers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16 w-full max-w-2xl">
            <div className="flex flex-col items-center sm:border-r border-zinc-800 pb-6 sm:pb-0 border-b sm:border-b-0">
              <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-2 whitespace-nowrap">Docket Date</span>
              <span className="font-serif text-lg sm:text-xl text-white whitespace-nowrap">April 17, 2026</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-2 whitespace-nowrap">The Chambers</span>
              <span className="font-serif text-lg sm:text-xl text-white text-center whitespace-nowrap">DJSCE Seminar Hall</span>
            </div>
          </div>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdvMhX4aOUB4-RXIPVeCySWtOJY9BrMjIkWjbOrG5-a9jE3GQ/viewform"
            target="_blank"
            rel="noreferrer"
            className="group relative px-8 sm:px-12 py-3 sm:py-4 bg-transparent border border-[#c5a059] overflow-hidden transition-all duration-500 w-full sm:w-auto"
          >
            <div className="absolute inset-0 bg-[#c5a059] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
            <span className="relative z-10 font-sans text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#c5a059] group-hover:text-black transition-colors duration-500 flex items-center justify-center gap-3 whitespace-nowrap">
              Sign The Retainer <ArrowRight size={14} />
            </span>
          </a>
        </motion.div>
      </section>

      {/* Speaker Dossier Section */}
      <SpeakerDossier />

      {/* 3D Suits Scene */}
      <LawFirmScene />
    </main>
  );
}

const SpeakerDossier = () => {
  return (
    <section className="relative w-full py-16 md:py-24 bg-[#020202] z-10 border-t border-white/5 flex flex-col items-center px-4 sm:px-6 overflow-hidden">
      
      {/* Massive Glorified Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03] select-none flex flex-col items-center justify-center z-0">
        <span className="font-serif text-[15vw] sm:text-[12vw] font-black uppercase whitespace-nowrap text-white leading-none">
          WHO'S THE MAN?
        </span>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="w-full max-w-6xl relative z-10 flex flex-col items-center"
      >
        {/* Centered Intro Tag & Catchphrase (Spans Full Width) */}
        <div className="w-full flex flex-col items-center text-center mb-16 sm:mb-20">
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-6 w-full max-w-3xl">
            <div className="h-px w-16 sm:w-32 bg-zinc-700" />
            <span className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.4em] text-[#c5a059] whitespace-nowrap">
              The Managing Partner
            </span>
            <div className="h-px w-16 sm:w-32 bg-zinc-700" />
          </div>
          
          <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl italic text-white mb-6 tracking-wide drop-shadow-lg">
            "Who's the man?"
          </h3>
          <div className="h-[2px] w-24 bg-[#c5a059]" />
        </div>

        {/* Profile Details Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 md:gap-16 items-center">
          
          {/* Headshot / Profile Picture */}
          <div className="relative aspect-[3/4] w-full max-w-[280px] sm:max-w-sm mx-auto border border-zinc-800 bg-[#050505] overflow-hidden flex flex-col items-center justify-center p-2 group shadow-[0_0_50px_rgba(197,160,89,0.05)]">
            <img 
              src="./harsh-profile.jpg" /* Replace with actual image path */
              alt="Harsh Shah" 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-in-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
            
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#c5a059] z-10" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#c5a059] z-10" />
            
            {/* Subtle fingerprint overlay */}
            <Fingerprint size={160} strokeWidth={0.2} className="absolute z-10 text-white opacity-5 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700" />
            
            <div className="absolute bottom-6 sm:bottom-8 text-center w-full px-2 z-10">
              <p className="font-sans text-[8px] uppercase tracking-[0.5em] text-[#7f1d1d] font-bold mb-1 shadow-black drop-shadow-md">Clearance: Name Partner</p>
              <p className="font-mono text-[10px] text-zinc-400 drop-shadow-md">ID: ZS-2026-HS</p>
            </div>
          </div>

          {/* The Profile Text */}
          <div className="flex flex-col justify-center text-center lg:text-left items-center lg:items-start w-full overflow-hidden">
            
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold uppercase tracking-tight text-white mb-4 leading-none w-full text-center lg:text-left whitespace-nowrap">
              Harsh <span className="text-[#c5a059]">Shah</span>
            </h2>
            
            <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-widest text-zinc-400 mb-8 border-b border-zinc-800 pb-4 inline-block mx-auto lg:mx-0 whitespace-nowrap">
              Consultant, ZS Associates
            </p>

            <div className="space-y-4 sm:space-y-6 font-serif text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              <p>
                When the data doesn't make sense and the client is threatening a hostile takeover, you don't need a summary. You need a closer.
              </p>
              <p>
                He bridges the gap between raw algorithmic power and boardroom strategy. Specializing in leveraging AI to dissect markets, predict outcomes, and draft the kind of insights that leave the opposition settling out of court.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-10 mb-8 w-full max-w-md mx-auto lg:mx-0">
              <div className="bg-zinc-900/30 p-4 border border-zinc-800/50">
                <p className="font-sans text-[8px] sm:text-[9px] uppercase tracking-widest text-zinc-500 mb-1 whitespace-nowrap">Billable Hours</p>
                <p className="font-serif text-base sm:text-lg text-[#c5a059] whitespace-nowrap">Uncapped</p>
              </div>
              <div className="bg-zinc-900/30 p-4 border border-zinc-800/50">
                <p className="font-sans text-[8px] sm:text-[9px] uppercase tracking-widest text-zinc-500 mb-1 whitespace-nowrap">Status</p>
                <p className="font-serif text-base sm:text-lg text-white whitespace-nowrap">Retained</p>
              </div>
            </div>

            <a 
              href="https://www.linkedin.com/in/harsh-shah-01945640/" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 w-full sm:w-max px-6 sm:px-8 py-3 sm:py-4 border border-zinc-700 hover:border-[#c5a059] bg-zinc-900/50 hover:bg-[#c5a059]/10 transition-all duration-300 group mx-auto lg:mx-0"
            >
              <Linkedin size={18} className="text-zinc-500 group-hover:text-[#c5a059] transition-colors" />
              <span className="font-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-white whitespace-nowrap">Review Discovery File</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const LawFirmScene = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });

  return (
    <section ref={containerRef} className="relative min-h-[100vh] lg:min-h-[120vh] bg-[#020202] z-0 hidden sm:block">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10 pointer-events-none" />
      <div className="w-full sticky top-0 h-screen">
        <Canvas gl={{ antialias: true }} dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={45} />
          <ambientLight intensity={0.2} />
          <spotLight position={[0, 15, 5]} angle={0.3} penumbra={1} intensity={2} color="#ffffff" />
          <pointLight position={[-10, 5, 0]} intensity={1.5} color="#c5a059" />
          <pointLight position={[10, 5, 0]} intensity={0.5} color="#0ea5e9" />

          <React.Suspense fallback={null}>
            <SceneContent scrollY={scrollYProgress} />
            <Environment preset="city" /> 
          </React.Suspense>
        </Canvas>
      </div>
    </section>
  );
};

const SceneContent = ({ scrollY }: { scrollY: any }) => {
  const harveyRef = React.useRef<THREE.Group>(null);
  const mikeRef = React.useRef<THREE.Group>(null);
  const { viewport } = useThree();
  
  const isTablet = viewport.width < 10;
  const spread = isTablet ? 3 : 5;

  useFrame((state) => {
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 9, 0.02);
    state.camera.lookAt(0, -1, 0);

    if (harveyRef.current) harveyRef.current.position.x = THREE.MathUtils.lerp(harveyRef.current.position.x, -spread, 0.03);
    if (mikeRef.current) mikeRef.current.position.x = THREE.MathUtils.lerp(mikeRef.current.position.x, spread, 0.03);
  });

  return (
    <group>
      {/* The Closer (Consultant) */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <group ref={harveyRef} position={[-8, 1, 0]}>
          <GlassPanel title="Name Partner" subtitle="The Consultant" icon={<Briefcase size={28} />} align="left" />
        </group>
      </Float>

      {/* The Prodigy (AI) */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <group ref={mikeRef} position={[8, -1, 0]}>
          <GlassPanel title="The Prodigy" subtitle="Artificial Intelligence" icon={<Scale size={28} />} align="right" />
        </group>
      </Float>

      {/* The Brief */}
      <LegalBrief />

      {/* Corporate Glass Background */}
      <mesh position={[0, 0, -8]}>
        <planeGeometry args={[40, 20]} />
        <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} envMapIntensity={0.5} />
      </mesh>
    </group>
  );
};

const GlassPanel = ({ title, subtitle, icon, align }: any) => {
  return (
    <group>
      <mesh>
        <planeGeometry args={[4, 6]} />
        <meshPhysicalMaterial 
          color="#000000" 
          transparent 
          opacity={0.4} 
          metalness={0.9} 
          roughness={0.1}
          clearcoat={1}
        />
      </mesh>
      <Html position={[0, 0, 0.1]} center transform>
        <div className="w-48 h-64 md:w-64 md:h-80 flex flex-col justify-between border border-white/10 bg-black/40 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
          <div className={`flex w-full ${align === 'left' ? 'justify-start' : 'justify-end'} text-[#c5a059]`}>
            {icon}
          </div>
          <div className={`text-${align}`}>
            <p className="font-sans text-[8px] md:text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-500 mb-2 whitespace-nowrap">{subtitle}</p>
            <h3 className="font-serif text-2xl md:text-3xl text-white leading-none">{title}</h3>
          </div>
        </div>
      </Html>
    </group>
  );
};

const LegalBrief = () => {
  const groupRef = React.useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -3.5, 0.02);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -0.2, 0.02);
    }
  });

  return (
    <group ref={groupRef} position={[0, -10, 2]} rotation={[-0.8, 0, 0]}>
      <Html center transform zIndexRange={[100, 0]}>
        <div className="w-[85vw] md:w-[70vw] lg:w-[80vw] max-w-3xl bg-[#efebd8] text-black p-8 md:p-12 shadow-2xl border-l-[8px] md:border-l-[12px] border-[#0a1128] relative overflow-hidden">
          {/* Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
            <Scale size={300} className="md:w-[400px] md:h-[400px]" />
          </div>

          <div className="flex justify-between items-end border-b-2 border-black/20 pb-4 md:pb-6 mb-6 md:mb-8">
            <div>
              <p className="font-sans text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-[#7f1d1d] whitespace-nowrap">Subpoena Duces Tecum // Eyes Only</p>
              <h5 className="font-serif text-2xl md:text-4xl font-bold uppercase mt-2 whitespace-nowrap">The Settlement</h5>
            </div>
            <FileSignature className="w-8 h-8 md:w-10 md:h-10 opacity-80 hidden sm:block" />
          </div>

          <div className="space-y-4 md:space-y-6 mb-8 md:mb-12 font-serif text-sm md:text-lg leading-relaxed">
            <p>
              <strong>WHEREAS</strong>, the landscape of global consulting is undergoing a hostile takeover by artificial intelligence;
            </p>
            <p>
              <strong>IT IS HEREBY AGREED</strong> that human instinct and data-driven AI are not mutually exclusive. The modern consultant acts as the Name Partner; the AI serves as 'The Donna' of data.
            </p>
            <p className="italic font-bold text-base md:text-xl border-l-2 border-black pl-3 md:pl-4">
              "You want to lose small, I want to win big."
            </p>
          </div>

          <div className="flex justify-between items-end mt-10 md:mt-16 pt-6 md:pt-8 border-t border-black/10">
            <div>
              <p className="font-sans text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] md:tracking-widest text-zinc-500 mb-1 whitespace-nowrap">Managing Partner</p>
              <p className="font-serif text-2xl md:text-3xl font-bold signature-font whitespace-nowrap">Harsh Shah</p>
            </div>
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-black/30 flex items-center justify-center">
              <span className="font-sans text-[6px] md:text-[8px] uppercase tracking-widest font-bold text-center leading-tight opacity-50 whitespace-nowrap">Firm<br/>Seal</span>
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
};