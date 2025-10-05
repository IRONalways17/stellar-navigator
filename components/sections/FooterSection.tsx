"use client";

import { motion } from "framer-motion";
import type { ApodResponse } from "@/types/nasa";

interface FooterSectionProps {
  apod: ApodResponse | null;
}

const NAV_LINKS = [
  { href: "#mission-overview", label: "Mission" },
  { href: "#challenge", label: "Challenge" },
  { href: "#data-integration", label: "Data" },
  { href: "#dashboard", label: "Dashboard" },
  { href: "#impact", label: "Impact" }
];

export function FooterSection({ apod }: FooterSectionProps) {
  return (
    <footer className="relative px-6 pb-16 pt-10 sm:px-10 lg:px-20">
      <div className="aurora-border overflow-hidden rounded-[30px] px-8 py-12 sm:px-12">
        <motion.div
          className="flex flex-col gap-10 lg:flex-row lg:justify-between"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <div className="space-y-4">
            <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/70">Stellar Navigator</p>
            <h3 className="font-orbitron text-2xl uppercase tracking-[0.3em] text-highlight-star">Safeguarding Cosmic Communications</h3>
            <p className="max-w-md font-spaceGrotesk text-sm text-text-soft/75">
              Built for NASA Space Apps Challenge 2025. Inspired by explorers who keep humanity connected, on Earth and beyond.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.3em] text-accent-electric/70">
              <span className="rounded-full border border-accent-electric/30 px-4 py-2">Aaryan Choudhary</span>
              <span className="rounded-full border border-highlight-star/30 px-4 py-2 text-highlight-star">NASA APIs</span>
              <span className="rounded-full border border-accent-purple/30 px-4 py-2 text-accent-purple">Open Science</span>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="space-y-4">
              <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/70">Navigate</p>
              <nav className="flex flex-col gap-2 text-sm text-text-soft/75">
                {NAV_LINKS.map((item) => (
                  <a key={item.href} href={item.href} className="transition hover:text-accent-electric">
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="space-y-4">
              <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/70">APOD Highlight</p>
              {apod ? (
                <div className="rounded-3xl border border-accent-electric/20 bg-space-navy/60 p-4 text-xs text-text-soft/70">
                  <p className="font-orbitron text-sm text-accent-electric">{apod.title}</p>
                  <p className="mt-2 line-clamp-3 font-spaceGrotesk">{apod.explanation}</p>
                  <a
                    href={apod.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block font-spaceGrotesk uppercase tracking-[0.3em] text-accent-electric"
                  >
                    View imagery ↗
                  </a>
                </div>
              ) : (
                <p className="text-text-soft/60">Awaiting NASA APOD feed. Add your API key to unlock daily cosmic inspiration.</p>
              )}
            </div>
          </div>
        </motion.div>
        <div className="mt-10 flex flex-col gap-3 border-t border-accent-electric/20 pt-6 text-xs text-text-soft/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 Stellar Navigator Mission. Crafted for NASA Space Apps Challenge 2025.</p>
          <p className="text-right">
            NASA data courtesy of <a href="https://api.nasa.gov" target="_blank" rel="noreferrer" className="text-accent-electric">api.nasa.gov</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
