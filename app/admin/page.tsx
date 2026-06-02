"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalRepos: "—",
    featured: "—",
    cvDate: "—",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [ghRes, cvRes] = await Promise.all([
          fetch("/api/github"),
          fetch("/api/cv"),
        ]);
        const ghData = await ghRes.json();
        const cvData = await cvRes.json();

        setStats({
          totalRepos: String(ghData.repos?.length ?? "—"),
          featured: String(
            ghData.repos?.filter((r: { featured?: boolean }) => r.featured)
              .length ?? "—"
          ),
          cvDate: cvData?.uploadedAt
            ? new Date(cvData.uploadedAt).toLocaleDateString("es-PE")
            : "No subido",
        });
      } catch {
        /* ignore */
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <h2 className="font-display font-bold text-2xl text-text-primary mb-6">
        Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="glass-card p-5">
          <p className="font-mono text-xs text-text-muted">Total repos</p>
          <p className="font-display font-bold text-2xl text-accent-cyan mt-1">
            {loading ? (
              <span className="inline-block w-8 h-6 bg-bg-glass rounded animate-pulse" />
            ) : (
              stats.totalRepos
            )}
          </p>
        </div>
        <div className="glass-card p-5">
          <p className="font-mono text-xs text-text-muted">Destacados</p>
          <p className="font-display font-bold text-2xl text-accent-purple mt-1">
            {loading ? (
              <span className="inline-block w-8 h-6 bg-bg-glass rounded animate-pulse" />
            ) : (
              stats.featured
            )}
          </p>
        </div>
        <div className="glass-card p-5">
          <p className="font-mono text-xs text-text-muted">CV actualizado</p>
          <p className="font-display font-bold text-2xl text-accent-orange mt-1">
            {loading ? (
              <span className="inline-block w-8 h-6 bg-bg-glass rounded animate-pulse" />
            ) : (
              stats.cvDate
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
