"use client";

import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import type { GitHubRepo, CVProject } from "@/types";

type Project = GitHubRepo | CVProject;

interface ProjectCardProps {
  project: Project;
  isCvProject?: boolean;
}

const languageColors: Record<string, { bg: string; border: string; text: string }> = {
  Java: { bg: "rgba(255,107,53,0.12)", border: "rgba(255,107,53,0.25)", text: "#FF6B35" },
  TypeScript: { bg: "rgba(0,212,255,0.12)", border: "rgba(0,212,255,0.25)", text: "#00D4FF" },
  JavaScript: { bg: "rgba(255,213,0,0.12)", border: "rgba(255,213,0,0.25)", text: "#FFD500" },
  Python: { bg: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.25)", text: "#3B82F6" },
  PHP: { bg: "rgba(139,92,246,0.12)", border: "rgba(139,92,246,0.25)", text: "#8B5CF6" },
};

function getLanguageColor(lang: string | null) {
  return languageColors[lang ?? ""] ?? {
    bg: "rgba(107,114,128,0.12)",
    border: "rgba(107,114,128,0.25)",
    text: "#6B7280",
  };
}

function isCVProject(p: Project): p is CVProject {
  return (p as CVProject).tecnologias !== undefined;
}

export default function ProjectCard({ project, isCvProject = false }: ProjectCardProps) {
  const langColor = getLanguageColor(
    isCvProject ? null : (project as GitHubRepo).language
  );

  const name = isCvProject
    ? (project as CVProject).nombre
    : (project as GitHubRepo).nameFormatted;

  const description = isCvProject
    ? (project as CVProject).descripcion
    : (project as GitHubRepo).description;

  const isFeatured = isCvProject && (project as CVProject).tipo === "featured";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card flex flex-col p-5 relative min-h-[200px] group"
    >
      {isFeatured && (
        <span className="absolute top-3 right-3 text-[10px] font-mono font-semibold text-black bg-gradient-to-r from-accent-cyan to-accent-purple px-2 py-0.5 rounded">
          Destacado
        </span>
      )}

      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-display font-semibold text-sm text-text-primary leading-snug">
          {name}
        </h3>
        {!isCVProject(project) && (project as GitHubRepo).language && (
          <span
            className="shrink-0 text-[11px] font-mono font-medium px-2 py-0.5 rounded"
            style={{
              background: langColor.bg,
              border: `1px solid ${langColor.border}`,
              color: langColor.text,
            }}
          >
            {(project as GitHubRepo).language}
          </span>
        )}
      </div>

      <p className="font-body text-sm text-text-muted leading-relaxed line-clamp-2 mb-auto">
        {description}
      </p>

      {isCVProject(project) && (
        <div className="flex flex-wrap gap-1.5 mt-3 mb-3">
          {(project as CVProject).tecnologias.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono text-text-muted bg-[rgba(255,255,255,0.04)] border border-border-glass px-1.5 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border-glass">
        <div className="flex items-center gap-3 text-xs font-mono text-text-muted">
          {!isCVProject(project) && (
            <>
              <span>⭐ {(project as GitHubRepo).stars}</span>
              <span>🍴 {(project as GitHubRepo).forks}</span>
            </>
          )}
        </div>
        <a
          href={isCVProject(project) ? "#" : (project as GitHubRepo).url}
          target={isCVProject(project) ? undefined : "_blank"}
          rel={isCVProject(project) ? undefined : "noopener noreferrer"}
          className="flex items-center gap-1 text-xs font-mono text-accent-cyan hover:underline py-2"
        >
          {isCVProject(project) ? "Ver detalle" : "Ver repo"}
          <ExternalLink size={12} />
        </a>
      </div>
    </motion.div>
  );
}
