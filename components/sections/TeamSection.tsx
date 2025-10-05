"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const TEAM = [
  {
    name: "Aaryan Choudhary",
    role: "Mission Commander • Full-stack AI",
    bio: "Architects the Stellar Navigator vision, orchestrating data, design, and deployment to deliver resilient communication intelligence.",
    avatar: "/images/astronaut.svg",
    focus: "Mission Strategy"
  },
  {
    name: "Sentinel AI",
    role: "Autonomous Analyst",
    bio: "Continuously scans heliophysics streams, highlighting anomalies and surfacing impact predictions with human-auditable rationale.",
    avatar: "/images/stellar-navigator-og.svg",
    focus: "Space Weather Modeling"
  },
  {
    name: "Ground Ops Collective",
    role: "Partner Operators",
    bio: "Satellite controllers, emergency managers, and researchers validating workflows against real-world communication resilience scenarios.",
    avatar: "/images/stellar-navigator-og.svg",
    focus: "Operational Testing"
  }
];

export function TeamSection() {
  return (
    <section id="team" className="relative px-6 sm:px-10 lg:px-20">
      <div className="aurora-border overflow-hidden rounded-[36px] px-8 py-16 sm:px-12">
        <div className="flex flex-col gap-6 text-center">
          <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/70">Crew Manifest</p>
          <h2 className="font-orbitron text-3xl uppercase tracking-[0.3em] text-highlight-star">The Humans and AI Behind the Mission</h2>
          <p className="mx-auto max-w-2xl font-spaceGrotesk text-sm leading-relaxed text-text-soft/75">
            Every mission requires a fearless crew. Stellar Navigator blends human curiosity with autonomous co-pilots to move faster than solar storms.
          </p>
        </div>
        <motion.div
          className="mt-12 grid gap-8 md:grid-cols-3"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
        >
          {TEAM.map((member) => (
            <article
              key={member.name}
              className="relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-accent-electric/20 bg-space-navy/60 p-6 text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-electric/10 via-transparent to-accent-purple/10" />
              <div className="relative flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-full border border-accent-electric/40 bg-space-navy/70">
                  <Image src={member.avatar} alt={member.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-orbitron text-base uppercase tracking-[0.25em] text-accent-electric">{member.name}</p>
                  <p className="font-spaceGrotesk text-xs uppercase tracking-[0.3em] text-text-soft/70">{member.role}</p>
                </div>
              </div>
              <p className="relative font-spaceGrotesk text-sm text-text-soft/75">{member.bio}</p>
              <div className="relative inline-flex w-fit items-center gap-2 rounded-full border border-accent-electric/30 bg-space-navy/70 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-accent-electric">
                <span className="block h-2 w-2 rounded-full bg-accent-electric" />
                {member.focus}
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
