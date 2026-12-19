"use client";

import { useEffect, useMemo, useRef } from "react";
import { Color } from "three";
import ThreeGlobe from "three-globe";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import countries from "@/data/globe.json";

/* -------------------- CONSTANTS -------------------- */
const RING_PROPAGATION_SPEED = 3;
const ASPECT = 1.2;
const CAMERA_Z = 300;

/* -------------------- TYPES -------------------- */
type Position = {
  order: number;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  arcAlt: number;
  color: string;
};

export type GlobeConfig = {
  pointSize?: number;
  globeColor?: string;
  showAtmosphere?: boolean;
  atmosphereColor?: string;
  atmosphereAltitude?: number;
  emissive?: string;
  emissiveIntensity?: number;
  shininess?: number;
  polygonColor?: string;
  ambientLight?: string;
  directionalLeftLight?: string;
  directionalTopLight?: string;
  pointLight?: string;
  arcTime?: number;
  arcLength?: number;
  rings?: number;
  maxRings?: number;
  initialPosition?: { lat: number; lng: number };
  autoRotate?: boolean;
  autoRotateSpeed?: number;
};

interface WorldProps {
  globeConfig: GlobeConfig;
  data: Position[];
}

/* -------------------- GLOBE (GEOMETRY ONLY) -------------------- */
export function Globe({ globeConfig, data }: WorldProps) {
  const globeRef = useRef<any>(null);
  const groupRef = useRef<any>(null);

  const defaultProps = useMemo(() => ({
    pointSize: 1,
    showAtmosphere: true,
    atmosphereColor: "#ffffff",
    atmosphereAltitude: 0.1,
    polygonColor: "rgba(255,255,255,0.7)",
    globeColor: "#1d072e",
    emissive: "#000000",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    arcTime: 2000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    ...globeConfig,
  }), [globeConfig]);

  const renderer = useThree(state => state.gl);
  const setFrameloop = useThree(state => state.setFrameloop);

  /* Init globe */
  useEffect(() => {
    const group = groupRef.current;
    const globe = new ThreeGlobe({ animateIn: false, waitForGlobeReady: false });
    globeRef.current = globe;
    globe.rotation.y = Math.PI / 2;
    group.add(globe);
    const observer = new IntersectionObserver(([entry]) => {
      setFrameloop(entry.isIntersecting ? "always" : "never");
      if (entry.isIntersecting) globe.resumeAnimation();
      else globe.pauseAnimation();
    });
    observer.observe(renderer.domElement);

    return () => {
      observer.disconnect();
      globe.pauseAnimation();
      group.remove(globe);
      globeRef.current = null;
      globe.traverse((child: any) => {
        child.geometry?.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((material: any) => material.dispose());
        } else {
          child.material?.dispose();
        }
      });
    };
  }, [renderer, setFrameloop]);

  /* Material */
  useEffect(() => {
    if (!globeRef.current) return;
    const mat = globeRef.current.globeMaterial();
    mat.color = new Color(defaultProps.globeColor);
    mat.emissive = new Color(defaultProps.emissive);
    mat.emissiveIntensity = defaultProps.emissiveIntensity;
    mat.shininess = defaultProps.shininess;
  }, [defaultProps]);

  /* Data */
  useEffect(() => {
    if (!globeRef.current) return;

    globeRef.current
      .hexPolygonsData(countries.features)
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.7)
      .hexPolygonColor(() => defaultProps.polygonColor)
      .showAtmosphere(defaultProps.showAtmosphere)
      .atmosphereColor(defaultProps.atmosphereColor)
      .atmosphereAltitude(defaultProps.atmosphereAltitude);

    globeRef.current
      .arcsData(data)
      .arcStartLat((d: Position) => d.startLat)
      .arcStartLng((d: Position) => d.startLng)
      .arcEndLat((d: Position) => d.endLat)
      .arcEndLng((d: Position) => d.endLng)
      .arcColor((d: Position) => d.color)
      .arcAltitude((d: Position) => d.arcAlt)

      // 🔥 animation behavior
      .arcDashLength(0.9)       // almost full arc
      .arcDashGap(0.8)          // small invisible gap
      .arcDashAnimateTime(2000);

    globeRef.current
      .ringsData([])
      .ringColor(() => defaultProps.polygonColor)
      .ringMaxRadius(defaultProps.maxRings)
      .ringPropagationSpeed(RING_PROPAGATION_SPEED)
      .ringRepeatPeriod(
        (defaultProps.arcTime * defaultProps.arcLength) /
          defaultProps.rings
      );
  }, [data, defaultProps]);

  return <group ref={groupRef} />;
}

// OrbitControls handles dragging directly. No globe meshes need pointer raycasting.
const globeEvents = () => ({ enabled: false, priority: 1 });

/* -------------------- WORLD (CANVAS) -------------------- */
export function World(props: WorldProps) {
  const { globeConfig } = props;
  return (
    <Canvas
      events={globeEvents}
      dpr={[1, 1.5]}
      gl={{ alpha: false }}
      className="w-full h-full"
      camera={{ fov: 50, aspect: ASPECT, near: 180, far: 1800 }}
    >
      <fog attach="fog" args={["#000000", 400, 2000]} />

      <ambientLight color={globeConfig.ambientLight} intensity={0.6} />
      <directionalLight
        color={globeConfig.directionalLeftLight}
        position={[-400, 100, 400]}
      />
      <directionalLight
        color={globeConfig.directionalTopLight}
        position={[-200, 500, 200]}
      />
      <pointLight
        color={globeConfig.pointLight}
        position={[-200, 500, 200]}
        intensity={0.8}
      />

      <Globe {...props} />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minDistance={CAMERA_Z}
        maxDistance={CAMERA_Z}
        autoRotate={globeConfig.autoRotate}
        autoRotateSpeed={globeConfig.autoRotateSpeed}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI - Math.PI / 3}
      />
    </Canvas>
  );
}
