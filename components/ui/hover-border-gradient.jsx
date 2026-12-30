"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const MOVING_MAP = {
  TOP: "radial-gradient(25% 55% at 50% 0%, #10b981 0%, rgba(16,185,129,0) 100%)",
  LEFT: "radial-gradient(20% 48% at 0% 50%, #14b8a6 0%, rgba(20,184,166,0) 100%)",
  BOTTOM: "radial-gradient(25% 55% at 50% 100%, #10b981 0%, rgba(16,185,129,0) 100%)",
  RIGHT: "radial-gradient(20% 48% at 100% 50%, #14b8a6 0%, rgba(20,184,166,0) 100%)",
};

export function HoverBorderGradient({ children, className, duration = 1.8 }) {
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState("TOP");

  useEffect(() => {
    if (hovered) return;
    const dirs = ["TOP", "LEFT", "BOTTOM", "RIGHT"];
    const timer = window.setInterval(() => {
      setDirection((prev) => dirs[(dirs.indexOf(prev) + 1) % dirs.length]);
    }, duration * 1000);
    return () => window.clearInterval(timer);
  }, [hovered, duration]);

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative inline-flex rounded-lg p-[2px] bg-emerald-500/20 transition hover:scale-[1.02]"
    >
      <motion.span
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ filter: "blur(3px)" }}
        animate={{ background: MOVING_MAP[direction] }}
        transition={{ ease: "linear", duration }}
      />
      <span
        className={cn(
          "relative z-10 inline-flex items-center justify-center rounded-[6px] bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition",
          className
        )}
      >
        {children}
      </span>
    </span>
  );
}
