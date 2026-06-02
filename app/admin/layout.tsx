"use client";

import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { LogOut, LayoutDashboard, FileText, FolderGit2, Camera } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "CV", href: "/admin/cv", icon: FileText },
  { label: "Proyectos", href: "/admin/proyectos", icon: FolderGit2 },
  { label: "Perfil", href: "/admin/perfil", icon: Camera },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLogin = pathname === "/admin/login";

  const handleLogout = async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (url && key) {
      const supabase = createClient(url, key);
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
  };

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col md:flex-row">
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-3 rounded-lg bg-bg-secondary border border-border-glass text-text-primary"
        aria-label="Menú de navegación"
      >
        <div className="w-5 h-0.5 bg-current mb-1" />
        <div className="w-5 h-0.5 bg-current mb-1" />
        <div className="w-5 h-0.5 bg-current" />
      </button>

      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`md:hidden fixed top-0 left-0 z-40 h-full w-64 bg-bg-secondary border-r border-border-glass p-5 transition-transform ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 mt-12">
          <h2 className="font-display font-bold text-lg text-accent-cyan">
            RH.
          </h2>
          <p className="font-body text-xs text-text-muted">Panel Admin</p>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg font-body text-sm transition-colors ${
                isActive(item.href)
                  ? "text-accent-cyan bg-accent-cyan/10"
                  : "text-text-muted hover:text-text-primary hover:bg-bg-glass"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => { handleLogout(); setMobileOpen(false); }}
          className="flex items-center gap-3 px-3 py-3 rounded-lg font-body text-sm text-text-muted hover:text-red-400 hover:bg-bg-glass transition-colors mt-6"
        >
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </aside>

      <aside className="hidden md:flex flex-col w-60 bg-bg-secondary border-r border-border-glass p-5">
        <div className="mb-8">
          <h2 className="font-display font-bold text-lg text-accent-cyan">
            RH.
          </h2>
          <p className="font-body text-xs text-text-muted">Panel Admin</p>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg font-body text-sm transition-colors ${
                isActive(item.href)
                  ? "text-accent-cyan bg-accent-cyan/10"
                  : "text-text-muted hover:text-text-primary hover:bg-bg-glass"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-lg font-body text-sm text-text-muted hover:text-red-400 hover:bg-bg-glass transition-colors mt-auto"
        >
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-end md:justify-between px-6 py-4 border-b border-border-glass bg-bg-secondary/50 backdrop-blur-sm">
          <h1 className="hidden md:block font-display font-semibold text-sm text-text-primary">
            Panel Admin
          </h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 font-body text-xs text-text-muted hover:text-red-400 transition-colors py-2"
          >
            <LogOut size={16} />
            Salir
          </button>
        </header>
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
