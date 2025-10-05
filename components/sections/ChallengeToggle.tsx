"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineShieldCheck, HiOutlineExclamationCircle } from "react-icons/hi";

const problemPoints = [
  "Solar storms disrupt 40% of polar aviation comms during severe episodes.",
  "Geostationary satellites lack shared situational awareness across agencies.",
  "Earth-based infrastructure managers receive warnings too late to act."
];

const solutionPoints = [
  "Fusion of NASA DONKI, ACE, and DSCOVR telemetry into actionable alerts.",
  "Explainable AI forecasting with confidence windows vetted by mission control.",
  "Impact heatmaps for fiber networks, GNSS, and HF radio with prebuilt response runbooks."
];

export function ChallengeToggle() {
  const [view, setView] = useState<"problem" | "solution">("problem");

  return (
    <section id="challenge" className="relative px-6 sm:px-10 lg:px-20">
      <div className="aurora-border flex flex-col gap-10 rounded-[36px] px-8 py-16 sm:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/75">
              Challenge Addressed
            </p>
            <h2 className="font-orbitron text-3xl uppercase tracking-[0.3em] text-highlight-star">
              Communication Resilience Under Solar Fury
            </h2>
          </div>
          <div className="flex rounded-full border border-accent-electric/40 bg-space-navy/50 p-1">
            <TogglePill
              active={view === "problem"}
              label="Problem"
              icon={<HiOutlineExclamationCircle className="text-accent-nebula" size={18} />}
              onClick={() => setView("problem")}
            />
            <TogglePill
              active={view === "solution"}
              label="Solution"
              icon={<HiOutlineShieldCheck className="text-accent-electric" size={18} />}
              onClick={() => setView("solution")}
            />
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {(view === "problem" ? problemPoints : solutionPoints).map((point) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative overflow-hidden rounded-2xl border border-accent-electric/20 bg-space-navy/60 p-5"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-electric/5 via-transparent to-accent-purple/5" />
                  <p className="relative font-spaceGrotesk text-sm leading-relaxed text-text-soft/80">{point}</p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
          <motion.div
            key={`${view}-visual`}
            className="relative overflow-hidden rounded-3xl border border-accent-electric/20 bg-space-navy/50 p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,212,255,0.25),transparent_65%)]" />
            <p className="font-orbitron text-xs uppercase tracking-[0.35em] text-accent-electric/70">
              {view === "problem" ? "Signal disruption heatmap" : "Mitigation playbook"}
            </p>
            <div className="mt-6 grid gap-3 text-sm text-text-soft/75">
              {view === "problem" ? (
                <>
                  <span>• HF radio blackout probability: <strong className="text-accent-nebula">68%</strong></span>
                  <span>• GNSS accuracy drift: <strong className="text-highlight-star">12m</strong></span>
                  <span>• Polar route advisories issued: <strong className="text-accent-electric">7</strong></span>
                </>
              ) : (
                <>
                  <span>• Autonomous reroute window: <strong className="text-accent-electric">6 min</strong></span>
                  <span>• Hardened satellite handoffs: <strong className="text-highlight-star">+42%</strong></span>
                  <span>• Operator checklist completion: <strong className="text-accent-nebula"><motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      >4/4</motion.span></strong></span>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TogglePill({
  active,
  label,
  icon,
  onClick
}: {
  active: boolean;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`relative flex items-center gap-2 rounded-full px-5 py-2 font-spaceGrotesk text-xs uppercase tracking-[0.3em] transition ${
        active ? "text-highlight-star" : "text-text-soft/60"
      }`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {icon}
        {label}
      </span>
      {active && (
        <motion.span
          layoutId="toggle-highlight"
          className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-electric/40 via-accent-purple/40 to-accent-nebula/30"
        />
      )}
    </button>
  );
}
