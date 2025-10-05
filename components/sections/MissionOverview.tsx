"use client";

import { motion } from "framer-motion";

const missionHighlights = [
  {
    title: "Predict",
    detail: "Forecast geomagnetic disruptions 72 hours ahead with hybrid AI models tuned on NASA space weather archives."
  },
  {
    title: "Visualize",
    detail: "Render immersive, mission-control visual layers that link heliophysics events to terrestrial infrastructure risk."
  },
  {
    title: "Safeguard",
    detail: "Activate adaptive response playbooks for satcom, aviation, and power operators when thresholds are breached."
  }
];

export function MissionOverview() {
  return (
    <section id="mission-overview" className="relative px-6 sm:px-10 lg:px-20">
      <div className="aurora-border relative overflow-hidden rounded-[36px] px-8 py-16 sm:px-12">
        <RadarOverlay />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-8">
            <motion.h2
              className="font-orbitron text-3xl uppercase tracking-[0.3em] text-accent-electric"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8 }}
            >
              Mission Overview
            </motion.h2>
            <motion.p
              className="font-spaceGrotesk text-lg leading-relaxed text-text-soft/85"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Stellar Navigator is a mission-ready intelligence layer that deciphers NASA's heliophysics feeds, predicts hazardous space weather trajectories, and surfaces impact pathways for Earth&apos;s communication lifelines. By fusing solar imaging, magnetospheric models, and terrestrial infrastructure telemetry, the platform lets operators simulate cascading failures, coordinate contingency uplinks, and trim blackout risk within minutes. Every storyline, alert, and recommendation blends machine inference with expert validation, delivering a trustworthy co-pilot for national agencies, research labs, and emergency networks.
            </motion.p>
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.35em] text-accent-electric/80">
              <span className="rounded-full border border-accent-electric/40 px-4 py-1">AI-assisted content reviewed by Aaryan Choudhary</span>
              <span className="rounded-full border border-highlight-star/40 px-4 py-1 text-highlight-star">Mission Ready</span>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {missionHighlights.map((item) => (
                <motion.div
                  key={item.title}
                  className="rounded-2xl border border-accent-electric/20 bg-space-navy/60 p-4 shadow-neon"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6 }}
                >
                  <p className="font-orbitron text-sm uppercase tracking-[0.25em] text-accent-electric">
                    {item.title}
                  </p>
                  <p className="mt-2 font-spaceGrotesk text-sm text-text-soft/75">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative flex h-full items-center justify-center">
            <div className="relative h-72 w-72 max-w-full">
              <motion.div
                className="absolute inset-0 rounded-full border border-accent-electric/40"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-6 rounded-full border border-accent-purple/35"
                animate={{ rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-0 grid place-items-center rounded-full bg-gradient-to-r from-accent-electric/10 via-transparent to-accent-purple/10"
                animate={{ opacity: [0.5, 0.85, 0.5] }}
                transition={{ duration: 4.5, repeat: Infinity }}
              >
                <div className="text-center">
                  <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/80">
                    Mission Pillars
                  </p>
                  <p className="font-orbitron text-2xl text-highlight-star">Detect • Decode • Defend</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RadarOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {[...Array(4)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-electric/20"
          initial={{ scale: 0.4, opacity: 0.4 }}
          animate={{ scale: 1 + index * 0.1, opacity: 0 }}
          transition={{ duration: 5, delay: index * 0.8, repeat: Infinity, ease: "easeOut" }}
        />
      ))}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[520px] w-[1px] -translate-y-1/2 bg-gradient-to-b from-transparent via-accent-electric/60 to-transparent"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
