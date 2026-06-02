import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase";

const BUCKET = "profile-photos";

export async function GET() {
  try {
    const supabase = getServerClient();

    const { data: list } = await supabase.storage
      .from(BUCKET)
      .list(undefined, { limit: 1, search: "profile." });

    if (!list || list.length === 0) {
      return NextResponse.json({ error: "Foto no disponible" }, { status: 404 });
    }

    const filename = list[0].name;

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .download(filename);

    if (error || !data) {
      return NextResponse.json({ error: "Foto no disponible" }, { status: 404 });
    }

    const arrayBuffer = await data.arrayBuffer();
    const contentType = filename.endsWith(".png") ? "image/png" : "image/jpeg";

    return new NextResponse(arrayBuffer, {
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(arrayBuffer.byteLength),
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch {
    return NextResponse.json({ error: "Error al servir la foto" }, { status: 500 });
  }
}
