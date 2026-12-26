import { useEffect, useState } from 'react';

export interface GithubRepoStats {
  stars: number;
  forks: number;
  language: string | null;
  updatedLabel: string | null;
}

function formatUpdated(iso: string | undefined): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function useGithubStats(githubUrl: string): GithubRepoStats | null {
  const [stats, setStats] = useState<GithubRepoStats | null>(null);

  useEffect(() => {
    const match = githubUrl.match(/github\.com\/([^/]+)\/([^/]+)/i);
    if (!match) return;

    const owner = match[1];
    const repo = match[2].replace(/\.git$/i, '');
    const controller = new AbortController();

    fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data !== 'object') return;
        setStats({
          stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : 0,
          forks: typeof data.forks_count === 'number' ? data.forks_count : 0,
          language: typeof data.language === 'string' ? data.language : null,
          updatedLabel: formatUpdated(data.pushed_at || data.updated_at),
        });
      })
      .catch(() => {
        // Silent fallback when offline or rate-limited
      });

    return () => controller.abort();
  }, [githubUrl]);

  return stats;
}
