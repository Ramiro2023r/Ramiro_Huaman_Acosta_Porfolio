# DESIGN DOCUMENT — Portafolio Profesional
## Ramiro Huaman Acosta · Backend Developer

> **Instrucción al agente:** Lee este documento completo antes de escribir una sola línea de código.
> Contiene el contenido real del portafolio, el sistema de diseño, y las especificaciones exactas de cada sección.
> NO inventar datos. Todo el contenido está aquí.

---

## 1. IDENTIDAD DEL DESARROLLADOR (datos reales del CV)

```yaml
nombre_completo: "Ramiro Huaman Acosta"
titulo_profesional: "Desarrollador Backend Junior"
subtitulo: "Java · Spring Boot · Angular"
ubicacion: "Lima, San Luis · Perú"
telefono: "965167568"
email: "ramirohuamanacosta@gmail.com"
github_username: "Ramiro2023r"
github_url: "https://github.com/Ramiro2023r"
linkedin_url: "https://www.linkedin.com/in/ramiro-huaman-acosta/"
idiomas: ["Español (Nativo)", "Inglés (Intermedio)"]
```

---

## 2. SISTEMA DE DISEÑO — "Developer Noir"

### 2.1 Filosofía visual
Dark, sofisticado, moderno. Glassmorphism con acentos de neón controlados.
Tipografía fuerte, animaciones suaves, orientado a reclutadores tech.

### 2.2 Paleta de colores

```css
/* === COLOCAR EN globals.css === */
:root {
  /* Fondos */
  --bg-primary:    #0A0A0F;              /* fondo base de toda la app */
  --bg-secondary:  #111118;              /* cards, secciones alternadas */
  --bg-glass:      rgba(255,255,255,0.04); /* glassmorphism */

  /* Acentos */
  --accent-cyan:   #00D4FF;             /* principal — links, CTAs, highlights */
  --accent-purple: #7B2FBE;             /* secundario — gradientes, hover */
  --accent-orange: #FF6B35;             /* terciario — badges de lenguaje */

  /* Texto */
  --text-primary:  #E8E8F0;             /* texto principal */
  --text-muted:    #6B7280;             /* texto secundario, placeholders */

  /* Bordes */
  --border-glass:  rgba(255,255,255,0.08);
  --border-cyan:   rgba(0,212,255,0.30);

  /* Efectos */
  --glow-cyan:     0 0 40px rgba(0,212,255,0.15);
  --glow-hover:    0 0 60px rgba(0,212,255,0.25);
}
```

### 2.3 Tipografía

| Uso | Fuente | Peso | Ejemplo |
|-----|--------|------|---------|
| Nombre / Hero | Syne | 800 | "Ramiro Huaman Acosta" |
| Títulos sección | Syne | 700 | "Proyectos", "Skills" |
| Subtítulos | Syne | 600 | "Backend Developer" |
| Cuerpo / UI | DM Sans | 400/500 | párrafos, nav, labels |
| Código / Stats | JetBrains Mono | 400 | "⭐ 42 · 🍴 8" |

```html
<!-- Importar en layout.tsx head -->
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
```

### 2.4 Clases CSS obligatorias

```css
/* En globals.css — usar estas clases en componentes */

.text-gradient {
  background: linear-gradient(135deg, #00D4FF, #7B2FBE);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.glass-card {
  background: var(--bg-glass);
  border: 1px solid var(--border-glass);
  border-radius: 12px;
  backdrop-filter: blur(8px);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.glass-card:hover {
  border-color: var(--border-cyan);
  box-shadow: var(--glow-hover);
}

.glow-btn {
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-purple));
  color: #000;
  font-weight: 600;
  border-radius: 8px;
  padding: 12px 24px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.glow-btn:hover {
  transform: scale(1.03);
  box-shadow: var(--glow-hover);
}

.outline-btn {
  background: transparent;
  color: var(--accent-cyan);
  border: 1px solid var(--border-cyan);
  border-radius: 8px;
  padding: 11px 24px;
  font-weight: 500;
  transition: background 0.2s ease;
}

.outline-btn:hover {
  background: rgba(0, 212, 255, 0.08);
}

/* Scrollbar personalizado */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-primary); }
::-webkit-scrollbar-thumb { background: var(--border-glass); border-radius: 3px; }
```

### 2.5 Efectos visuales del Hero

```css
/* Orbes de fondo — colocar como elementos absolutos en el Hero */
.orb-cyan {
  position: absolute;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%);
  border-radius: 50%;
  top: -100px;
  right: -100px;
  pointer-events: none;
  animation: pulse-orb 6s ease-in-out infinite;
}

.orb-purple {
  position: absolute;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(123,47,190,0.10) 0%, transparent 70%);
  border-radius: 50%;
  bottom: -150px;
  left: -50px;
  pointer-events: none;
  animation: pulse-orb 8s ease-in-out infinite reverse;
}

@keyframes pulse-orb {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.7; }
}
```

---

## 3. NAVEGACIÓN (Nav sticky)

```typescript
// Componente Nav — glassmorphism al hacer scroll
// Estado: scrolled (boolean) via useScrollY

const navItems = [
  { label: "Sobre Mí",  href: "#about"    },
  { label: "Skills",    href: "#skills"   },
  { label: "Proyectos", href: "#projects" },
  { label: "Contacto",  href: "#contact"  },
];

// Diseño:
// - Logo izquierda: "RH." en Syne 700, color --accent-cyan
// - Links derecha: DM Sans 400, color --text-muted, hover --accent-cyan
// - Al hacer scroll: backdrop-blur(12px) + border-bottom 1px var(--border-glass)
// - Transición: opacity + backdrop-blur suave en 0.3s
// - Mobile: hamburger menu con drawer animado desde arriba
```

---

## 4. SECCIÓN HERO

```typescript
// ============ CONTENIDO REAL — NO MODIFICAR ============

const heroData = {
  badge:       "Disponible para oportunidades",
  nombre:      "Ramiro Huaman\nAcosta",         // salto de línea en el nombre
  typewriter:  [
    "Backend Developer",
    "Java & Spring Boot",
    "Microservices Architect",
    "API REST Builder",
  ],
  descripcion: "Desarrollador backend especializado en Java y Spring Boot. Construyo APIs REST sólidas, sistemas de facturación electrónica y plataformas con arquitectura de microservicios.",
  cta_primary:   { label: "Ver Proyectos",  href: "#projects" },
  cta_secondary: { label: "Descargar CV",   href: "/api/cv"   },
};

// ============ ESPECIFICACIÓN DE DISEÑO ============

// BADGE superior:
//   - Punto verde pulsante (#22c55e) + texto "Disponible para oportunidades"
//   - Border: 1px solid rgba(0,212,255,0.25)
//   - Background: rgba(0,212,255,0.06)
//   - Border-radius: 20px (pill)
//   - Animación: fade in primero, point con @keyframes ping

// NOMBRE:
//   - Fuente: Syne 800
//   - Tamaño: text-5xl (mobile) → text-7xl (desktop)
//   - Efecto: .text-gradient (gradiente de cyan a purple)
//   - El "\n" del nombre crea salto visual entre "Ramiro Huaman" y "Acosta"

// TYPEWRITER:
//   - Implementar con useState + useEffect
//   - Velocidad: 80ms por caracter al escribir, 40ms al borrar
//   - Pausa: 2000ms antes de borrar
//   - Cursor: barra vertical cyan que parpadea con CSS animation
//   - Color texto typewriter: var(--accent-cyan), fuente JetBrains Mono

// ANIMACIÓN ENTRADA (Framer Motion):
//   - Variante "container" con staggerChildren: 0.15
//   - Cada hijo: { opacity: 0, y: 20 } → { opacity: 1, y: 0 }
//   - duration: 0.6s, ease: "easeOut"
//   - Orden: badge → nombre → typewriter → descripción → botones

// FONDO:
//   - Base: var(--bg-primary)
//   - Orbes: .orb-cyan (top right) + .orb-purple (bottom left)
//   - Overlay: noise texture muy sutil (SVG inline como data URI)
//   - min-height: 100vh, flex center
```

---

## 5. SECCIÓN SOBRE MÍ (id="about")

```typescript
// ============ CONTENIDO REAL — NO MODIFICAR ============

const aboutData = {
  foto_placeholder: true,   // sin foto real por ahora, usar iniciales "RH"
  perfil: `Desarrollador backend junior especializado en APIs REST y microservicios
con Java y Spring Boot. Durante mi formación en Cibertec egresé en el tercio
superior, construyendo sistemas de facturación electrónica (SUNAT) y plataformas
de ventas con arquitectura de microservicios.

Actualmente cursando Ingeniería de Sistemas en UPC y el programa Oracle ONE
(Alura Latam). Combino mi formación técnica con trabajo simultáneo, lo que
prueba mi disciplina y capacidad de gestión.`,

  stats: [
    { valor: "2+",  label: "Años formación"  },
    { valor: "4+",  label: "Proyectos"        },
    { valor: "12+", label: "Tecnologías"      },
  ],

  educacion: [
    {
      institucion: "Universidad Peruana de Ciencias Aplicadas (UPC)",
      carrera: "Ingeniería de Sistemas",
      periodo: "2025 – Actualidad",
      tipo: "universidad",
    },
    {
      institucion: "Instituto Superior Tecnológico Cibertec",
      carrera: "Computación e Informática",
      periodo: "2022 – 2024",
      nota: "Egresado · Tercio Superior",
      tipo: "instituto",
    },
    {
      institucion: "Oracle ONE — Alura Latam",
      carrera: "Backend Developer con Java y Spring Boot",
      periodo: "2025 – 2026",
      tipo: "certificacion",
    },
  ],
};

// ============ ESPECIFICACIÓN DE DISEÑO ============

// LAYOUT: dos columnas en desktop, stack en mobile
// Columna izquierda (40%): avatar + stats
// Columna derecha (60%): título + párrafo + educación

// AVATAR:
//   - Círculo 160px con iniciales "RH" en Syne 800, color --accent-cyan
//   - Fondo: rgba(0,212,255,0.08)
//   - Border: 2px solid var(--accent-cyan)
//   - Cuando haya foto real: reemplazar con <Image> next/image

// STAT CARDS: 3 cards inline debajo del avatar
//   - Número: Syne 700 24px, color --accent-cyan
//   - Label: DM Sans 12px, color --text-muted
//   - Glass card pequeño, sin hover effect

// EDUCACIÓN: timeline vertical izquierda
//   - Línea vertical: 1px solid var(--border-glass)
//   - Punto: 8px circle color según tipo (universidad=cyan, instituto=purple, certificacion=orange)
//   - Institución: Syne 600 14px, color --text-primary
//   - Carrera: DM Sans 13px, color --text-muted
//   - Período: JetBrains Mono 11px, color --text-muted
//   - Nota especial (Tercio Superior): badge pequeño con accent-orange

// ANIMACIÓN: slide in desde lados al entrar en viewport
//   - Columna izquierda: x: -40 → 0
//   - Columna derecha: x: 40 → 0
//   - trigger: useInView con once: true, margin: "-100px"
```

---

## 6. SECCIÓN SKILLS (id="skills")

```typescript
// ============ CONTENIDO REAL — NO MODIFICAR ============

const skillsData = {
  Backend: [
    { nombre: "Java",            nivel: 4, icono: "☕" },
    { nombre: "Spring Boot",     nivel: 4, icono: "🍃" },
    { nombre: "Spring Security", nivel: 3, icono: "🔐" },
    { nombre: "JPA / Hibernate", nivel: 3, icono: "🗄️" },
    { nombre: "JDBC",            nivel: 3, icono: "🔌" },
    { nombre: "PHP",             nivel: 2, icono: "🐘" },
  ],
  Frontend: [
    { nombre: "Angular",     nivel: 3, icono: "🅰" },
    { nombre: "React",       nivel: 2, icono: "⚛" },
    { nombre: "JavaScript",  nivel: 3, icono: "🟨" },
    { nombre: "HTML / CSS",  nivel: 3, icono: "🎨" },
    { nombre: "Bootstrap",   nivel: 3, icono: "🅱" },
  ],
  "Bases de Datos": [
    { nombre: "MySQL",       nivel: 4, icono: "🐬" },
    { nombre: "PostgreSQL",  nivel: 3, icono: "🐘" },
    { nombre: "SQL Server",  nivel: 2, icono: "🪟" },
  ],
  Herramientas: [
    { nombre: "Git",          nivel: 4, icono: "📦" },
    { nombre: "Postman",      nivel: 4, icono: "📮" },
    { nombre: "IntelliJ IDEA",nivel: 4, icono: "💡" },
    { nombre: "Maven",        nivel: 3, icono: "🔨" },
    { nombre: "FeignClient",  nivel: 3, icono: "🔗" },
    { nombre: "AWS / Azure",  nivel: 2, icono: "☁" },
  ],
};

// nivel: 1-5 (5 = experto, 4 = avanzado, 3 = intermedio, 2 = básico, 1 = nociones)

// ============ ESPECIFICACIÓN DE DISEÑO ============

// TABS de categoría (Backend / Frontend / Bases de Datos / Herramientas):
//   - Tab activo: background --accent-cyan, texto #000, border-radius 8px
//   - Tab inactivo: texto --text-muted, hover texto --text-primary
//   - Transición: animated underline o background slide
//   - Framer Motion: AnimatePresence para cambio de tab

// SKILL BADGE (componente reutilizable):
//   - Glass card compacto: padding 12px 16px
//   - Ícono emoji (24px) + nombre DM Sans 500 13px
//   - Barra de nivel: altura 3px, border-radius 2px
//     - Fondo: rgba(255,255,255,0.06)
//     - Fill: gradiente según nivel
//       nivel 1-2: #6B7280 (gris)
//       nivel 3:   var(--accent-cyan) 60%
//       nivel 4:   linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))
//       nivel 5:   full gradiente cyan→purple con glow
//   - Barra animada: width 0% → nivel*20% al entrar en viewport

// GRID: 4 columnas desktop, 3 tablet, 2 mobile
// ANIMACIÓN: stagger 0.04s por badge
```

---

## 7. SECCIÓN PROYECTOS (id="projects")

### 7.1 Proyectos del CV (hardcodeados / destacados)

```typescript
// ============ CONTENIDO REAL — NO MODIFICAR ============

const cvProjects = [
  {
    id: "sales-platform",
    nombre: "Sistema de Ventas · Microservicios",
    periodo: "Sep 2024 – Oct 2024",
    descripcion: "Plataforma de ventas para productos tangibles con arquitectura de microservicios. Comunicación entre servicios via FeignClient, base de datos MySQL, desarrollo fullstack con Java Spring Boot y Angular.",
    tecnologias: ["Java", "Spring Boot", "Angular", "FeignClient", "MySQL"],
    tipo: "featured",  // aparece primero, con badge "Destacado"
  },
  {
    id: "sunat-billing",
    nombre: "Sistema de Facturación SUNAT",
    periodo: "Sep 2024 – Oct 2024",
    descripcion: "Sistema de generación y validación de comprobantes electrónicos en formato XML según normativa SUNAT. Backend PHP con librería Greenter, interfaz web responsive.",
    tecnologias: ["PHP", "Greenter", "XML", "HTML", "CSS", "JavaScript"],
    tipo: "featured",
  },
];
```

### 7.2 Proyectos de GitHub (dinámicos)

```typescript
// GitHub username real: "Ramiro2023r"
// Endpoint: GET https://api.github.com/users/Ramiro2023r/repos?sort=updated&per_page=30

// FILTROS a aplicar en la API route:
//   - Excluir repos: fork === true
//   - Excluir repos sin descripción (description === null)
//   - Si hay pocos repos públicos: mostrar todos sin filtrar descripción
//   - Ordenar: por updated_at descendente

// CAMPOS a mostrar en la Project Card:
//   - name: nombre del repo (formatear: guiones → espacios, capitalizar)
//   - description: descripción del repo
//   - language: badge de lenguaje con color
//   - stargazers_count: número de estrellas
//   - forks_count: número de forks
//   - html_url: link al repo
//   - updated_at: "Actualizado hace X días/meses"
```

### 7.3 Diseño de Project Card

```typescript
// PROJECT CARD COMPONENT:

// LAYOUT:
//   - glass-card con min-height 200px
//   - Header: nombre (Syne 600 15px) + badge lenguaje (top right)
//   - Body: descripción truncada (2 líneas, line-clamp-2)
//   - Tech pills (solo para cvProjects): array de tecnologías como badges pequeños
//   - Footer: stats (⭐ N · 🍴 N) + botón "Ver repo" con ícono ExternalLink
//   - Si es cvProject: badge "Destacado" en esquina superior derecha con gradiente

// BADGE DE LENGUAJE (colores por lenguaje):
const languageColors = {
  Java:       { bg: "rgba(255,107,53,0.12)", border: "rgba(255,107,53,0.25)", text: "#FF6B35" },
  TypeScript: { bg: "rgba(0,212,255,0.12)",  border: "rgba(0,212,255,0.25)",  text: "#00D4FF" },
  JavaScript: { bg: "rgba(255,213,0,0.12)",  border: "rgba(255,213,0,0.25)",  text: "#FFD500" },
  Python:     { bg: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.25)", text: "#3B82F6" },
  PHP:        { bg: "rgba(139,92,246,0.12)", border: "rgba(139,92,246,0.25)", text: "#8B5CF6" },
  default:    { bg: "rgba(107,114,128,0.12)",border: "rgba(107,114,128,0.25)",text: "#6B7280" },
};

// FILTROS de lenguaje (tabs/pills encima del grid):
//   - "Todos" + lenguajes únicos de los repos
//   - Al filtrar: AnimatePresence + layout animation de Framer Motion

// GRID: 3 columnas desktop, 2 tablet, 1 mobile
// LOADING STATE: 6 skeleton cards con pulse animation

// ORDEN DE DISPLAY:
//   1. Primero: cvProjects (2 proyectos del CV, con badge "Destacado")
//   2. Luego: repos de GitHub ordenados por fecha
```

---

## 8. SECCIÓN CONTACTO (id="contact")

```typescript
// ============ CONTENIDO REAL — NO MODIFICAR ============

const contactData = {
  titulo: "¿Hablamos?",
  subtitulo: "Estoy disponible para oportunidades laborales, proyectos freelance o simplemente para conectar.",
  email: "ramirohuamanacosta@gmail.com",
  sociales: [
    {
      label: "GitHub",
      url: "https://github.com/Ramiro2023r",
      icono: "github",
      descripcion: "Ver mis proyectos",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ramiro-huaman-acosta/",
      icono: "linkedin",
      descripcion: "Conectar profesionalmente",
    },
  ],
};

// ============ ESPECIFICACIÓN DE DISEÑO ============

// LAYOUT: centrado, max-width 600px
// Título: Syne 700 36px, gradiente
// Subtítulo: DM Sans 400 16px, color --text-muted

// EMAIL COPIABLE:
//   - Display: "ramirohuamanacosta@gmail.com" en JetBrains Mono
//   - Botón con ícono Copy a la derecha
//   - onClick: navigator.clipboard.writeText()
//   - Feedback: cambiar ícono a Check verde por 2 segundos
//   - Fondo: glass-card clickeable

// SOCIAL CARDS: 2 cards en fila
//   - Glass card con ícono grande + label + descripción
//   - Hover: border --accent-cyan + glow
//   - Link externo: target="_blank" rel="noopener noreferrer"

// FORMULARIO DE CONTACTO (opcional, bonus):
//   - Campos: Nombre, Email, Mensaje
//   - Submit: TODO — integrar con Resend o EmailJS en el futuro
//   - Por ahora: console.log + mensaje "¡Gracias! Te responderé pronto"
```

---

## 9. FOOTER

```typescript
const footerData = {
  texto: "Hecho con Next.js · Ramiro Huaman Acosta · 2025",
  links: [
    { label: "GitHub",   href: "https://github.com/Ramiro2023r"                          },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ramiro-huaman-acosta/"        },
    { label: "Email",    href: "mailto:ramirohuamanacosta@gmail.com"                      },
  ],
};

// DISEÑO:
//   - Minimal: una sola línea con el texto + links
//   - Border-top: 1px gradiente linear de --accent-cyan a --accent-purple (transparent)
//   - Fondo: var(--bg-secondary)
//   - Texto: DM Sans 13px, color --text-muted
```

---

## 10. ADMIN PANEL

### 10.1 Login (`/admin/login`)

```typescript
// DISEÑO dark consistente (NO usar estilos del portafolio público)
// Centrado en pantalla, max-width 400px
// Logo "RH." en Syne 700 + título "Panel Admin"
// Form: email (type="email") + password (type="password")
// Botón: .glow-btn "Ingresar"
// Error: mensaje en rojo bajo el form
// Auth: supabase.auth.signInWithPassword({ email, password })
// Redirect si sesión activa: → /admin
```

### 10.2 Dashboard (`/admin`)

```typescript
// SIDEBAR izquierdo (240px):
//   - Logo "RH." + texto "Panel Admin"
//   - Nav items: Dashboard, CV, Proyectos
//   - Bottom: nombre del admin + botón "Cerrar sesión"

// SECCIÓN CV:
//   - Mostrar CV actual: nombre, fecha de subida, tamaño
//   - Botón "Descargar CV actual"
//   - Zona drag & drop para nuevo PDF
//   - Validación: solo PDF, max 10MB
//   - Upload progress bar
//   - Supabase Storage: bucket "cv-files", archivo "cv_latest.pdf"

// SECCIÓN PROYECTOS:
//   - Lista de repos desde /api/github
//   - Toggle "Destacado" → guarda en tabla "project_overrides"
//   - Toggle "Ocultar" → el repo no aparece en el portafolio
//   - Botón "Sincronizar GitHub" → llama a /api/github/refresh

// SECCIÓN INFO (bonus futuro):
//   - Editar texto del "Sobre Mí" sin tocar código
```

---

## 11. API ROUTES

### `/api/github` (GET)
```typescript
// - Fetch: https://api.github.com/users/Ramiro2023r/repos?sort=updated&per_page=30
// - Cache: next: { revalidate: 3600 } (1 hora)
// - Auth header: Bearer ${process.env.GITHUB_TOKEN} si existe
// - Filtrar: excluir forks, mapear a tipo GitHubRepo
// - Devolver: { repos: GitHubRepo[], total: number, cachedAt: string }
```

### `/api/cv` (GET + POST)
```typescript
// GET:
//   - Buscar en Supabase Storage: bucket "cv-files" archivo "cv_latest.pdf"
//   - Devolver URL pública firmada (1 hora de validez)
//   - Si no existe: { url: null }

// POST (requiere sesión admin):
//   - Recibir multipart/form-data con el PDF
//   - Validar: mimetype === "application/pdf" y tamaño < 10MB
//   - Subir a Supabase Storage como "cv_latest.pdf" (sobreescribe)
//   - Registrar en tabla "cv_uploads": { filename, size, uploaded_at, uploaded_by }
//   - Devolver nueva URL pública
```

---

## 12. TYPES (types/index.ts)

```typescript
export interface GitHubRepo {
  id: number;
  name: string;
  nameFormatted: string;   // name con guiones → espacios, capitalizado
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
  topics: string[];
  isFork: boolean;
}

export interface CVProject {
  id: string;
  nombre: string;
  periodo: string;
  descripcion: string;
  tecnologias: string[];
  tipo: "featured" | "normal";
}

export interface Skill {
  nombre: string;
  nivel: 1 | 2 | 3 | 4 | 5;
  icono: string;
  categoria: "Backend" | "Frontend" | "Bases de Datos" | "Herramientas";
}

export interface ProjectOverride {
  repoId: number;
  featured: boolean;
  hidden: boolean;
}

export interface CVMeta {
  url: string | null;
  filename: string;
  uploadedAt: string;
  sizeMB: number;
}
```

---

## 13. VARIABLES DE ENTORNO

```bash
# .env.local — NO commitear al repositorio

# GitHub
GITHUB_USERNAME=Ramiro2023r
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx   # opcional, para más rate limit

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Admin
ADMIN_SECRET=clave_muy_larga_y_segura_para_revalidar_cache

# App
NEXT_PUBLIC_SITE_URL=https://ramiro.vercel.app
NEXT_PUBLIC_OWNER_NAME=Ramiro Huaman Acosta
NEXT_PUBLIC_OWNER_TITLE=Desarrollador Backend Junior
```

---

## 14. ESTRUCTURA DE ARCHIVOS FINAL

```
portfolio/
├── app/
│   ├── globals.css             ← TODA la CSS del diseño (variables, clases)
│   ├── layout.tsx              ← fuentes + metadata + dark bg
│   ├── page.tsx                ← landing: Nav + Hero + About + Skills + Projects + Contact + Footer
│   ├── loading.tsx             ← skeleton animado
│   ├── error.tsx               ← pantalla de error
│   ├── admin/
│   │   ├── layout.tsx          ← sidebar + header admin (protegido)
│   │   ├── page.tsx            ← dashboard admin
│   │   └── login/page.tsx      ← login form
│   └── api/
│       ├── github/route.ts     ← proxy GitHub API con cache
│       └── cv/route.ts         ← GET url / POST upload
├── components/
│   ├── sections/
│   │   ├── Hero.tsx            ← typewriter + orbes + CTAs
│   │   ├── About.tsx           ← avatar + stats + educacion timeline
│   │   ├── Skills.tsx          ← tabs + skill badges
│   │   ├── Projects.tsx        ← grid con filtros + skeleton
│   │   ├── Contact.tsx         ← email copiable + socials
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── GlowButton.tsx      ← variante primary / outline
│   │   ├── ProjectCard.tsx     ← card proyecto (CV + GitHub)
│   │   ├── SkillBadge.tsx      ← badge con barra de nivel
│   │   ├── Typewriter.tsx      ← efecto máquina de escribir
│   │   └── SectionTitle.tsx    ← título de sección con línea decorativa
│   ├── admin/
│   │   ├── CVUploader.tsx
│   │   └── ProjectManager.tsx
│   └── Nav.tsx                 ← nav sticky glassmorphism
├── lib/
│   ├── github.ts               ← fetch + mapeo de repos
│   ├── supabase.ts             ← clientes server + client
│   └── utils.ts                ← cn(), formatDate(), formatRepoName()
├── types/index.ts
├── middleware.ts               ← protección /admin/*
├── AGENTS.md                   ← contexto para el agente
├── DESIGN_DOCUMENT.md          ← este archivo
└── .env.example
```

---

## 15. METADATA Y SEO (layout.tsx)

```typescript
export const metadata: Metadata = {
  title: "Ramiro Huaman Acosta | Backend Developer",
  description: "Desarrollador Backend Junior especializado en Java, Spring Boot y microservicios. Lima, Perú.",
  keywords: ["Backend Developer", "Java", "Spring Boot", "Lima", "Peru", "Developer"],
  authors: [{ name: "Ramiro Huaman Acosta" }],
  openGraph: {
    title: "Ramiro Huaman Acosta | Backend Developer",
    description: "Java · Spring Boot · Microservicios · APIs REST",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramiro Huaman Acosta | Backend Developer",
  },
};
```

---

## 16. CHECKLIST DE CALIDAD (antes de deploy)

```
UI / Diseño
[ ] Dark mode correcto en todos los componentes
[ ] Responsive: 375px (mobile) · 768px (tablet) · 1440px (desktop)
[ ] Animaciones sin jank (performance > 60fps)
[ ] Typewriter funciona sin errores en refresh
[ ] Botón "Descargar CV" descarga el PDF real de Supabase
[ ] Email copiable funciona y muestra feedback

Funcionalidad
[ ] GitHub API devuelve repos reales de Ramiro2023r
[ ] Filtros de lenguaje funcionan correctamente
[ ] Admin login protegido, redirige si no hay sesión
[ ] Upload de CV valida tipo y tamaño
[ ] CV descargable desde la landing

Técnico
[ ] npm run build sin errores
[ ] npx tsc --noEmit sin errores de tipos
[ ] npm run lint sin warnings
[ ] .env.example actualizado con todas las variables
[ ] No hay console.error en runtime
[ ] Lighthouse Score > 90 en Performance y Accesibilidad
```

---

*Documento generado para el portafolio de Ramiro Huaman Acosta.*
*Stack: Next.js 14 · Tailwind CSS · Framer Motion · Supabase · GitHub API · Vercel*
