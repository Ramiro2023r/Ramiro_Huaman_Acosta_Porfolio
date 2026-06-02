# SUPABASE_SETUP.md
# Configuración de Supabase — Antes de codear
> Hacer estos pasos MANUALMENTE en el dashboard de Supabase.
> URL: https://supabase.com/dashboard
> Tiempo estimado: 15 minutos

---

## PASO 1 — Crear el proyecto

1. Ir a https://supabase.com → "New project"
2. Configurar:
   ```
   Name     : portfolio-ramiro
   Password : (generar uno fuerte y guardarlo)
   Region   : South America (São Paulo) — más cercano a Lima
   Plan     : Free
   ```
3. Esperar que el proyecto se inicialice (~2 minutos)
4. Copiar las credenciales de **Settings → API**:
   ```
   Project URL      → NEXT_PUBLIC_SUPABASE_URL
   anon public key  → NEXT_PUBLIC_SUPABASE_ANON_KEY
   service_role key → SUPABASE_SERVICE_ROLE_KEY (guardar en .env.local, nunca en código)
   ```

---

## PASO 2 — Crear tablas SQL

Ir a **SQL Editor** → "New query" → Pegar y ejecutar:

```sql
-- ─────────────────────────────────────
-- TABLA 1: cv_metadata
-- Guarda el historial de CVs subidos
-- ─────────────────────────────────────
CREATE TABLE cv_metadata (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  filename    text NOT NULL,
  url         text NOT NULL,
  size_bytes  integer,
  uploaded_at timestamptz DEFAULT now(),
  is_active   boolean DEFAULT true
);

-- Solo el CV activo más reciente
CREATE INDEX idx_cv_active ON cv_metadata(is_active, uploaded_at DESC);

-- ─────────────────────────────────────
-- TABLA 2: project_overrides
-- Control de visibilidad de repos GitHub
-- ─────────────────────────────────────
CREATE TABLE project_overrides (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  repo_id     bigint UNIQUE NOT NULL,       -- ID del repo en GitHub
  repo_name   text NOT NULL,
  featured    boolean DEFAULT false,        -- aparece primero
  hidden      boolean DEFAULT false,        -- no aparece en portafolio
  updated_at  timestamptz DEFAULT now()
);

-- ─────────────────────────────────────
-- TABLA 3: profiles
-- Usuarios admin del portafolio
-- ─────────────────────────────────────
CREATE TABLE profiles (
  id    uuid REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email text UNIQUE NOT NULL,
  role  text DEFAULT 'admin' CHECK (role IN ('admin'))
);

-- Trigger: crear perfil automáticamente al registrar usuario
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

Verificar que las 3 tablas aparecen en **Table Editor**.

---

## PASO 3 — Row Level Security (RLS)

Ir a **SQL Editor** → "New query" → Ejecutar:

```sql
-- ─────────────────────────────────────
-- RLS: cv_metadata
-- ─────────────────────────────────────
ALTER TABLE cv_metadata ENABLE ROW LEVEL SECURITY;

-- Lectura pública (para mostrar CV en portafolio)
CREATE POLICY "CV público legible"
  ON cv_metadata FOR SELECT
  USING (true);

-- Solo admin puede insertar/actualizar/borrar
CREATE POLICY "Solo admin escribe CV"
  ON cv_metadata FOR ALL
  USING (auth.uid() IS NOT NULL);

-- ─────────────────────────────────────
-- RLS: project_overrides
-- ─────────────────────────────────────
ALTER TABLE project_overrides ENABLE ROW LEVEL SECURITY;

-- Lectura pública
CREATE POLICY "Overrides públicos legibles"
  ON project_overrides FOR SELECT
  USING (true);

-- Solo admin escribe
CREATE POLICY "Solo admin escribe overrides"
  ON project_overrides FOR ALL
  USING (auth.uid() IS NOT NULL);

-- ─────────────────────────────────────
-- RLS: profiles
-- ─────────────────────────────────────
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Solo el propio usuario ve su perfil
CREATE POLICY "Usuario ve su propio perfil"
  ON profiles FOR SELECT
  USING (auth.uid() = id);
```

---

## PASO 4 — Storage bucket para el CV

Ir a **Storage** → "New bucket":

```
Name         : cv-files
Public       : ✅ SÍ (para que el CV sea descargable sin auth)
File size limit: 10 MB
Allowed MIME : application/pdf
```

Luego ir a **Storage → Policies** → seleccionar `cv-files`:

```sql
-- Lectura pública del bucket
CREATE POLICY "CV descargable públicamente"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'cv-files');

-- Solo admin puede subir
CREATE POLICY "Solo admin sube CV"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'cv-files'
    AND auth.uid() IS NOT NULL
  );

-- Solo admin puede reemplazar
CREATE POLICY "Solo admin actualiza CV"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'cv-files'
    AND auth.uid() IS NOT NULL
  );
```

---

## PASO 5 — Crear usuario admin

Ir a **Authentication → Users** → "Add user":

```
Email    : ramirohuamanacosta@gmail.com
Password : (elegir contraseña segura, guardarla en lugar privado)
```

⚠️ Este es el único usuario que podrá entrar a `/admin`.
No hay registro público — solo este usuario existe.

---

## PASO 6 — Configurar URL de autenticación

Ir a **Authentication → URL Configuration**:

```
Site URL         : http://localhost:3000
                   (cambiar a https://tudominio.vercel.app al deployar)

Redirect URLs    : http://localhost:3000/admin
                   https://tudominio.vercel.app/admin
```

---

## PASO 7 — Copiar variables al .env.local

```bash
# Pegar en el archivo .env.local del proyecto

NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## PASO 8 — Subir el primer CV (después de deployar)

1. Ir a `/admin/login` → entrar con el email/password del Paso 5
2. En el dashboard admin → sección "Gestión de CV"
3. Subir el archivo PDF del CV de Ramiro
4. Verificar que aparece el botón "Descargar CV" en el portafolio público

---

## ✅ CHECKLIST DE VERIFICACIÓN

```
[ ] Proyecto creado en Supabase (región São Paulo)
[ ] 3 tablas creadas: cv_metadata, project_overrides, profiles
[ ] RLS activado en las 3 tablas
[ ] Bucket "cv-files" creado (público)
[ ] Policies del bucket configuradas
[ ] Usuario admin creado (ramirohuamanacosta@gmail.com)
[ ] Site URL configurada en Authentication
[ ] Variables copiadas en .env.local
[ ] .env.local en .gitignore (nunca commitear)
```

---

## 📚 ESTRUCTURA FINAL DE SUPABASE

```
Database
├── public
│   ├── cv_metadata          ← historial de CVs subidos
│   ├── project_overrides    ← control de repos GitHub
│   └── profiles             ← usuarios admin
└── auth
    └── users                ← manejado por Supabase Auth

Storage
└── cv-files/
    └── cv_latest.pdf        ← siempre el mismo nombre (se reemplaza)
```
