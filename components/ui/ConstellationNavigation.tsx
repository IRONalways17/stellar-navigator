"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

interface NavItem {
  id: string;
  label: string;
  href: string;
  position: [number, number];
}

const NAV_ITEMS: NavItem[] = [
  { id: "mission", label: "Mission", href: "#mission-overview", position: [8, 40] },
  { id: "challenge", label: "Challenge", href: "#challenge", position: [24, 18] },
  { id: "data", label: "NASA Data", href: "#data-integration", position: [46, 32] },
  { id: "tech", label: "Tech Stack", href: "#tech-orbit", position: [64, 18] },
  { id: "impact", label: "Impact", href: "#impact", position: [80, 42] },
  { id: "team", label: "Crew", href: "#team", position: [60, 65] },
  { id: "demo", label: "Live Demo", href: "#live-demo", position: [36, 68] }
];

const CONNECTIONS = [
  ["mission", "challenge"],
  ["challenge", "data"],
  ["data", "tech"],
  ["tech", "impact"],
  ["impact", "team"],
  ["team", "demo"],
  ["demo", "mission"],
  ["data", "team"],
  ["challenge", "demo"]
] as const;

export function ConstellationNavigation() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const itemMap = useMemo(() => Object.fromEntries(NAV_ITEMS.map((item) => [item.id, item])), []);

  return (
    <div className="relative mb-8 h-48 w-full max-w-lg self-start rounded-3xl border border-accent-electric/20 bg-space-navy/40 p-6 backdrop-blur-md">
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        className="absolute inset-0"
        aria-hidden="true"
      >
        {CONNECTIONS.map(([from, to]) => {
          const fromItem = itemMap[from];
          const toItem = itemMap[to];
          if (!fromItem || !toItem) return null;

          const isActive = activeId === from || activeId === to || activeId === null;

          return (
            <motion.line
              key={`${from}-${to}`}
              x1={fromItem.position[0]}
              y1={fromItem.position[1]}
              x2={toItem.position[0]}
              y2={toItem.position[1]}
              stroke={isActive ? "rgba(0,212,255,0.65)" : "rgba(240,244,248,0.18)"}
              strokeWidth={isActive ? 0.6 : 0.4}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          );
        })}
      </motion.svg>
      {NAV_ITEMS.map((item) => {
        const [left, top] = item.position;
        const isActive = activeId === item.id;
        return (
          <motion.div
            key={item.id}
            className="absolute"
            style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}
            onHoverStart={() => setActiveId(item.id)}
            onHoverEnd={() => setActiveId(null)}
          >
            <a href={item.href} className="group outline-none">
              <motion.span
                className="grid place-items-center rounded-full border border-accent-electric/30 bg-space-navy/80 px-3 py-3 font-spaceGrotesk text-[10px] uppercase tracking-[0.3em] text-text-soft/80 shadow-neon"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ scale: 1.12 }}
                whileFocus={{ scale: 1.12 }}
              >
                {item.label}
              </motion.span>
              <motion.span
                className="absolute -z-10 h-12 w-12 rounded-full bg-accent-electric/20 blur-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: 0.6 }}
              />
            </a>
          </motion.div>
        );
      })}
    </div>
  );
}
