import ProjectManager from "@/components/admin/ProjectManager";

export default function AdminProyectosPage() {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl text-text-primary mb-6">
        Gestión de Proyectos
      </h2>
      <ProjectManager />
    </div>
  );
}
