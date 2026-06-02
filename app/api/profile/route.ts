import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getServerClient } from "@/lib/supabase";

const BUCKET = "profile-photos";

export async function GET() {
  try {
    const supabase = getServerClient();

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .list(undefined, { limit: 1, search: "profile." });

    const exists = !error && data && data.length > 0;

    return NextResponse.json({ exists });
  } catch {
    return NextResponse.json({ exists: false });
  }
}

export async function POST(request: NextRequest) {
  const supabaseAuth = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return request.cookies.getAll(); }, setAll() {} } }
  );
  const { data: { user } } = await supabaseAuth.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No se envió ningún archivo" }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Solo se permiten imágenes" }, { status: 400 });
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "La imagen no puede superar los 5MB" }, { status: 400 });
    }

    const ext = file.name.split(".").pop() ?? "jpg";
    const filename = `profile.${ext}`;

    const supabase = getServerClient();

    const { error: bucketError } = await supabase.storage.createBucket(BUCKET, {
      public: false,
    });
    if (bucketError && !bucketError.message.includes("already exists")) {
      return NextResponse.json({ error: `Error al crear bucket: ${bucketError.message}` }, { status: 500 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(filename, buffer, {
        contentType: file.type,
        upsert: true,
      });

    if (uploadError) {
      return NextResponse.json({ error: `Error al subir: ${uploadError.message}` }, { status: 500 });
    }

    return NextResponse.json({ success: true, filename });
  } catch {
    return NextResponse.json({ error: "Error al procesar la subida" }, { status: 500 });
  }
}
