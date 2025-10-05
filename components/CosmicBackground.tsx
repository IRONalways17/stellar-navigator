"use client";

import { useCallback, useMemo } from "react";
import Particles from "react-tsparticles";
import type { Engine, IOptions, RecursivePartial } from "tsparticles-engine";
import { loadFull } from "tsparticles";
import { motion, useScroll, useTransform } from "framer-motion";

export function CosmicBackground() {
  const { scrollY } = useScroll();
  const nebulaShift = useTransform(scrollY, [0, 1000], [0, -120]);
  const auroraShift = useTransform(scrollY, [0, 1000], [0, 160]);

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine);
  }, []);

  const particlesOptions = useMemo<RecursivePartial<IOptions>>(
    () => ({
      fullScreen: { enable: false },
      background: { color: "transparent" },
      detectRetina: true,
      fpsLimit: 60,
      particles: {
        number: { value: 140, density: { enable: true, area: 900 } },
        color: { value: ["#f0f4f8", "#00d4ff", "#ffd700"] },
        shape: { type: "circle" },
        opacity: {
          value: { min: 0.2, max: 0.9 },
          animation: { enable: true, speed: 1.6, sync: false }
        },
        size: {
          value: { min: 1, max: 2.8 },
          animation: { enable: true, speed: 2, sync: false }
        },
        move: {
          enable: true,
          speed: 0.3,
          direction: "none",
          random: true,
          straight: false,
          outModes: "out"
        },
        twinkle: {
          particles: {
            enable: true,
            color: { value: "#ffd700" },
            frequency: 0.012,
            opacity: 0.8
          }
        },
        links: {
          enable: true,
          distance: 110,
          color: "#00d4ff",
          opacity: 0.25,
          width: 1
        }
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "slow" },
          resize: true
        },
        modes: {
          slow: { factor: 2, radius: 120 },
          grab: { distance: 180, links: { opacity: 0.35 } }
        }
      }
    }) as RecursivePartial<IOptions>,
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={{ translateY: nebulaShift }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(181,55,242,0.35),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,212,255,0.28),transparent_60%),radial-gradient(circle_at_60%_80%,rgba(255,0,110,0.3),transparent_65%)]"
      />
      <motion.div
        style={{ translateY: auroraShift }}
        className="absolute inset-x-0 top-0 h-[45vh] bg-aurora opacity-80 blur-3xl"
      />
      <Particles
        id="stellar-stars"
        className="absolute inset-0"
        init={particlesInit}
        options={particlesOptions}
      />
      <div className="absolute inset-0">
        <MeteorShower />
      </div>
    </div>
  );
}

function MeteorShower() {
  const trails = useMemo<number[]>(() => Array.from({ length: 12 }, (_, index) => index), []);

  const pseudoRandom = (index: number, seed: number) => {
    const result = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
    return result - Math.floor(result);
  };

  return (
    <>
      {trails.map((index) => {
        const delay = pseudoRandom(index, 1) * 12;
        const top = pseudoRandom(index, 2) * 70;
        const left = pseudoRandom(index, 3) * 60;
        const scale = 0.4 + pseudoRandom(index, 4) * 0.8;
        const duration = 8 + pseudoRandom(index, 5) * 5;

        return (
          <span
            key={`meteor-${index}`}
            className="pointer-events-none absolute h-[2px] w-32 origin-left skew-x-[35deg] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-meteor"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              transform: `scale(${scale})`
            }}
          />
        );
      })}
    </>
  );
}
