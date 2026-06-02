"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const aboutData = {
  perfil: `Desarrollador backend junior especializado en APIs REST y microservicios
con Java y Spring Boot. Durante mi formación en Cibertec egresé en el tercio
superior, construyendo sistemas de facturación electrónica (SUNAT) y plataformas
de ventas con arquitectura de microservicios.

Actualmente cursando Ingeniería de Sistemas en UPC y el programa Oracle ONE
(Alura Latam). Combino mi formación técnica con trabajo simultáneo, lo que
prueba mi disciplina y capacidad de gestión.`,
  stats: [
    { valor: "2+", label: "Años formación" },
    { valor: "4+", label: "Proyectos" },
    { valor: "12+", label: "Tecnologías" },
  ],
  educacion: [
    {
      institucion: "Universidad Peruana de Ciencias Aplicadas (UPC)",
      carrera: "Ingeniería de Sistemas",
      periodo: "2025 – Actualidad",
      tipo: "universidad" as const,
    },
    {
      institucion: "Instituto Superior Tecnológico Cibertec",
      carrera: "Computación e Informática",
      periodo: "2022 – 2024",
      nota: "Egresado · Tercio Superior",
      tipo: "instituto" as const,
    },
    {
      institucion: "Oracle ONE — Alura Latam",
      carrera: "Backend Developer con Java y Spring Boot",
      periodo: "2025 – 2026",
      tipo: "certificacion" as const,
    },
  ],
};

const dotColors = {
  universidad: "bg-accent-cyan",
  instituto: "bg-accent-purple",
  certificacion: "bg-accent-orange",
};

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setPhotoUrl("/api/profile/download");
    img.onerror = () => {};
    img.src = "/api/profile/download";
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 px-4 bg-bg-primary"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        <motion.div
          className="lg:col-span-2 flex flex-col items-center lg:items-start gap-8"
          initial={{ x: -40, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {photoUrl ? (
            <div className="w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] rounded-full overflow-hidden border-2 border-accent-cyan">
              <img
                src={photoUrl}
                alt="Ramiro Huaman Acosta"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] rounded-full flex items-center justify-center border-2 border-accent-cyan bg-[rgba(0,212,255,0.08)]">
              <span className="text-accent-cyan font-display font-extrabold text-4xl sm:text-5xl">
                RH
              </span>
            </div>
          )}

          <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
            {aboutData.stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card flex flex-col items-center py-3 sm:py-4 px-4 sm:px-5 min-w-[80px] sm:min-w-[90px] flex-1 sm:flex-none"
              >
                <span className="font-display font-bold text-xl sm:text-2xl text-accent-cyan">
                  {stat.valor}
                </span>
                <span className="font-body text-xs text-text-muted text-center mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-3"
          initial={{ x: 40, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-6">
            Sobre Mí
          </h2>

          <p className="font-body text-text-muted text-base leading-relaxed whitespace-pre-line mb-10">
            {aboutData.perfil}
          </p>

          <h3 className="font-display font-semibold text-lg text-text-primary mb-6">
            Formación
          </h3>

          <div className="relative pl-6 border-l border-border-glass space-y-8">
            {aboutData.educacion.map((item) => (
              <div key={item.institucion} className="relative">
                <span
                  className={`absolute -left-[25px] top-1 w-3 h-3 rounded-full ${dotColors[item.tipo]}`}
                />
                <p className="font-display font-semibold text-sm text-text-primary">
                  {item.institucion}
                </p>
                <p className="font-body text-sm text-text-muted mt-0.5">
                  {item.carrera}
                </p>
                <p className="font-mono text-xs text-text-muted mt-1">
                  {item.periodo}
                </p>
                {item.nota && (
                  <span className="inline-block mt-2 text-xs font-mono font-medium text-accent-orange bg-[rgba(255,107,53,0.12)] px-2 py-0.5 rounded">
                    {item.nota}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
