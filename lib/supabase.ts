import { createClient } from "@supabase/supabase-js";
import type { CVMeta } from "@/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export function getServerClient() {
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });
}

export function getClientClient() {
  return createClient(supabaseUrl, supabaseAnonKey);
}

const BUCKET = "cv-files";
const FILE_NAME = "cv_latest.pdf";

export async function getCurrentCV(): Promise<CVMeta | null> {
  const supabase = getServerClient();

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(FILE_NAME, 3600);

  if (error || !data) return null;

  const { data: metaData } = await supabase
    .from("cv_uploads")
    .select("filename, uploaded_at, size")
    .eq("filename", FILE_NAME)
    .single();

  return {
    url: data.signedUrl,
    filename: metaData?.filename ?? FILE_NAME,
    uploadedAt: metaData?.uploaded_at ?? new Date().toISOString(),
    sizeMB: metaData?.size ? Math.round(metaData.size / 1048576) : 0,
  };
}
