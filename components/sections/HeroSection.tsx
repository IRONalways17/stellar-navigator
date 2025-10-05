"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { GiSatelliteCommunication } from "react-icons/gi";
import { PiRocketLaunchFill } from "react-icons/pi";
import type { ApodResponse } from "@/types/nasa";
import { ConstellationNavigation } from "@/components/ui/ConstellationNavigation";

const PlanetScene = dynamic(() => import("@/components/three/PlanetScene").then((mod) => mod.PlanetScene), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-3xl border border-accent-electric/30 bg-space-navy/40">
      <motion.div
        className="flex h-24 w-24 items-center justify-center rounded-full border border-accent-electric/40"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
      >
        <motion.span className="h-2 w-2 rounded-full bg-accent-electric" />
      </motion.div>
    </div>
  )
});

const SUBTITLE = "AI-guided cosmic weather intelligence";
const PLANET_INSIGHTS: Record<string, { title: string; detail: string }> = {
  earth: {
    title: "Earth",
    detail: "Monitoring magnetosphere stress to protect global comms."
  },
  mars: {
    title: "Mars",
    detail: "Benchmarking dust storms for deep-space relay resilience."
  },
  jupiter: {
    title: "Jupiter",
    detail: "Modeling Jovian storms that influence heliospheric currents."
  }
};

interface HeroSectionProps {
  apod: ApodResponse | null;
}

export function HeroSection({ apod }: HeroSectionProps) {
  const [typedText, setTypedText] = useState("");
  const [planetFocus, setPlanetFocus] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex += 1;
      setTypedText(SUBTITLE.slice(0, currentIndex));
      if (currentIndex === SUBTITLE.length) {
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      const target = document.getElementById("live-demo");
      target?.scrollIntoView({ behavior: "smooth" });
      setCountdown(null);
      return;
    }
    const timeout = setTimeout(
      () => setCountdown((value: number | null) => (value ?? 1) - 1),
      600
    );
    return () => clearTimeout(timeout);
  }, [countdown]);

  const apodMedia = useMemo(() => {
    if (!apod) return null;
    if (apod.media_type !== "image") return null;
    return apod.hdurl ?? apod.url;
  }, [apod]);

  return (
    <section className="relative z-10 flex min-h-screen flex-col justify-center gap-16 px-6 pt-32 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-20">
      <ConstellationNavigation />
      <div className="max-w-xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="space-y-4"
        >
          <span className="inline-flex items-center gap-3 rounded-full border border-accent-electric/40 bg-space-navy/50 px-4 py-2 font-spaceGrotesk text-xs uppercase tracking-[0.3em] text-accent-electric shadow-neon">
            NASA Space Apps 2025 • Aaryan Choudhary
          </span>
          <motion.h1
            className="font-orbitron text-5xl leading-tight tracking-[0.2em] text-text-soft drop-shadow-[0_0_35px_rgba(0,212,255,0.35)] sm:text-7xl"
            animate={{ textShadow: [
              "0 0 22px rgba(0,212,255,0.75)",
              "0 0 12px rgba(0,212,255,0.45)",
              "0 0 22px rgba(0,212,255,0.75)"
            ] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            STELLAR
            <br />
            <span className="text-accent-electric">NAVIGATOR</span>
          </motion.h1>
          <p className="font-spaceGrotesk text-base text-text-soft/80">
            {typedText}
            <span className="ml-1 inline-block h-5 w-1 animate-pulseGlow rounded-sm bg-accent-electric/80 align-bottom" />
          </p>
        </motion.div>
        <motion.p
          className="font-spaceGrotesk text-lg leading-relaxed text-text-soft/70"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Harnessing NASA's satellite intelligence, Stellar Navigator predicts disruptive solar phenomena and visualizes their ripple effects across Earth's communication grid. Our AI-assisted mission control empowers governments, enterprises, and explorers to respond with precision.
        </motion.p>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <motion.button
            type="button"
            onClick={() => setCountdown(3)}
            className="relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-highlight-star/60 bg-gradient-to-r from-accent-electric/30 via-accent-purple/30 to-accent-nebula/30 px-7 py-3 font-orbitron text-sm uppercase tracking-[0.35em] text-highlight-star shadow-neon"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Launch live prototype demo"
          >
            <span className="absolute -inset-0.5 bg-gradient-to-r from-accent-electric/60 via-transparent to-accent-purple/60 opacity-40 blur-xl" />
            <span className="relative z-10 flex items-center gap-3">
              <PiRocketLaunchFill className="text-accent-electric" size={20} />
              {countdown !== null ? `T-${countdown}` : "Launch Demo"}
            </span>
          </motion.button>
          <motion.a
            href="#mission-overview"
            whileHover={{ x: 6 }}
            className="inline-flex items-center gap-2 font-spaceGrotesk text-sm uppercase tracking-[0.35em] text-accent-electric"
          >
            <GiSatelliteCommunication /> Mission Briefing
          </motion.a>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:max-w-md">
          <InfoBadge label="AI Assurance" value="Human-supervised models" />
          <InfoBadge label="Space Weather" value="Realtime NASA DONKI" />
          <InfoBadge label="APOD Feed" value={apod?.title ?? "Awaiting data"} />
          <InfoBadge label="Comm Systems" value="Impact Watch" />
        </div>
      </div>
      <motion.div
        className="relative mx-auto h-[520px] w-full max-w-xl rounded-[38px] border border-accent-electric/30 bg-space-navy/50 p-4 shadow-[0_0_45px_rgba(0,212,255,0.3)] backdrop-blur-xl"
        initial={{ opacity: 0, scale: 0.95, y: 36 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.9, ease: "easeOut" }}
      >
        {apodMedia && (
          <Image
            src={apodMedia}
            alt={apod?.title ?? "NASA astronomy highlight"}
            fill
            priority
            className="absolute inset-0 -z-10 rounded-[38px] object-cover opacity-40"
          />
        )}
        <div className="relative h-full w-full overflow-hidden rounded-[30px] border border-text-soft/10 bg-gradient-to-br from-space-navy/90 via-space-navy/60 to-space-navy/30 shadow-inner">
          <PlanetScene onPlanetHover={setPlanetFocus} />
          <motion.div
            className="pointer-events-none absolute -left-16 top-14 hidden h-28 w-28 rounded-full border border-accent-purple/40 bg-accent-purple/15 shadow-holo md:block"
            animate={{ y: [0, -10, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 5.6, repeat: Infinity }}
          >
            <Image src="/images/astronaut.svg" alt="Astronaut floating" fill className="object-contain" />
          </motion.div>
          <motion.div
            className="pointer-events-none absolute bottom-10 right-6 flex w-60 flex-col gap-2 rounded-2xl border border-accent-electric/30 bg-space-navy/80 p-4 text-left"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4.2, repeat: Infinity }}
          >
            <span className="font-spaceGrotesk text-[10px] uppercase tracking-[0.35em] text-accent-electric/80">
              Planet Focus
            </span>
            <span className="font-orbitron text-lg text-highlight-star">
              {planetFocus ? PLANET_INSIGHTS[planetFocus]?.title ?? planetFocus.toUpperCase() : "Hover to scan"}
            </span>
            <p className="font-spaceGrotesk text-xs text-text-soft/70">
              {planetFocus ? PLANET_INSIGHTS[planetFocus]?.detail ?? "Gathering telemetry..." : "Select a planet to unlock real-time telemetry overlays."}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function InfoBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="aurora-border flex flex-col gap-1 rounded-2xl px-4 py-3">
      <span className="text-xs font-medium uppercase tracking-[0.3em] text-accent-electric/80">
        {label}
      </span>
      <span className="font-spaceGrotesk text-sm text-text-soft/90">{value}</span>
    </div>
  );
}
