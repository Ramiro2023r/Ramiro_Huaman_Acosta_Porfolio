"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { createClient } from "@supabase/supabase-js";
import { RefreshCw, GitBranch } from "lucide-react";
import type { GitHubRepo, ProjectOverride } from "@/types";

export default function ProjectManager() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [overrides, setOverrides] = useState<Record<number, ProjectOverride>>(
    {}
  );
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  const supabase = useMemo(
    () =>
      process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        ? createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
          )
        : null,
    []
  );

  const loadRepos = useCallback(async () => {
    try {
      const res = await fetch("/api/github");
      const data = await res.json();
      setRepos(data.repos ?? []);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, []);

  const loadOverrides = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from("project_overrides")
      .select("*");
    if (data) {
      const map: Record<number, ProjectOverride> = {};
      data.forEach((o: ProjectOverride) => {
        map[o.repoId] = o;
      });
      setOverrides(map);
    }
  }, [supabase]);

  useEffect(() => {
    loadRepos();
    loadOverrides();
  }, [loadRepos, loadOverrides]);

  const toggleOverride = async (
    repoId: number,
    field: "featured" | "hidden"
  ) => {
    const current = overrides[repoId];
    const newValue = !(current ? current[field] : false);

    const override: ProjectOverride = {
      repoId,
      featured: field === "featured" ? newValue : current?.featured ?? false,
      hidden: field === "hidden" ? newValue : current?.hidden ?? false,
    };

    setOverrides((prev) => ({ ...prev, [repoId]: override }));

    if (!supabase) return;

    if (current) {
      await supabase
        .from("project_overrides")
        .update(override)
        .eq("repoId", repoId);
    } else {
      await supabase.from("project_overrides").insert(override);
    }
  };

  const refreshFromGitHub = async () => {
    setSyncing(true);
    try {
      await fetch("/api/github/refresh", {
        method: "POST",
      });
      await loadRepos();
    } catch {
      /* ignore */
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="glass-card p-6 mt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-base text-text-primary flex items-center gap-2">
          <GitBranch size={18} className="text-accent-cyan" />
          Proyectos de GitHub
        </h3>
        <button
          onClick={refreshFromGitHub}
          disabled={syncing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-cyan text-black font-body text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          <RefreshCw
            size={14}
            className={syncing ? "animate-spin" : ""}
          />
          Sincronizar
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-14 bg-bg-glass rounded-lg animate-pulse"
            />
          ))}
        </div>
      ) : repos.length === 0 ? (
        <p className="font-body text-sm text-text-muted text-center py-8">
          No se pudieron cargar los repositorios.
        </p>
      ) : (
        <div className="space-y-2 max-h-[400px] overflow-y-auto">
          {repos.map((repo) => {
            const ov = overrides[repo.id];
            const featured = ov?.featured ?? false;
            const hidden = ov?.hidden ?? false;

            return (
              <div
                key={repo.id}
                className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                  hidden
                    ? "bg-[rgba(255,255,255,0.02)] opacity-50"
                    : "bg-bg-glass"
                }`}
              >
                <div className="min-w-0 flex-1 mr-4">
                  <p className="font-body text-sm text-text-primary truncate">
                    {repo.name}
                  </p>
                  <p className="font-mono text-xs text-text-muted truncate">
                    {repo.description ?? "Sin descripción"}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <span className="font-mono text-xs text-text-muted">
                      Destacado
                    </span>
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={() => toggleOverride(repo.id, "featured")}
                      className="w-3.5 h-3.5 accent-accent-cyan"
                    />
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <span className="font-mono text-xs text-text-muted">
                      Ocultar
                    </span>
                    <input
                      type="checkbox"
                      checked={hidden}
                      onChange={() => toggleOverride(repo.id, "hidden")}
                      className="w-3.5 h-3.5 accent-red-500"
                    />
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
