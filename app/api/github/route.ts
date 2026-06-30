import { NextResponse } from "next/server";

const GITHUB_USERNAME = "Josueagbeta0";
const GITHUB_API = "https://api.github.com";

export const revalidate = 3600; // Cache 1 heure

async function fetchGitHub(path: string) {
  const res = await fetch(`${GITHUB_API}${path}`, {
    headers: {
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "portfolio-josue",
    },
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
}

// Map des couleurs GitHub par langage
const LANG_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  PHP: "#4F5D95",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "Jupyter Notebook": "#DA5B0B",
  Shell: "#89e051",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Ruby: "#701516",
  Swift: "#ffac45",
  Kotlin: "#A97BFF",
};

export async function GET() {
  try {
    // Fetch user profile + repos en parallèle
    const [user, repos] = await Promise.all([
      fetchGitHub(`/users/${GITHUB_USERNAME}`),
      fetchGitHub(`/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=public`),
    ]);

    // Trier les repos par dernière mise à jour
    const sortedRepos = (repos as any[])
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      .slice(0, 6)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        language: r.language,
        langColor: r.language ? (LANG_COLORS[r.language] || "#8B8BA0") : "#8B8BA0",
        stars: r.stargazers_count,
        forks: r.forks_count,
        url: r.html_url,
        updatedAt: r.updated_at,
        topics: r.topics?.slice(0, 3) || [],
        isForked: r.fork,
        homepage: r.homepage,
      }));

    // Calculer les langages les plus utilisés
    const langCount: Record<string, number> = {};
    for (const r of repos as any[]) {
      if (r.language && !r.fork) {
        langCount[r.language] = (langCount[r.language] || 0) + 1;
      }
    }
    const topLangs = Object.entries(langCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang, count]) => ({
        lang,
        count,
        color: LANG_COLORS[lang] || "#8B8BA0",
        percent: 0,
      }));
    const total = topLangs.reduce((s, l) => s + l.count, 0);
    topLangs.forEach((l) => (l.percent = Math.round((l.count / total) * 100)));

    return NextResponse.json({
      user: {
        login: user.login,
        name: user.name,
        bio: user.bio,
        avatar: user.avatar_url,
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
        createdAt: user.created_at,
        location: user.location,
      },
      repos: sortedRepos,
      topLangs,
      fetchedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("GitHub API error:", err);
    return NextResponse.json({ error: "Failed to fetch GitHub data" }, { status: 500 });
  }
}
