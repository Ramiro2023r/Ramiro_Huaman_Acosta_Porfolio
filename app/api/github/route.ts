import { NextResponse } from "next/server";
import { fetchGitHubRepos } from "@/lib/github";

export async function GET() {
  try {
    const username = process.env.GITHUB_USERNAME;

    if (!username) {
      return NextResponse.json(
        { error: "GITHUB_USERNAME no configurado", repos: [] },
        { status: 500 }
      );
    }

    const repos = await fetchGitHubRepos(username);

    return NextResponse.json(
      {
        repos,
        total: repos.length,
        cachedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_SITE_URL ?? "*",
        },
      }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error desconocido";
    return NextResponse.json(
      { error: message, repos: [] },
      { status: 500 }
    );
  }
}
