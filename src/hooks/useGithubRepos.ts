import { useCallback, useEffect, useState } from 'react';
import { PROFILE } from '../content/profile';
import type { GithubRepoItem } from '../content/types';

export type FetchStatus = 'loading' | 'success' | 'error' | 'fallback';

export function useGithubRepos() {
  const [repos, setRepos] = useState<GithubRepoItem[]>([]);
  const [status, setStatus] = useState<FetchStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadCuratedRepos() {
      setStatus('loading');
      setErrorMessage('');

      const curatedLower = new Set(
        PROFILE.github.curatedRepos.map((item) => item.toLowerCase())
      );
      const topicSet = new Set(
        PROFILE.github.autoIncludeTopics.map((topic) => topic.toLowerCase())
      );
      const usernameLower = PROFILE.github.username.toLowerCase();

      const externalCurated = PROFILE.github.curatedRepos.filter(
        (fullName) => !fullName.toLowerCase().startsWith(`${usernameLower}/`)
      );

      try {
        const userUrl = `https://api.github.com/users/${encodeURIComponent(
          PROFILE.github.username
        )}/repos?sort=updated&per_page=30`;

        const requests: Promise<Response>[] = [
          fetch(userUrl, {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          }),
          ...externalCurated.map((fullName) =>
            fetch(`https://api.github.com/repos/${fullName}`, {
              headers: { Accept: 'application/vnd.github+json' },
              signal: controller.signal,
            })
          ),
        ];

        const [userResponse, ...externalResponses] = await Promise.all(requests);

        if (!userResponse.ok) {
          throw new Error(`HTTP ${userResponse.status}`);
        }

        const userRepos = (await userResponse.json()) as GithubRepoItem[];
        const externalRepos: GithubRepoItem[] = [];

        for (const res of externalResponses) {
          if (res.ok) {
            const repo = (await res.json()) as GithubRepoItem;
            externalRepos.push(repo);
          }
        }

        if (!active) return;

        const byFullName = new Map<string, GithubRepoItem>();

        for (const repo of externalRepos) {
          byFullName.set(repo.full_name.toLowerCase(), repo);
        }

        for (const repo of userRepos) {
          const key = repo.full_name.toLowerCase();
          if (repo.name.toLowerCase() === usernameLower) continue;

          const isExplicitlyCurated = curatedLower.has(key);
          const hasMatchingTopic = (repo.topics || []).some((topic) =>
            topicSet.has(topic.toLowerCase())
          );

          if (isExplicitlyCurated || hasMatchingTopic) {
            byFullName.set(key, repo);
          }
        }

        const curatedOrder = new Map<string, number>();
        PROFILE.github.curatedRepos.forEach((name, idx) => {
          curatedOrder.set(name.toLowerCase(), idx);
        });

        const sorted = Array.from(byFullName.values()).sort((a, b) => {
          const rankA = curatedOrder.get(a.full_name.toLowerCase()) ?? 999;
          const rankB = curatedOrder.get(b.full_name.toLowerCase()) ?? 999;
          if (rankA !== rankB) return rankA - rankB;
          return (
            new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
          );
        });

        setRepos(sorted);
        setStatus('success');
      } catch (err) {
        if (!active || controller.signal.aborted) return;
        setErrorMessage(
          err instanceof Error ? err.message : 'Network request failed'
        );
        setStatus('error');
      }
    }

    void loadCuratedRepos();

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadTick]);

  const retry = useCallback(() => {
    setReloadTick((n) => n + 1);
  }, []);

  const useSnapshotFallback = useCallback(() => {
    setRepos([...PROFILE.github.fallbackRepos]);
    setStatus('fallback');
  }, []);

  return {
    repos,
    status,
    errorMessage,
    retry,
    useSnapshotFallback,
  };
}
