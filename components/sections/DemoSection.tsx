"use client";

import { motion } from "framer-motion";
import { HiOutlinePlay } from "react-icons/hi";

const DEMO_POINTS = [
  "Mission console overlays critical alerts on a unified orbital map.",
  "AI copilots propose mitigation steps validated by human experts.",
  "Satellite telemetry, geomagnetic forecasts, and infrastructure status converge in minutes."
];

export function DemoSection() {
  return (
    <section id="live-demo" className="relative px-6 sm:px-10 lg:px-20">
      <div className="aurora-border overflow-hidden rounded-[36px] px-8 py-16 sm:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            className="relative overflow-hidden rounded-[30px] border border-accent-electric/20 bg-space-navy/60 p-6 shadow-neon"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-electric/15 via-transparent to-accent-purple/15" />
            <div className="relative flex items-center justify-between">
              <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/70">
                Live Mission Prototype
              </p>
              <span className="rounded-full border border-highlight-star/40 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-highlight-star">
                Watch in action
              </span>
            </div>
            <div className="relative mt-6 aspect-video overflow-hidden rounded-3xl border border-accent-electric/25 bg-gradient-to-br from-space-navy/70 via-space-navy/40 to-space-navy/20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,212,255,0.22),transparent_60%)]" />
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full border border-accent-electric/40 bg-space-navy/85 px-6 py-3 font-spaceGrotesk text-xs uppercase tracking-[0.3em] text-accent-electric shadow-neon"
              >
                <HiOutlinePlay className="text-accent-electric" size={20} />
                Launch walkthrough
              </motion.button>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-accent-electric/15 bg-space-navy/70 px-4 py-3 text-xs text-text-soft/70">
                <span>Simulated NASA feed</span>
                <span>00:48</span>
              </div>
            </div>
          </motion.div>
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-4"
            >
              <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/70">Immersive Mission Flow</p>
              <h2 className="font-orbitron text-3xl uppercase tracking-[0.3em] text-highlight-star">From Solar Alert to Operator Action</h2>
              <p className="font-spaceGrotesk text-sm leading-relaxed text-text-soft/75">
                Stellar Navigator delivers a cinematic mission experience while preserving critical fidelity. Dive into the prototype walkthrough to explore how operators triage alerts, co-create mitigation plans, and communicate cross-agency.
              </p>
            </motion.div>
            <motion.ul
              className="space-y-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {DEMO_POINTS.map((point) => (
                <li
                  key={point}
                  className="relative overflow-hidden rounded-2xl border border-accent-electric/20 bg-space-navy/60 p-4"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-electric/10 via-transparent to-accent-purple/10" />
                  <span className="relative font-spaceGrotesk text-sm text-text-soft/80">{point}</span>
                </li>
              ))}
            </motion.ul>
            <motion.a
              href="https://www.spaceappschallenge.org/" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-accent-electric/40 bg-space-navy/60 px-6 py-3 font-spaceGrotesk text-xs uppercase tracking-[0.3em] text-accent-electric"
              whileHover={{ x: 6 }}
            >
              Explore NASA Space Apps ➜
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
