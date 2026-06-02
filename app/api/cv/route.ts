import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getServerClient } from "@/lib/supabase";

const BUCKET = "cv-files";
const FILE_NAME = "cv_latest.pdf";

async function getUserFromCookies(request: NextRequest) {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll() {},
      },
    }
  );
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function GET() {
  try {
    const supabase = getServerClient();

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(FILE_NAME, 3600);

    if (error || !data) {
      return NextResponse.json(
        { url: null, message: "CV no disponible" },
        { status: 200 }
      );
    }

    const { data: metaData } = await supabase
      .from("cv_uploads")
      .select("filename, uploaded_at, size")
      .eq("filename", FILE_NAME)
      .single();

    return NextResponse.json({
      url: data.signedUrl,
      filename: metaData?.filename ?? FILE_NAME,
      uploadedAt: metaData?.uploaded_at ?? new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { url: null, message: "Error al obtener el CV" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const user = await getUserFromCookies(request);
  if (!user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No se envió ningún archivo" },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Solo se permiten archivos PDF" },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "El archivo no puede superar los 10MB" },
        { status: 400 }
      );
    }

    const supabase = getServerClient();

    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(FILE_NAME, buffer, {
        contentType: "application/pdf",
        upsert: true,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: `Error al subir: ${uploadError.message}` },
        { status: 500 }
      );
    }

    await supabase.from("cv_uploads").insert({
      filename: FILE_NAME,
      size: file.size,
      uploaded_at: new Date().toISOString(),
    });

    const { data: signedData } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(FILE_NAME, 3600);

    return NextResponse.json({
      url: signedData?.signedUrl ?? null,
      filename: FILE_NAME,
      uploadedAt: new Date().toISOString(),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error al procesar la subida";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
