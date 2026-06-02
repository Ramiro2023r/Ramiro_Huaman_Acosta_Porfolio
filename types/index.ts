export interface GitHubRepo {
  id: number;
  name: string;
  nameFormatted: string;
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

export interface AdminCV {
  url: string;
  uploadedAt: string;
  filename: string;
}
