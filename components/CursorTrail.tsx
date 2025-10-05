"use client";

import { useEffect } from "react";

const STAR_COLORS = ["#00d4ff", "#b537f2", "#ffd700", "#f0f4f8"];

export function CursorTrail() {
  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const star = document.createElement("span");
      const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
      const size = 4 + Math.random() * 6;

      star.className = "cursor-star";
      star.style.left = `${event.clientX - size / 2}px`;
      star.style.top = `${event.clientY - size / 2}px`;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.background = color;

      document.body.appendChild(star);

      requestAnimationFrame(() => {
        star.style.transform = `translate3d(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px, 0)`;
        star.style.opacity = "0";
      });

      setTimeout(() => star.remove(), 600);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return null;
}
