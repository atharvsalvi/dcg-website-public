'use client';

import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useRouter, usePathname } from 'next/navigation';
import { Calendar, MapPin, ArrowRight, Clock } from 'lucide-react';

// ─── Particle System ───────────────────────────────────────────────────────────

const PARTICLE_COUNT = 5000;
const CHAOS_COLOR = '#0F2E25';  // Dark teal green from hyperspeed
const ORDER_COLOR = '#0F2E25';  // Matches chaos color

interface ParticleSystemProps {
    chaosColor: string;
    orderColor: string;
}

const ParticleSystem: React.FC<ParticleSystemProps> = ({ chaosColor, orderColor }) => {
    const pointsRef = useRef<THREE.Points>(null);
    const [hovered, setHovered] = useState(false);

    const { chaosPositions, orderPositions } = useMemo(() => {
        const chaos = new Float32Array(PARTICLE_COUNT * 3);
        const order = new Float32Array(PARTICLE_COUNT * 3);

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            // Chaos State: Random distribution inside a sphere
            const radius = 10 * Math.cbrt(Math.random());
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);

            chaos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
            chaos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            chaos[i * 3 + 2] = radius * Math.cos(phi);

            // Order State: Fibonacci sphere distribution
            const phiGolden = Math.PI * (3 - Math.sqrt(5));
            const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
            const radiusAtY = Math.sqrt(1 - y * y);
            const thetaGolden = phiGolden * i;
            const orderRadius = 3.5;

            order[i * 3] = orderRadius * Math.cos(thetaGolden) * radiusAtY;
            order[i * 3 + 1] = orderRadius * y;
            order[i * 3 + 2] = orderRadius * Math.sin(thetaGolden) * radiusAtY;
        }
        return { chaosPositions: chaos, orderPositions: order };
    }, []);

    const positions = useMemo(() => new Float32Array(chaosPositions), [chaosPositions]);

    useFrame((state, delta) => {
        if (!pointsRef.current) return;
        const attr = pointsRef.current.geometry.attributes.position;
        const cur = attr.array as Float32Array;
        const lerpSpeed = 3.5 * delta;

        for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
            const target = hovered ? orderPositions[i] : chaosPositions[i];
            const drift = hovered ? 0 : Math.sin(state.clock.elapsedTime + i * 0.1) * 0.01;
            cur[i] += (target - cur[i]) * lerpSpeed + drift;
        }
        attr.needsUpdate = true;

        const rotationSpeed = hovered ? 0.2 : 0.05;
        pointsRef.current.rotation.y += delta * rotationSpeed;
        pointsRef.current.rotation.x += delta * (rotationSpeed / 2);
    });

    return (
        <group>
            <mesh
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
                onClick={() => setHovered(!hovered)}
                visible={false}
            >
                <sphereGeometry args={[6, 32, 32]} />
                <meshBasicMaterial />
            </mesh>
            <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color={hovered ? orderColor : chaosColor}
                    size={0.06}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.NormalBlending}
                />
            </Points>
        </group>
    );
};

// ─── UpcomingEventsShowcase ────────────────────────────────────────────────────

type Event = {
    id: string;
    name: string;
    college_name: string;
    round0_end_datetime: string;
    round3_end_datetime: string;
};

type UpcomingEventsShowcaseProps = {
    events: Event[];
};

export default function UpcomingEventsShowcase({ events }: UpcomingEventsShowcaseProps) {
    const router = useRouter();
    const pathname = usePathname();
    
    // Capture the path where this component was first mounted
    const [mountedPath] = useState(pathname);
    
    // If the path changes (e.g. user goes to login), this becomes false.
    // This forces the Canvas to cleanly unmount BEFORE navigation finishes.
    // When the user clicks back, it becomes true again, rendering a fresh Canvas.
    const showCanvas = pathname === mountedPath;

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const hasEvent = events && events.length > 0;
    const event = events?.[0];

    return (
        <section className="relative w-full min-h-[55vh] flex flex-col items-center bg-[#000000] border-y border-white/5 overflow-hidden">

            {/* Background Grid */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#EDCBA803_1px,transparent_1px),linear-gradient(to_bottom,#EDCBA803_1px,transparent_1px)] bg-[size:3rem_3rem]" />
            </div>

            <div className="relative z-10 w-full flex flex-col lg:flex-row min-h-[85vh]">

                {/* LEFT COLUMN: Particle Art */}
                <div className="relative w-full lg:w-[60%] min-h-[320px] lg:min-h-full flex flex-col justify-center">

                    {/* "EVENTS" text overlay on the canvas */}
                    <div className="absolute z-20 inset-0 flex items-center justify-center pointer-events-none">
                        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#EDCBA8] tracking-tighter uppercase select-none drop-shadow-2xl">
                            Events
                        </h2>
                    </div>

                    {/* The Interactive Canvas */}
                    <div className="absolute inset-0 cursor-crosshair z-30">
                        {showCanvas && (
                            <Canvas camera={{ position: [0, 0, 10], fov: 60 }} dpr={[1, 2]} style={{ width: '100%', height: '100%' }}>
                                <ParticleSystem chaosColor={CHAOS_COLOR} orderColor={ORDER_COLOR} />
                            </Canvas>
                        )}
                    </div>

                    {/* Gradient fade into the right side (desktop only) */}
                    <div className="hidden lg:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#000000] to-transparent z-10 pointer-events-none" />
                </div>

                {/* RIGHT COLUMN: Event Details */}
                <div className="relative w-full lg:w-[40%] flex items-center justify-center p-4 sm:p-6 lg:p-12 xl:p-16 bg-[#000000]/95 backdrop-blur-sm z-20">

                    {!hasEvent ? (
                        <div className="w-full max-w-lg p-6 sm:p-8 rounded-2xl border border-white/5 bg-zinc-900/40">
                            <p className="text-[#EDCBA8] font-mono tracking-[0.2em] text-[10px] sm:text-xs uppercase mb-3">System Status</p>
                            <h3 className="text-lg sm:text-xl font-light text-white mb-3">Synthesizing next masterclass...</h3>
                            <p className="text-zinc-500 text-xs sm:text-sm">Stay tuned for updates from DCG.</p>
                        </div>
                    ) : (
                        <div className="w-full max-w-lg group">
                            <div
                                onClick={() => router.push(`/events/${event.id}`)}
                                className="relative w-full flex flex-col rounded-2xl border border-white/10 bg-zinc-950 cursor-pointer transition-all duration-500 hover:border-[#EDCBA8]/40 hover:shadow-[0_0_60px_-15px_rgba(237,203,168,0.2)] group-hover:-translate-y-1 overflow-hidden"
                            >
                                {/* Gold accent bar top */}
                                <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#EDCBA8] to-transparent opacity-60" />

                                {/* Glowing orb behind card */}
                                <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#EDCBA8]/8 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none" />

                                <div className="relative z-10 p-5 sm:p-6 lg:p-8 space-y-4 sm:space-y-5">

                                    {/* Badge + Name row */}
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                                        <div className="flex-1 min-w-0">
                                            <span className="inline-flex items-center gap-2 text-[#EDCBA8] font-mono text-[9px] sm:text-[10px] tracking-[0.3em] uppercase mb-1 sm:mb-2">
                                                <span className="w-1.5 h-1.5 bg-[#EDCBA8] rounded-full animate-pulse" />
                                                Upcoming
                                            </span>
                                            <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-white leading-tight uppercase tracking-tight group-hover:text-[#EDCBA8] transition-colors duration-300 line-clamp-2 sm:truncate">
                                                {event.name}
                                            </h3>
                                        </div>
                                        <div className="hidden sm:block flex-shrink-0 mt-1">
                                            <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-[#EDCBA8] group-hover:translate-x-1 transition-all duration-300" />
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="flex items-center gap-2 text-zinc-500">
                                        <MapPin className="w-3.5 h-3.5 text-[#EDCBA8]/60 flex-shrink-0" />
                                        <p className="text-[10px] sm:text-xs font-medium tracking-widest uppercase truncate">
                                            {event.college_name}
                                        </p>
                                    </div>

                                    {/* Divider */}
                                    <div className="h-px w-full bg-white/5" />

                                    {/* Stat Row */}
                                    <div className="flex flex-col sm:grid sm:grid-cols-1 gap-3 sm:gap-4">
                                        <div className="space-y-1 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-emerald-500/20 transition-colors">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                                                <span className="text-emerald-400 font-mono text-[9px] tracking-[0.15em] uppercase">Event Date</span>
                                            </div>
                                            <p className="text-white text-xs sm:text-sm font-semibold">{formatDate(event.round0_end_datetime)}</p>
                                        </div>
                                    </div>

                                    {/* CTA */}
                                    <button className="w-full py-2.5 sm:py-3 px-4 sm:px-5 rounded-xl border border-[#EDCBA8]/20 bg-[#EDCBA8]/5 hover:bg-[#EDCBA8] text-[#EDCBA8] hover:text-black font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                                        View Details
                                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                                    </button>

                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>

        </section>
    );
}