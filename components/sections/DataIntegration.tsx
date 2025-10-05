"use client";

import { motion } from "framer-motion";
import { FaSatelliteDish } from "react-icons/fa";
import { SiNasa } from "react-icons/si";
import { TbWorldLatitude } from "react-icons/tb";

const sources = [
  {
    id: "donki",
    title: "NASA DONKI",
    description: "Real-time coronal mass ejection, solar flare, and geomagnetic storm feeds powering predictive alerts.",
    endpoint: "https://api.nasa.gov/DONKI",
    badge: "Space Weather"
  },
  {
    id: "apod",
    title: "APOD Imagery",
    description: "Astronomy Picture of the Day textures to seed dynamic backgrounds and satellite calibration cues.",
    endpoint: "https://api.nasa.gov/planetary/apod",
    badge: "Cosmic Context"
  },
  {
    id: "eyes",
    title: "NASA Eyes",
    description: "Interactive solar system trajectories informing orbital propagation overlays.",
    endpoint: "https://eyes.nasa.gov/",
    badge: "Visualization"
  },
  {
    id: "earthdata",
    title: "Earthdata",
    description: "Auroral imagery layers and ionospheric density maps for terrestrial risk scoring.",
    endpoint: "https://earthdata.nasa.gov/",
    badge: "Earth Observation"
  }
];

export function DataIntegration() {
  return (
    <section id="data-integration" className="relative px-6 sm:px-10 lg:px-20">
      <div className="aurora-border overflow-hidden rounded-[36px] px-8 py-16 sm:px-12">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/70">
              NASA Data Integration
            </p>
            <h2 className="font-orbitron text-3xl uppercase tracking-[0.3em] text-highlight-star">
              Streaming Telemetry to Mission Insights
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-accent-electric/30 bg-space-navy/50 px-5 py-2 font-spaceGrotesk text-xs uppercase tracking-[0.3em] text-accent-electric/80">
            <SiNasa /> NASA APIs in-sync
          </div>
        </div>
        <div className="relative mt-12 flex flex-col gap-12 lg:flex-row">
          <PipelineVisualization />
          <div className="grid flex-1 gap-6 md:grid-cols-2">
            {sources.map((source, index) => (
              <motion.article
                key={source.id}
                className="relative overflow-hidden rounded-3xl border border-accent-electric/20 bg-space-navy/55 p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent-electric/10 via-transparent to-accent-purple/10" />
                <div className="relative flex items-center justify-between">
                  <h3 className="font-orbitron text-lg uppercase tracking-[0.25em] text-accent-electric">
                    {source.title}
                  </h3>
                  <span className="rounded-full border border-highlight-star/40 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-highlight-star">
                    {source.badge}
                  </span>
                </div>
                <p className="relative mt-4 font-spaceGrotesk text-sm leading-relaxed text-text-soft/80">
                  {source.description}
                </p>
                <a
                  href={source.endpoint}
                  target="_blank"
                  rel="noreferrer"
                  className="relative mt-4 inline-flex items-center gap-2 font-spaceGrotesk text-xs uppercase tracking-[0.3em] text-accent-electric/90"
                >
                  API Reference ↗
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PipelineVisualization() {
  return (
    <div className="relative isolate flex w-full max-w-sm flex-col items-center justify-center gap-6">
      <motion.div
        className="relative flex h-36 w-36 items-center justify-center rounded-full border border-highlight-star/40 bg-space-navy/80 shadow-holo"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <FaSatelliteDish className="text-highlight-star" size={36} />
        <motion.span
          className="absolute inset-0 rounded-full border border-accent-electric/30"
          animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>
      <div className="relative h-28 w-1 rounded-full bg-gradient-to-b from-accent-electric via-accent-purple to-accent-nebula">
        <motion.span
          className="absolute inset-x-[-6px] top-0 h-10 rounded-full bg-accent-electric/40 blur-md"
          animate={{ y: [0, 64] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <motion.div
        className="relative flex h-44 w-44 flex-col items-center justify-center gap-2 rounded-3xl border border-accent-electric/30 bg-space-navy/80 px-6 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <TbWorldLatitude className="text-accent-electric" size={40} />
        <p className="font-orbitron text-sm uppercase tracking-[0.3em] text-accent-electric/80">
          Mission Data Core
        </p>
        <p className="font-spaceGrotesk text-xs text-text-soft/70">
          Unified data lake powering AI inference, forecast tuning, and visual overlays.
        </p>
      </motion.div>
    </div>
  );
}
