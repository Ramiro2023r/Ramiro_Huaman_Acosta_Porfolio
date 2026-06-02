import CVUploader from "@/components/admin/CVUploader";

export default function AdminCVPage() {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl text-text-primary mb-6">
        Gestión de CV
      </h2>
      <CVUploader />
    </div>
  );
}
