
<p align="center">
  <img src="https://img.shields.io/badge/Next.js%2016-000?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/Tailwind%20v4-06B6D4?logo=tailwindcss" alt="Tailwind v4" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase" alt="Supabase" />
  <img src="https://img.shields.io/badge/Framer%20Motion-0055FF?logo=framer" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript" alt="TypeScript" />
</p>

# Ramiro Huaman Acosta — Portfolio

Portfolio web profesional de **Ramiro Huaman Acosta**, desarrollador backend junior especializado en **Java, Spring Boot** y microservicios. Diseñado con estética **Developer Noir** (dark mode, glassmorphism, acentos cyan/purple).

## ✨ Características

### Público
- **Hero** — presentación con typewriter animado, orbes dinámicos, CTA a proyectos y descarga de CV
- **Sobre Mí** — foto de perfil (subible desde admin), estadísticas, timeline de formación académica
- **Habilidades** — 22 skills organizadas en 4 categorías con barras de progreso animadas
- **Proyectos** — proyectos curriculares + repositorios de GitHub en tiempo real con filtro por lenguaje
- **Contacto** — copia de email al clic, enlaces a GitHub/LinkedIn, formulario de contacto

### Admin (`/admin/login`)
- **Dashboard** — stats en vivo (total repos, destacados, última actualización de CV)
- **CV** — subida de CV en PDF con arrastrar y soltar (validación, progreso, reemplazo)
- **Proyectos** — lista de repositorios de GitHub, marcar como destacado/ocultar, sincronizar
- **Perfil** — subir y actualizar foto de perfil (JPG/PNG, máx 5MB)

## 🛠️ Stack

| Tecnología | Uso |
|---|---|
| **Next.js 16** (App Router) | Framework, SSR/SSG, API Routes |
| **Tailwind CSS v4** | Estilos utilitarios + tema Developer Noir |
| **Supabase** | Autenticación, Storage (CV, fotos), Base de datos |
| **Framer Motion** | Animaciones de entrada, transiciones, stagger |
| **TypeScript** | Tipado completo |
| **GitHub API** | Repositorios en tiempo real |

## 🚀 Inicio rápido

```bash
git clone https://github.com/Ramiro2023r/Ramiro_Huaman_Acosta_Porfolio.git
cd Ramiro_Huaman_Acosta_Porfolio
npm install
```

### Variables de entorno

Copia `env.download` a `.env.local` y completa:

```env
# GitHub
GITHUB_USERNAME=Ramiro2023r
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJ...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJ...

# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Desarrollo

```bash
npm run dev        # next dev
npm run build      # next build
npm run typecheck  # tsc --noEmit
```

## 📁 Estructura

```
src/
├── app/
│   ├── admin/          # Panel admin (login, CV, proyectos, perfil)
│   ├── api/            # API Routes (cv, github, profile)
│   ├── layout.tsx      # Layout root con SEO completo
│   └── page.tsx        # Landing page
├── components/
│   ├── admin/          # CVUploader, ProjectManager, ProfilePhotoUploader
│   ├── sections/       # Hero, About, Skills, Projects, Contact, Footer
│   └── ui/             # GlowButton, ProjectCard, SkillBadge
├── lib/
│   ├── github.ts       # Cliente GitHub API
│   └── supabase.ts     # Clientes Supabase (server + client)
├── types/
│   └── index.ts        # Interfaces compartidas
└── proxy.ts            # Proxy de autenticación (middleware)
```

## 🌐 Despliegue

```bash
vercel --prod
```

Asegúrate de configurar las variables de entorno en el dashboard de Vercel.

## 📄 Licencia

MIT
