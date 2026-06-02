"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";
import type { GitHubRepo, CVProject } from "@/types";

const cvProjects: CVProject[] = [
  {
    id: "sales-platform",
    nombre: "Sistema de Ventas · Microservicios",
    periodo: "Sep 2024 – Oct 2024",
    descripcion:
      "Plataforma de ventas para productos tangibles con arquitectura de microservicios. Comunicación entre servicios via FeignClient, base de datos MySQL, desarrollo fullstack con Java Spring Boot y Angular.",
    tecnologias: ["Java", "Spring Boot", "Angular", "FeignClient", "MySQL"],
    tipo: "featured",
  },
  {
    id: "sunat-billing",
    nombre: "Sistema de Facturación SUNAT",
    periodo: "Sep 2024 – Oct 2024",
    descripcion:
      "Sistema de generación y validación de comprobantes electrónicos en formato XML según normativa SUNAT. Backend PHP con librería Greenter, interfaz web responsive.",
    tecnologias: ["PHP", "Greenter", "XML", "HTML", "CSS", "JavaScript"],
    tipo: "featured",
  },
];

type FilterLang = string | "Todos";

export default function Projects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterLang>("Todos");

  const fetchRepos = () => {
    setLoading(true);
    setError(null);
    fetch("/api/github")
      .then((res) => res.json())
      .then((data) => {
        setRepos(data.repos ?? []);
        setLoading(false);
      })
      .catch(() => {
        setError("No se pudieron cargar los proyectos de GitHub.");
        setLoading(false);
      });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRepos();
  }, []);

  const allLanguages = useMemo(
    () =>
      Array.from(new Set(repos.map((r) => r.language).filter(Boolean))) as string[],
    [repos]
  );

  const filteredRepos = useMemo(
    () =>
      filter === "Todos"
        ? repos
        : repos.filter((r) => r.language === filter),
    [repos, filter]
  );

  return (
    <section id="projects" className="py-24 px-4 bg-bg-primary">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary">
            Proyectos
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-accent-cyan to-accent-purple opacity-50" />
        </div>

        {!loading && repos.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {(["Todos", ...allLanguages] as FilterLang[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setFilter(lang)}
                className={`px-4 py-3 rounded-lg text-sm font-body font-medium transition-colors ${
                  filter === lang
                    ? "bg-accent-cyan text-black"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="glass-card h-[220px] animate-pulse flex flex-col p-5 gap-4"
                >
                  <div className="h-4 w-3/4 rounded bg-[rgba(255,255,255,0.06)]" />
                  <div className="h-3 w-1/4 rounded bg-[rgba(255,255,255,0.04)]" />
                  <div className="h-3 w-full rounded bg-[rgba(255,255,255,0.04)]" />
                  <div className="h-3 w-5/6 rounded bg-[rgba(255,255,255,0.04)]" />
                  <div className="mt-auto h-4 w-1/3 rounded bg-[rgba(255,255,255,0.06)]" />
                </div>
              ))}
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <p className="font-body text-text-muted mb-4">{error}</p>
              <button
                onClick={fetchRepos}
                className="px-5 py-3 rounded-lg bg-accent-cyan text-black font-body font-medium text-sm hover:opacity-90 transition-opacity"
              >
                Reintentar
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filter === "Todos" &&
                cvProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ProjectCard project={project} isCvProject />
                  </motion.div>
                ))}
              {filteredRepos.map((repo, i) => (
                <motion.div
                  key={repo.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <ProjectCard project={repo} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
