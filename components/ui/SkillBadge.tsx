"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SkillBadgeProps {
  nombre: string;
  nivel: 1 | 2 | 3 | 4 | 5;
  icono: string;
}

function getBarStyle(level: number) {
  if (level <= 2) return { background: "#6B7280" };
  if (level === 3) return { background: "var(--accent-cyan)", width: "60%" };
  if (level === 4)
    return {
      background: "linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))",
    };
  return {
    background:
      "linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))",
    boxShadow: "0 0 12px rgba(0,212,255,0.3)",
  };
}

export default function SkillBadge({ nombre, nivel, icono }: SkillBadgeProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div
      ref={ref}
      className="glass-card flex items-center gap-3 px-4 py-3"
    >
      <span className="text-2xl">{icono}</span>
      <div className="flex-1 min-w-0">
        <p className="font-body font-medium text-sm text-text-primary truncate">
          {nombre}
        </p>
        <div className="mt-1.5 h-[3px] rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: `${nivel * 20}%` } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            style={getBarStyle(nivel)}
          />
        </div>
      </div>
    </div>
  );
}
