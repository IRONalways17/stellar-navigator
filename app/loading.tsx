"use client";

import { motion } from "framer-motion";
import { PiRocketLaunchFill } from "react-icons/pi";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-space-navy">
      <div className="flex flex-col items-center gap-6">
        <motion.div
          className="relative flex h-28 w-28 items-center justify-center rounded-full border border-accent-electric/40 bg-space-navy/70 shadow-neon"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.span
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="text-accent-electric"
          >
            <PiRocketLaunchFill size={42} />
          </motion.span>
          <motion.span
            className="absolute inset-x-10 bottom-6 h-2 rounded-full bg-accent-electric/30 blur-lg"
            animate={{ opacity: [0.4, 0.1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </motion.div>
        <motion.p
          className="font-orbitron text-sm uppercase tracking-[0.4em] text-accent-electric"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          Launch Sequence
        </motion.p>
      </div>
    </div>
  );
}
