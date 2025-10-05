"use client";

import { ReactNode, useEffect, useRef } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Lenis from "@studio-freight/lenis";

export function Providers({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      gestureOrientation: "vertical",
      wheelMultiplier: 0.9
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <MotionConfig transition={{ type: "spring", stiffness: 120, damping: 20 }}>
      <AnimatePresence initial={false}>
        {children}
      </AnimatePresence>
    </MotionConfig>
  );
}
