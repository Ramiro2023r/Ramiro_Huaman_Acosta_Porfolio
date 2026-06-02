import ProfilePhotoUploader from "@/components/admin/ProfilePhotoUploader";

export default function AdminPerfilPage() {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl text-text-primary mb-6">
        Foto de Perfil
      </h2>
      <ProfilePhotoUploader />
    </div>
  );
}
