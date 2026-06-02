import type { GitHubRepo } from "@/types";

interface GitHubAPIError {
  message: string;
  documentation_url?: string;
}

function formatRepoName(name: string): string {
  return name
    .replace(/-/g, " ")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export async function fetchGitHubRepos(
  username: string
): Promise<GitHubRepo[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=30&type=public`,
    { headers, next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    const error: GitHubAPIError = await res.json().catch(() => ({
      message: `GitHub API responded with ${res.status}`,
    }));
    throw new Error(error.message);
  }

  const data = (await res.json()) as Record<string, unknown>[];

  const repos: GitHubRepo[] = data
    .filter((r) => r.fork !== true)
    .map((r) => ({
      id: r.id as number,
      name: r.name as string,
      nameFormatted: formatRepoName(r.name as string),
      description: (r.description as string) ?? null,
      language: (r.language as string) ?? null,
      stars: (r.stargazers_count as number) ?? 0,
      forks: (r.forks_count as number) ?? 0,
      url: r.html_url as string,
      updatedAt: r.updated_at as string,
      topics: (r.topics as string[]) ?? [],
      isFork: (r.fork as boolean) ?? false,
    }))
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

  if (repos.length > 6) {
    return repos.filter((r) => r.description !== null);
  }

  return repos;
}
