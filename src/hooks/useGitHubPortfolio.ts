import { useEffect, useState } from 'react';
import {
  GitHubRepoItem,
  OpenSourceContribution,
  PROFILE,
  SEED_GITHUB_REPOS,
  SEED_GITHUB_USER,
  SEED_OPEN_SOURCE,
} from '../data/portfolioData';

export interface GitHubState {
  user: typeof SEED_GITHUB_USER;
  repos: GitHubRepoItem[];
  contributions: OpenSourceContribution[];
  languages: Array<{ name: string; count: number; pct: number }>;
  isLive: boolean;
  lastSynced: string;
}

const CACHE_KEY = 'ehsan-gh-snapshot-v1';
const CACHE_TTL_MS = 1000 * 60 * 15;

function computeLanguageMix(repos: GitHubRepoItem[]): Array<{ name: string; count: number; pct: number }> {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.fork && repo.language) {
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
  }
  const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0) || 1;
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      pct: Math.round((count / total) * 100),
    }));
}

interface RawSearchIssue {
  id: number;
  title: string;
  html_url: string;
  state: 'open' | 'closed';
  repository_url: string;
  created_at: string;
  pull_request?: {
    merged_at?: string | null;
  };
}

function mapPullRequests(items: RawSearchIssue[]): OpenSourceContribution[] {
  return items.map((item) => {
    const repo = item.repository_url.replace('https://api.github.com/repos/', '');
    const isMerged = Boolean(item.pull_request?.merged_at);
    return {
      id: `live-pr-${item.id}`,
      repo,
      title: item.title,
      url: item.html_url,
      kind: 'pr',
      status: isMerged ? 'merged' : item.state,
      date: item.created_at.slice(0, 10),
      summary: isMerged
        ? `Merged pull request in ${repo}.`
        : `Active upstream pull request in ${repo}.`,
    };
  });
}

export function useGitHubPortfolio(): GitHubState {
  const [state, setState] = useState<GitHubState>(() => ({
    user: SEED_GITHUB_USER,
    repos: SEED_GITHUB_REPOS,
    contributions: SEED_OPEN_SOURCE,
    languages: computeLanguageMix(SEED_GITHUB_REPOS),
    isLive: false,
    lastSynced: 'Verified Snapshot',
  }));

  useEffect(() => {
    let cancelled = false;

    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as { timestamp: number; payload: GitHubState };
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          setState(parsed.payload);
          return;
        }
      }
    } catch {
      // Ignore storage failures
    }

    async function hydrate() {
      try {
        const username = PROFILE.githubUsername;
        const [userRes, reposRes, prsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
          fetch(`https://api.github.com/search/issues?q=author:${username}+type:pr&per_page=20&sort=updated`),
        ]);

        if (!userRes.ok || !reposRes.ok) return;

        const userData = (await userRes.json()) as typeof SEED_GITHUB_USER;
        const reposData = (await reposRes.json()) as GitHubRepoItem[];
        const prData = prsRes.ok
          ? ((await prsRes.json()) as { items?: RawSearchIssue[] })
          : { items: [] };

        const filteredRepos = reposData
          .filter((r) => !r.fork && r.name !== username && r.name !== 'test' && r.name !== 'firsttye')
          .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime());

        const livePrs = mapPullRequests(prData.items ?? []);
        const mergedContributions: OpenSourceContribution[] = [];
        const seenUrls = new Set<string>();

        for (const seed of SEED_OPEN_SOURCE) {
          const matchingLive = livePrs.find((p) => p.url === seed.url);
          if (matchingLive) {
            mergedContributions.push({ ...seed, status: matchingLive.status, title: matchingLive.title });
          } else {
            mergedContributions.push(seed);
          }
          seenUrls.add(seed.url);
        }
        for (const pr of livePrs) {
          if (!seenUrls.has(pr.url)) {
            mergedContributions.push(pr);
          }
        }

        const nextPayload: GitHubState = {
          user: {
            ...SEED_GITHUB_USER,
            ...userData,
            bio: userData.bio || SEED_GITHUB_USER.bio,
          },
          repos: filteredRepos.length > 0 ? filteredRepos : SEED_GITHUB_REPOS,
          contributions: mergedContributions,
          languages: computeLanguageMix(reposData.length > 0 ? reposData : SEED_GITHUB_REPOS),
          isLive: true,
          lastSynced: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        if (!cancelled) {
          setState(nextPayload);
          try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), payload: nextPayload }));
          } catch {
            // Ignore storage quota errors
          }
        }
      } catch {
        // Keep verified seed snapshot on network or rate-limit failure
      }
    }

    hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
