# PROMPTS POR FASE — Portafolio Next.js
> Copia y pega cada prompt en Google Antigravity o OpenCode
> Ejecutar en orden. Esperar que cada fase termine antes de la siguiente.

---

## ═══════════════════════════════════
## FASE 1 — SETUP DEL PROYECTO
## ═══════════════════════════════════

### Prompt 1.1 — Inicialización

```
Lee el archivo AGENTS.md completo antes de comenzar.

Inicializa el proyecto Next.js con este comando exacto:
npx create-next-app@latest portfolio --typescript --tailwind --eslint --app --src-dir=no --import-alias="@/*"

Luego instala estas dependencias:
npm install framer-motion @supabase/supabase-js @supabase/ssr lucide-react clsx tailwind-merge

Crea la estructura de carpetas exacta definida en AGENTS.md:
- app/admin/login/
- app/api/github/
- app/api/cv/
- components/sections/
- components/ui/
- components/admin/
- lib/
- types/
- public/

Crea el archivo .env.example con todas las variables definidas en AGENTS.md.
Crea el archivo .env.local con valores placeholder para desarrollo.
```

---

### Prompt 1.2 — Configuración base

```
Lee AGENTS.md sección "SISTEMA DE DISEÑO".

Configura tailwind.config.ts para incluir:
- Las fuentes Syne, DM Sans, JetBrains Mono como variables CSS
- Colores custom que mapeen a las CSS variables del diseño
- Plugin typography si es necesario

Configura app/layout.tsx:
- Importar las 3 fuentes de Google Fonts (Syne, DM Sans, JetBrains Mono)
- Aplicar las fuentes como variables CSS globales
- Metadata completa (title, description, openGraph, twitter)
- Background color --bg-primary por defecto

Crea app/globals.css con:
- Todas las CSS variables del sistema de diseño "Developer Noir" del AGENTS.md
- Reset base
- Clase .text-gradient para el efecto gradiente en texto
- Clase .glass-card para el efecto glassmorphism
- Clase .glow-cyan para el efecto de glow
- Scrollbar personalizado (dark, thin)

Crea types/index.ts con estas interfaces:
- GitHubRepo (id, name, description, language, stars, forks, url, updatedAt, topics)
- Skill (name, icon, level, category)
- AdminCV (url, uploadedAt, filename)
- ProjectOverride (repoId, featured, hidden)
```

---

## ═══════════════════════════════════
## FASE 2 — FRONTEND (SECCIONES PÚBLICAS)
## ═══════════════════════════════════

### Prompt 2.1 — Hero Section

```
Lee AGENTS.md secciones "SISTEMA DE DISEÑO" y "Hero".

Crea components/sections/Hero.tsx:

DISEÑO REQUERIDO:
- Fondo: dos orbes de gradiente difusos (cyan top-right, purple bottom-left) sobre fondo --bg-primary
- Textura noise: SVG inline como pseudo-elemento sobre el fondo
- Layout centrado verticalmente, mínimo 100vh

CONTENIDO:
- Badge superior: "Disponible para proyectos" con punto verde pulsante
- Nombre completo: fuente Syne 800, tamaño 4xl-7xl responsive, gradiente CSS de --accent-cyan a --accent-purple
- Typewriter: array de strings ["Backend Developer", "API Architect", "Node.js Expert"] que rotan con animación de escritura (usar useState + useEffect, sin librería externa)
- Descripción: 2 líneas, fuente DM Sans, color --text-muted
- Botones: "Ver Proyectos" (scroll suave a #projects) y "Descargar CV" (href a /api/cv)

ANIMACIONES con Framer Motion:
- Entrada escalonada (stagger): badge → nombre → typewriter → descripción → botones
- Cada elemento: fade in + translateY de 20px, duration 0.6s

Crea el componente GlowButton en components/ui/GlowButton.tsx:
- Variante "primary": gradiente cyan→purple, texto blanco
- Variante "outline": borde gradiente, fondo transparente, texto cyan
- Hover: escala 1.02 + intensidad glow aumenta
```

---

### Prompt 2.2 — About + Skills

```
Lee AGENTS.md sección "Skills" y "Sobre Mí".

Crea components/sections/About.tsx:
- Layout two-column en desktop, stack en mobile
- Izquierda: imagen placeholder circular (200px) con borde de 2px gradiente cyan→purple
- Derecha: título "Sobre Mí" + párrafo de texto + 3 stat-cards (Años exp, Proyectos, Tecnologías)
- Stat-cards: glass-card, número grande en --accent-cyan, label en --text-muted
- Animación: slide in desde izquierda/derecha al entrar en viewport (useInView de Framer Motion)

Crea components/ui/SkillBadge.tsx:
- Props: name, icon (string emoji o nombre lucide), level (1-5), category
- Diseño: glass-card pequeño, ícono + nombre + barra de progreso animada
- Barra: color según level (1-2 muted, 3-4 cyan, 5 gradiente)

Crea components/sections/Skills.tsx:
- Título de sección con línea decorativa al lado
- Tabs para filtrar por categoría: Backend, Frontend, DevOps, Databases
- Tab activo: background --accent-cyan, texto negro
- Grid de SkillBadge (4 columnas desktop, 2 mobile)
- Skills hardcodeados en el componente (Node.js, Python, PostgreSQL, Docker, etc.)
- Animación stagger de entrada: los badges aparecen uno por uno con delay de 0.05s cada uno
```

---

### Prompt 2.3 — Projects Section

```
Lee AGENTS.md secciones "Proyectos" y "GitHub API".

Crea components/ui/ProjectCard.tsx:
- Props: repo (GitHubRepo), featured?: boolean
- Diseño glass-card con hover glow
- Header: nombre del repo (Syne font) + badge de lenguaje (color según lenguaje)
- Body: descripción truncada a 2 líneas
- Footer: stats (⭐ stars, 🍴 forks) + botón "Ver en GitHub" con ícono ExternalLink
- Hover: border cambia a --accent-cyan, box-shadow glow
- Si featured: badge "Destacado" con gradiente en top-right corner

Crea components/sections/Projects.tsx:
- Estado: repos (GitHubRepo[]), loading, error, filtroLenguaje
- useEffect: fetch a /api/github al montar
- Loading: grid de 6 skeleton cards animados (pulse animation)
- Error: mensaje con retry button
- Filtros: lista de lenguajes únicos de los repos como pills seleccionables
- Grid: 3 columnas desktop, 2 tablet, 1 mobile
- Animación: stagger de cards al cargar

El componente debe tener ID "projects" para el scroll desde el Hero.
```

---

### Prompt 2.4 — Contact + Footer + Page Principal

```
Crea components/sections/Contact.tsx:
- Título + subtítulo
- Email clickeable que copia al portapapeles (con feedback visual "¡Copiado!")
- Grid de social links: GitHub, LinkedIn (glass-cards con ícono lucide)
- Formulario básico: name, email, textarea mensaje
- Botón submit con estado loading
- Sin backend real — solo console.log por ahora (indicar con comentario TODO)

Crea components/sections/Footer.tsx:
- Minimal: nombre + año + "Hecho con Next.js"
- Links rápidos a secciones
- Línea superior con gradiente

Actualiza app/page.tsx:
- Importar todos los componentes de sections en orden
- Agregar nav sticky: logo/nombre izquierda, links derecha (Sobre Mí, Skills, Proyectos, Contacto)
- Nav: glassmorphism al hacer scroll (backdrop-blur + border bottom)
- Smooth scroll behavior en globals.css
- Secciones en orden: Hero, About, Skills, Projects, Contact, Footer
```

---

## ═══════════════════════════════════
## FASE 3 — GITHUB API
## ═══════════════════════════════════

### Prompt 3.1 — GitHub API Route

```
Lee AGENTS.md secciones "GitHub integration" y "REGLAS DE SEGURIDAD".

Crea lib/github.ts:
- Función fetchGitHubRepos(username: string): Promise<GitHubRepo[]>
- Usa fetch con headers Authorization si GITHUB_TOKEN existe en env
- Endpoint: https://api.github.com/users/{username}/repos?sort=updated&per_page=30&type=public
- Mapear respuesta de GitHub al tipo GitHubRepo definido en types/index.ts
- Filtrar: excluir repos forked (fork: true), excluir repos sin descripción
- Ordenar por updatedAt descendente

Crea app/api/github/route.ts:
- GET handler
- Llama a fetchGitHubRepos con GITHUB_USERNAME del env
- Cache: { next: { revalidate: 3600 } } — solo refresca cada hora
- Respuesta: { repos: GitHubRepo[], total: number, cachedAt: string }
- Error handling: si GitHub falla, devolver { error: string, repos: [] }
- Header CORS solo para tu dominio

Crea app/api/github/refresh/route.ts:
- POST handler para forzar revalidación del cache
- Requiere header Authorization con ADMIN_SECRET
- Llama revalidatePath('/api/github')
- Solo para uso desde el admin panel
```

---

### Prompt 3.2 — CV API Route

```
Lee AGENTS.md sección "Admin panel" y "REGLAS DE SEGURIDAD".

Configura Supabase Storage:
- Bucket llamado "cv-files" con acceso público para descarga
- Solo archivos PDF permitidos

Crea lib/supabase.ts:
- Cliente para uso en servidor (con service role key)
- Cliente para uso en cliente (con anon key)
- Helper: getCurrentCV() → devuelve URL pública del CV más reciente

Crea app/api/cv/route.ts:
- GET: devuelve URL pública del CV actual desde Supabase Storage
  - Si no hay CV: { url: null, message: "CV no disponible" }
  - Si hay CV: { url: string, filename: string, uploadedAt: string }

- POST: subir nuevo CV (requiere auth de admin)
  - Validar que el body es multipart/form-data
  - Validar que el archivo es PDF (mimetype + extensión)
  - Validar tamaño máximo 10MB
  - Subir a Supabase Storage con nombre estandarizado "cv_latest.pdf"
  - Guardar metadata en tabla "cv_metadata" de Supabase
  - Devolver nueva URL pública
```

---

## ═══════════════════════════════════
## FASE 4 — ADMIN PANEL
## ═══════════════════════════════════

### Prompt 4.1 — Auth y Middleware

```
Lee AGENTS.md sección "PANEL ADMIN" y "REGLAS DE SEGURIDAD".

Configura Supabase Auth:
- Crear tabla en Supabase: profiles (id, email, role)
- Crear usuario admin desde Supabase Dashboard (no en código)

Crea middleware.ts en la raíz:
- Protege todas las rutas /admin/* excepto /admin/login
- Usa @supabase/ssr para verificar sesión
- Si no hay sesión → redirect a /admin/login
- Si hay sesión en /admin/login → redirect a /admin

Crea app/admin/login/page.tsx:
- Diseño dark consistente con el portafolio (no usar el diseño público)
- Form: email + password
- Auth con supabase.auth.signInWithPassword
- Loading state en botón
- Error message si credenciales incorrectas
- "use client" directive

Crea app/admin/layout.tsx:
- Sidebar izquierdo con navegación: Dashboard, CV, Proyectos
- Header con: "Panel Admin" + botón "Cerrar sesión"
- Cerrar sesión: supabase.auth.signOut() + redirect a /admin/login
- Verificar sesión en el layout
```

---

### Prompt 4.2 — Dashboard Admin

```
Lee AGENTS.md sección "PANEL ADMIN".

Crea components/admin/CVUploader.tsx:
- Mostrar CV actual: nombre del archivo + fecha de subida + botón "Descargar actual"
- Zona de drag & drop para nuevo PDF
- Preview del nombre del archivo seleccionado
- Validación client-side: solo PDF, máx 10MB
- Barra de progreso durante upload
- Llamada a POST /api/cv con el archivo
- Mensaje de éxito/error post-upload
- "use client" directive

Crea components/admin/ProjectManager.tsx:
- Fetch repos desde /api/github
- Lista de todos los repos con:
  - Nombre + descripción
  - Toggle "Destacado" (mueve al top del portafolio)
  - Toggle "Ocultar" (no aparece en portafolio)
- Guardar estado en Supabase tabla "project_overrides"
- Botón "Refrescar desde GitHub" → llama a /api/github/refresh
- "use client" directive

Crea app/admin/page.tsx:
- "use server" — verificar sesión server-side
- Layout dos secciones: CVUploader arriba, ProjectManager abajo
- Stats rápidas en cards: total repos, repos destacados, CV actualizado hace X días
```

---

## ═══════════════════════════════════
## FASE 5 — DEPLOY EN VERCEL
## ═══════════════════════════════════

### Prompt 5.1 — Preparación para producción

```
Antes de deployar, hacer estos ajustes:

1. METADATA Y SEO
Actualiza app/layout.tsx con metadata completa:
- title: "Tu Nombre | Backend Developer"
- description: descripción profesional
- openGraph con imagen (crear app/opengraph-image.tsx)
- Twitter card
- robots.txt y sitemap.xml básicos

2. PERFORMANCE
- Agregar loading.tsx en app/ (skeleton de la página)
- Agregar error.tsx en app/
- Verificar que todas las imágenes usen next/image
- Agregar sizes a imágenes para optimización

3. ENVIRONMENT
Verificar que .env.example esté actualizado con TODAS las variables usadas.
Crear vercel.json con:
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next"
}

4. REVISIÓN FINAL
Correr: npm run build
Correr: npm run lint
Correr: npx tsc --noEmit
Corregir TODOS los errores antes de continuar.
```

---

### Prompt 5.2 — Deploy

```
Guía para deploy en Vercel (ejecutar manualmente, no automatizable):

1. GITHUB
- Crear repo en GitHub: portfolio (privado o público)
- git init, git add ., git commit -m "feat: portfolio inicial"
- git remote add origin https://github.com/TU_USUARIO/portfolio.git
- git push -u origin main

2. VERCEL
- Ir a vercel.com → New Project → Import desde GitHub
- Seleccionar repo "portfolio"
- Framework: Next.js (auto-detectado)

3. VARIABLES DE ENTORNO EN VERCEL
Agregar cada variable de .env.local en Vercel Dashboard:
- GITHUB_USERNAME
- GITHUB_TOKEN
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- ADMIN_SECRET
- NEXT_PUBLIC_SITE_URL (la URL de Vercel que te asigna)

4. SUPABASE
En Supabase Dashboard → Authentication → URL Configuration:
- Site URL: tu URL de Vercel
- Redirect URLs: https://tu-dominio.vercel.app/admin

5. DEPLOY
Click en "Deploy" en Vercel
Verificar que el build pase sin errores.
Probar: página pública, admin login, subida de CV, proyectos desde GitHub.

6. DOMINIO CUSTOM (opcional)
Vercel Dashboard → Domains → Add Domain
```

---

## 🐛 TROUBLESHOOTING COMÚN

### Error: "Cannot read properties of undefined (reading 'map')"
```
Verificar que la API route devuelva siempre un array, nunca undefined.
Agregar fallback: const repos = data?.repos ?? []
```

### Error: "Supabase client not initialized"
```
Verificar que las variables NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY
estén definidas en .env.local y en Vercel Dashboard.
```

### Error: GitHub API 403
```
Agregar GITHUB_TOKEN en .env.local.
Sin token: 60 requests/hora. Con token: 5000 requests/hora.
```

### Error: Hydration mismatch
```
El componente usa datos del servidor que difieren del cliente.
Agregar suppressHydrationWarning en el elemento problemático o
usar dynamic import con ssr: false para componentes con window/document.
```

### Admin redirect loop
```
Verificar que middleware.ts esté en la RAÍZ del proyecto, no en /app/
Verificar que el matcher excluya archivos estáticos (_next, favicon, etc.)
```
