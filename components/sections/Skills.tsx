"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SkillBadge from "@/components/ui/SkillBadge";

const skillsData: Record<string, { nombre: string; nivel: 1 | 2 | 3 | 4 | 5; icono: string }[]> = {
  Backend: [
    { nombre: "Java", nivel: 4, icono: "☕" },
    { nombre: "Spring Boot", nivel: 4, icono: "🍃" },
    { nombre: "Spring Security", nivel: 3, icono: "🔐" },
    { nombre: "JPA / Hibernate", nivel: 3, icono: "🗄️" },
    { nombre: "JDBC", nivel: 3, icono: "🔌" },
    { nombre: "PHP", nivel: 2, icono: "🐘" },
  ],
  Frontend: [
    { nombre: "Angular", nivel: 3, icono: "🅰" },
    { nombre: "React", nivel: 2, icono: "⚛" },
    { nombre: "JavaScript", nivel: 3, icono: "🟨" },
    { nombre: "HTML / CSS", nivel: 3, icono: "🎨" },
    { nombre: "Bootstrap", nivel: 3, icono: "🅱" },
  ],
  "Bases de Datos": [
    { nombre: "MySQL", nivel: 4, icono: "🐬" },
    { nombre: "PostgreSQL", nivel: 3, icono: "🐘" },
    { nombre: "SQL Server", nivel: 2, icono: "🪟" },
  ],
  Herramientas: [
    { nombre: "Git", nivel: 4, icono: "📦" },
    { nombre: "Postman", nivel: 4, icono: "📮" },
    { nombre: "IntelliJ IDEA", nivel: 4, icono: "💡" },
    { nombre: "Maven", nivel: 3, icono: "🔨" },
    { nombre: "FeignClient", nivel: 3, icono: "🔗" },
    { nombre: "AWS / Azure", nivel: 2, icono: "☁" },
  ],
};

const categories = Object.keys(skillsData);

const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.04 },
  }),
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState("Backend");

  return (
    <section id="skills" className="py-24 px-4 bg-bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary">
            Skills
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-accent-cyan to-accent-purple opacity-50" />
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-3 rounded-lg text-sm font-body font-medium transition-colors ${
                activeTab === cat
                  ? "bg-accent-cyan text-black"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
          >
            {skillsData[activeTab].map((skill, i) => (
              <motion.div
                key={skill.nombre}
                variants={staggerItem}
                initial="hidden"
                animate="visible"
                custom={i}
              >
                <SkillBadge
                  nombre={skill.nombre}
                  nivel={skill.nivel}
                  icono={skill.icono}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
