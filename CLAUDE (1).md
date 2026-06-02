# CLAUDE.md
# Portafolio — Ramiro Huaman Acosta
> Leer COMPLETO al inicio de cada sesión. No asumir nada que no esté aquí.

---

## 🎯 QUÉ ES ESTE PROYECTO

Portafolio web profesional para **Ramiro Huaman Acosta**, desarrollador backend junior
de Lima, Perú. Stack: **Next.js 14 + Tailwind + Supabase + GitHub API + Vercel**.
Diseño: **"Developer Noir"** — dark mode, glassmorphism, acentos cyan/purple.

Documentos de referencia en este repo (leer si necesitas más detalle):
- `AGENTS.md`          → arquitectura completa, colores, reglas de seguridad
- `DISEÑO_PORTAFOLIO.md` → contenido real del CV, textos exactos, specs de componentes

---

## ⚡ COMANDOS FRECUENTES

```bash
npm run dev          # servidor local → http://localhost:3000
npm run build        # build de producción (correr antes de cada commit)
npm run lint         # ESLint
npx tsc --noEmit    # verificar tipos sin compilar
```

---

## 🏗️ STACK Y VERSIONES

| Tecnología | Versión | Uso |
|---|---|---|
| Next.js | 14 (App Router) | Framework principal |
| TypeScript | 5+ | Todo el código |
| Tailwind CSS | 3+ | Estilos (junto a CSS vars) |
| Framer Motion | latest | Animaciones |
| Supabase | latest | Auth + Storage (CV) |
| Lucide React | latest | Íconos |

---

## 📁 ESTRUCTURA — DÓNDE VA CADA COSA

```
app/
├── page.tsx              ← página pública (solo imports de sections)
├── layout.tsx            ← fuentes, metadata, globals
├── admin/page.tsx        ← dashboard admin (server component)
├── admin/login/page.tsx  ← login form (client component)
├── api/github/route.ts   ← proxy GitHub con cache 1h
└── api/cv/route.ts       ← subir/bajar CV PDF

components/
├── sections/             ← Hero, About, Skills, Education, Projects, Contact, Footer
├── ui/                   ← GlowButton, ProjectCard, SkillBadge, AnimatedText
└── admin/                ← CVUploader, ProjectManager

lib/
├── github.ts             ← fetchGitHubRepos()
├── supabase.ts           ← clientes servidor/cliente
├── animations.ts         ← variants de Framer Motion reutilizables
└── utils.ts              ← cn(), helpers

types/index.ts            ← GitHubRepo, Skill, AdminCV, ProjectOverride
```

---

## 🎨 SISTEMA DE DISEÑO — REGLAS RÁPIDAS

### CSS Variables (definidas en globals.css, usar SIEMPRE estas, no hardcodear hex)
```css
--bg-primary: #0A0A0F      /* fondo raíz */
--bg-secondary: #111118    /* cards, secciones */
--accent-cyan: #00D4FF     /* color principal — CTAs, links, iconos */
--accent-purple: #7B2FBE   /* gradientes, acento secundario */
--accent-orange: #FF6B35   /* badges de lenguaje */
--text-primary: #E8E8F0    /* texto principal */
--text-muted: #6B7280      /* texto secundario */
--border-glass: rgba(255,255,255,0.08)
```

### Clases utilitarias (definidas en globals.css)
```css
.glass-card     → glassmorphism base (bg + border + backdrop-blur)
.glow-cyan      → box-shadow con glow cyan al hover
.text-gradient  → gradiente texto cyan → purple
```

### Tipografía
```
Syne 800        → nombres, títulos hero
Syne 600        → subtítulos de sección
DM Sans 400/500 → cuerpo, UI, nav
JetBrains Mono  → código, stats, badges, labels técnicos
```

### Animaciones (importar de lib/animations.ts)
```typescript
fadeUp          → secciones entrando al viewport
staggerContainer → contenedor de listas animadas
scaleIn         → cards individuales
slideLeft/Right → elementos lado a lado (about)
```
Regla: siempre `viewport={{ once: true }}` — no repetir animación al scrollear.

---

## ✅ CONVENCIONES DE CÓDIGO

### TypeScript
```typescript
// ✅ Siempre interfaces explícitas
interface ProjectCardProps {
  repo: GitHubRepo
  featured?: boolean
}

// ✅ Tipos en types/index.ts, no inline en componentes
// ❌ NO: const repo: { name: string; stars: number }
```

### Componentes
```typescript
// ✅ "use client" solo cuando sea necesario (hooks, eventos)
// ✅ Tailwind classes sobre estilos inline
// ✅ CSS variables sobre colores hardcodeados
// ❌ NO usar styled-components ni CSS modules (solo Tailwind + globals.css)
```

### API Routes
```typescript
// ✅ Siempre try/catch con respuesta de error consistente
// ✅ Cache en fetch de GitHub: { next: { revalidate: 3600 } }
// ✅ Validar inputs antes de procesar
// ❌ NUNCA exponer SUPABASE_SERVICE_ROLE_KEY en componentes cliente
```

### Commits
```
feat: agrega hero section con typewriter
fix: corrige cache de GitHub API
style: ajusta responsive de project cards
chore: configura variables de entorno en vercel.json
```

---

## 🔒 SEGURIDAD — NUNCA VIOLAR

1. `/admin/*` → siempre protegido por `middleware.ts` con Supabase Auth
2. `SUPABASE_SERVICE_ROLE_KEY` → solo en API routes del servidor
3. `GITHUB_TOKEN` → solo en API routes del servidor
4. Validar PDF antes de subir: mimetype `application/pdf` + extensión `.pdf` + max 10MB
5. El middleware va en la **raíz** del proyecto, no en `/app/`

---

## 👤 DATOS DEL DUEÑO (no cambiar)

```
Nombre     : Ramiro Huaman Acosta
Email      : ramirohuamanacosta@gmail.com
GitHub     : Ramiro2023r
LinkedIn   : ramiro-huaman-acosta
Ciudad     : Lima, San Luis — Perú
```

---

## 🐛 ERRORES COMUNES Y SOLUCIÓN

| Error | Causa | Solución |
|---|---|---|
| Hydration mismatch | Dato del server ≠ cliente | `suppressHydrationWarning` o `dynamic(..., {ssr:false})` |
| GitHub 403 | Sin token o expirado | Agregar `GITHUB_TOKEN` en `.env.local` |
| Admin redirect loop | `middleware.ts` en lugar equivocado | Mover a raíz del proyecto |
| Supabase undefined | Var de entorno faltante | Verificar `NEXT_PUBLIC_SUPABASE_URL` en `.env.local` |
| PDF rechazado | Mimetype incorrecto | Validar `file.type === "application/pdf"` antes de subir |
| Animación se repite | `once: false` en viewport | Cambiar a `viewport={{ once: true }}` |

---

## 🚀 ESTADO ACTUAL DEL PROYECTO

> Actualizar esta sección manualmente al terminar cada fase.

- [ ] Fase 1 — Setup base (Next.js + Tailwind + estructura de carpetas)
- [ ] Fase 2 — Frontend público (Hero, About, Skills, Educación, Proyectos, Contacto)
- [ ] Fase 3 — GitHub API + CV API (rutas, cache, Supabase Storage)
- [ ] Fase 4 — Admin panel (auth, CVUploader, ProjectManager)
- [ ] Fase 5 — Deploy en Vercel (variables de entorno, dominio)
