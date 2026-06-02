# PRD — Portafolio Profesional (Next.js + Admin + GitHub API)

## 1. Visión del producto
Crear un portafolio web profesional para desarrollador backend que muestre proyectos desde GitHub, permita gestionar CV desde un panel admin y presente experiencia de forma moderna.

## 2. Objetivo
- Mostrar proyectos reales automáticamente desde GitHub
- Permitir actualización de CV sin tocar código
- Mejorar la empleabilidad del desarrollador

## 3. Usuario objetivo
- Reclutadores
- Empresas de software
- Clientes potenciales
- El propio desarrollador (admin)

## 4. Alcance

### Incluye:
- Portafolio público
- Panel admin
- Integración GitHub API
- Gestión de CV en PDF
- Diseño responsive

### No incluye:
- Blog
- Sistema de pagos
- Multiusuario

## 5. Arquitectura
- Next.js (frontend + API routes)
- GitHub API (repositorios)
- Supabase (auth + storage)
- Vercel (deploy)

## 6. Funcionalidades

### 6.1 Portafolio público
- Hero con nombre y CTA
- Sobre mí
- Skills
- Proyectos dinámicos desde GitHub
- CV descargable
- Contacto

### 6.2 Proyectos
- Listado automático desde GitHub
- Cards con diseño moderno
- Filtros por lenguaje
- Links a GitHub

### 6.3 Admin panel
- Login seguro
- Subir CV PDF
- Reemplazar CV
- Gestionar proyectos destacados

### 6.4 GitHub integration
- Obtener repos públicos
- Filtrar repos relevantes
- Ordenar por fecha
- Cache de resultados

## 7. Diseño
- UI moderna tipo developer portfolio
- Dark mode
- Animaciones suaves
- Responsive 100%

## 8. Requisitos técnicos
- Next.js App Router
- Tailwind CSS
- Supabase Auth + Storage
- GitHub API
- Vercel deploy

## 9. Seguridad
- Protección /admin
- Validación de PDF
- Token opcional para GitHub API

## 10. MVP
- Landing page
- Proyectos desde GitHub
- CV descargable
- Deploy en Vercel

## 11. Futuro
- Blog
- Analytics
- Multi idioma
- LinkedIn integration
