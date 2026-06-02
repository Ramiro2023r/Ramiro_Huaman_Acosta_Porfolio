"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import GlowButton from "@/components/ui/GlowButton";

const heroData = {
  badge: "Disponible para oportunidades",
  nombre: "Ramiro Huaman\nAcosta",
  typewriter: [
    "Backend Developer",
    "Java & Spring Boot",
    "Microservices Architect",
    "API REST Builder",
  ],
  descripcion:
    "Desarrollador backend especializado en Java y Spring Boot. Construyo APIs REST sólidas, sistemas de facturación electrónica y plataformas con arquitectura de microservicios.",
  cta_primary: { label: "Ver Proyectos", href: "#projects" },
  cta_secondary: { label: "Descargar CV", href: "/api/cv/download" },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Hero() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = heroData.typewriter[index];

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        timeout = setTimeout(
          () => setText(currentWord.slice(0, text.length + 1)),
          80
        );
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else if (text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 40);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % heroData.typewriter.length);
      }, 40);
    }

    return () => clearTimeout(timeout);
  }, [text, index, isDeleting]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary">
      <div className="orb-cyan" />
      <div className="orb-purple" />

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("/noise.svg")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      <div className="relative z-10 text-center max-w-4xl px-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(0,212,255,0.25)] bg-[rgba(0,212,255,0.06)] text-sm text-accent-cyan font-mono"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
            {heroData.badge}
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-gradient text-5xl sm:text-6xl md:text-7xl font-display font-extrabold leading-tight"
          >
            {heroData.nombre.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i === 0 && <br />}
              </span>
            ))}
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="h-8 flex items-center gap-1 font-mono text-lg sm:text-xl text-accent-cyan"
          >
            <span>{text}</span>
            <span className="inline-block w-[2px] h-6 bg-accent-cyan animate-[blink_1s_step-end_infinite]" />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-text-muted font-body text-base sm:text-lg leading-relaxed"
          >
            {heroData.descripcion}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <GlowButton variant="primary" href={heroData.cta_primary.href}>
              {heroData.cta_primary.label}
            </GlowButton>
            <GlowButton variant="outline" href={heroData.cta_secondary.href}>
              {heroData.cta_secondary.label}
            </GlowButton>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        .orb-cyan {
          position: absolute;
          width: 500px;
          height: 500px;
          background: radial-gradient(
            circle,
            rgba(0, 212, 255, 0.12) 0%,
            transparent 70%
          );
          border-radius: 50%;
          top: -100px;
          right: -100px;
          pointer-events: none;
          animation: pulse-orb 6s ease-in-out infinite;
        }

        .orb-purple {
          position: absolute;
          width: 400px;
          height: 400px;
          background: radial-gradient(
            circle,
            rgba(123, 47, 190, 0.1) 0%,
            transparent 70%
          );
          border-radius: 50%;
          bottom: -150px;
          left: -50px;
          pointer-events: none;
          animation: pulse-orb 8s ease-in-out infinite reverse;
        }

        @media (max-width: 640px) {
          .orb-cyan {
            width: 300px;
            height: 300px;
            top: -50px;
            right: -100px;
          }
          .orb-purple {
            width: 250px;
            height: 250px;
            bottom: -80px;
            left: -80px;
          }
        }

        @keyframes pulse-orb {
          0%,
          100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.7;
          }
        }

        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
