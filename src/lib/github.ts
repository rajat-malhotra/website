import { profile } from "@/data/profile";

export type Repo = {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  topics: string[];
  updated: string;
};

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

function ghHeaders(accept: string): HeadersInit {
  return {
    Accept: accept,
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  };
}

export async function getRepos(limit = 12): Promise<Repo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${profile.github}/repos?per_page=100&sort=pushed`,
      { headers: ghHeaders("application/vnd.github+json"), next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as ApiRepo[];
    return data
      .filter((r) => !r.fork && !r.archived && r.name !== profile.github)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at))
      .slice(0, limit)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage || null,
        language: r.language,
        stars: r.stargazers_count,
        topics: r.topics ?? [],
        updated: r.pushed_at,
      }));
  } catch {
    return [];
  }
}

export async function getReadme(name: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${profile.github}/${encodeURIComponent(name)}/readme`,
      { headers: ghHeaders("application/vnd.github.raw+json"), next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    return (await res.text()).slice(0, 2000);
  } catch {
    return null;
  }
}
