"use client";

import { motion } from "framer-motion";
import { HiOutlineAcademicCap, HiOutlineChip, HiOutlineGlobe, HiOutlineShieldCheck } from "react-icons/hi";

const IMPACT_LANES = [
  {
    id: "education",
    title: "STEM Inspiration",
    description: "Interactive dashboards transform raw NASA data into stories that educators can surface in classrooms worldwide.",
    icon: <HiOutlineAcademicCap size={24} className="text-highlight-star" />,
    highlight: "Lesson-ready modules"
  },
  {
    id: "industry",
    title: "Critical Infrastructure",
    description: "Telecom operators visualize risk heatmaps, align contingency playbooks, and coordinate cross-border responses.",
    icon: <HiOutlineShieldCheck size={24} className="text-accent-electric" />,
    highlight: "Minutes saved per alert"
  },
  {
    id: "research",
    title: "Open Science",
    description: "Researchers remix DONKI archives with AI explainability layers, accelerating heliophysics discovery cycles.",
    icon: <HiOutlineChip size={24} className="text-accent-nebula" />,
    highlight: "Reusable AI pipelines"
  },
  {
    id: "global",
    title: "Global Collaboration",
    description: "Stellar Navigator invites agencies, startups, and citizen scientists into a shared mission operations canvas.",
    icon: <HiOutlineGlobe size={24} className="text-accent-electric" />,
    highlight: "Inclusive mission room"
  }
];

export function ImpactSection() {
  return (
    <section id="impact" className="relative px-6 sm:px-10 lg:px-20">
      <div className="aurora-border overflow-hidden rounded-[36px] px-8 py-16 sm:px-12">
        <div className="flex flex-col gap-6 text-center">
          <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/70">Mission Impact</p>
          <h2 className="font-orbitron text-3xl uppercase tracking-[0.3em] text-highlight-star">Amplifying NASA&apos;s Reach on Earth</h2>
          <p className="mx-auto max-w-3xl font-spaceGrotesk text-sm leading-relaxed text-text-soft/75">
            Stellar Navigator is designed to evolve beyond the hackathon—becoming a living tool that strengthens networks, nurtures curiosity, and improves preparedness wherever solar storms loom.
          </p>
        </div>
        <motion.div
          className="mt-12 grid gap-8 md:grid-cols-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
        >
          {IMPACT_LANES.map((lane, index) => (
            <article
              key={lane.id}
              className="relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-accent-electric/20 bg-space-navy/60 p-6"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-electric/8 via-transparent to-accent-purple/8" />
              <motion.div
                className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent-electric/30 bg-space-navy/70"
                animate={{ rotate: [0, 6, 0] }}
                transition={{ duration: 6 + index, repeat: Infinity, repeatType: "mirror" }}
              >
                {lane.icon}
              </motion.div>
              <div className="relative">
                <h3 className="font-orbitron text-lg uppercase tracking-[0.25em] text-accent-electric">{lane.title}</h3>
                <p className="mt-2 font-spaceGrotesk text-sm text-text-soft/75">{lane.description}</p>
              </div>
              <div className="relative flex items-center gap-2 font-spaceGrotesk text-[11px] uppercase tracking-[0.3em] text-accent-electric/80">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-electric" />
                {lane.highlight}
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
