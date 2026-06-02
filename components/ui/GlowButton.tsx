"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline";
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function GlowButton({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
}: GlowButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold text-sm transition-all duration-200 cursor-pointer";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent-cyan to-accent-purple text-black hover:scale-105 hover:shadow-[0_0_60px_rgba(0,212,255,0.25)]",
    outline:
      "border border-border-cyan text-accent-cyan bg-transparent hover:bg-[rgba(0,212,255,0.08)] hover:scale-105",
  };

  const Tag = href ? "a" : "button";

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Tag
        href={href}
        onClick={onClick}
        className={`${base} ${variants[variant]} ${className}`}
        {...(href && { target: href.startsWith("http") ? "_blank" : undefined,
          rel: href.startsWith("http") ? "noopener noreferrer" : undefined })}
      >
        {children}
      </Tag>
    </motion.div>
  );
}
