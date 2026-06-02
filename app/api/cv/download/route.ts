import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase";

const BUCKET = "cv-files";
const FILE_NAME = "cv_latest.pdf";

export async function GET() {
  try {
    const supabase = getServerClient();

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .download(FILE_NAME);

    if (error || !data) {
      return NextResponse.json(
        { error: "CV no disponible" },
        { status: 404 }
      );
    }

    const arrayBuffer = await data.arrayBuffer();

    return new NextResponse(arrayBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${FILE_NAME}"`,
        "Content-Length": String(arrayBuffer.byteLength),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Error al descargar el CV" },
      { status: 500 }
    );
  }
}
