"use client";

import type { FC, ReactNode } from "react";
import { motion } from "framer-motion";
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiThreedotjs, SiFramer, SiNodedotjs } from "react-icons/si";
import { FaBrain } from "react-icons/fa";

type OrbitItem = {
  id: string;
  icon: ReactNode;
  label: string;
  radius: number;
  delay: number;
};

const orbitItems: OrbitItem[] = [
  { id: "next", icon: <SiNextdotjs />, label: "Next.js 14", radius: 110, delay: 0 },
  { id: "ts", icon: <SiTypescript />, label: "TypeScript", radius: 140, delay: 0.2 },
  { id: "tailwind", icon: <SiTailwindcss />, label: "TailwindCSS", radius: 180, delay: 0.4 },
  { id: "three", icon: <SiThreedotjs />, label: "Three.js", radius: 220, delay: 0.6 },
  { id: "framer", icon: <SiFramer />, label: "Framer Motion", radius: 260, delay: 0.8 },
  { id: "node", icon: <SiNodedotjs />, label: "Node.js runtime", radius: 300, delay: 1 }
];

export function TechOrbit() {
  return (
    <section id="tech-orbit" className="relative px-6 sm:px-10 lg:px-20">
      <div className="aurora-border overflow-hidden rounded-[36px] px-8 py-20 sm:px-12">
        <div className="mb-10 flex flex-col gap-4 text-center">
          <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/70">
            Technology Stack
          </p>
          <h2 className="font-orbitron text-3xl uppercase tracking-[0.3em] text-highlight-star">
            Orbiting Technologies in Harmony
          </h2>
          <p className="mx-auto max-w-3xl font-spaceGrotesk text-sm leading-relaxed text-text-soft/75">
            Each framework and library plays a dedicated role inside the Stellar Navigator stack—from real-time simulation surfaces to performant UI microinteractions and AI orchestration.
          </p>
        </div>
        <div className="relative mx-auto h-[420px] w-full max-w-3xl">
          <div className="absolute inset-0 grid place-items-center">
            <motion.div
              className="relative flex h-36 w-36 flex-col items-center justify-center gap-2 rounded-full border border-accent-electric/35 bg-space-navy/80 shadow-holo"
              animate={{ scale: [0.98, 1.05, 0.98] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <FaBrain className="text-accent-electric" size={32} />
              <p className="font-orbitron text-xs uppercase tracking-[0.3em] text-accent-electric/80">
                AI Core
              </p>
            </motion.div>
          </div>
          {orbitItems.map((item) => (
            <OrbitIcon
              key={item.id}
              icon={item.icon}
              label={item.label}
              radius={item.radius}
              delay={item.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type OrbitIconProps = {
  icon: ReactNode;
  label: string;
  radius: number;
  delay: number;
};

const OrbitIcon: FC<OrbitIconProps> = ({ icon, label, radius, delay }: OrbitIconProps) => {
  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius }}
      animate={{ rotate: 360 }}
      transition={{ duration: 16 + radius / 80, repeat: Infinity, ease: "linear", delay }}
    >
      <motion.div
        className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay }}
      >
        <div className="grid h-16 w-16 place-items-center rounded-full border border-accent-electric/30 bg-space-navy/70 text-3xl text-accent-electric shadow-neon">
          {icon}
        </div>
        <p className="font-spaceGrotesk text-xs uppercase tracking-[0.3em] text-text-soft/70">{label}</p>
      </motion.div>
      <div className="absolute left-1/2 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-accent-electric/30 to-transparent" />
    </motion.div>
  );
};
