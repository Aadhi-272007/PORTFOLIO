import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getGitHubRepos } from "@/lib/server-fns";

const CACHE_KEY = "tharun:github:repos:v1";
const CACHE_TTL = 1000 * 60 * 30;

function readCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.repos)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(payload) {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ repos: payload.repos, meta: payload.meta, savedAt: Date.now() })
    );
  } catch {
    /* storage full or unavailable: the in-memory result is still shown */
  }
}

/**
 * Single source of GitHub repository data for the whole site.
 * Serves a cached list for 30 minutes, keeps the last successful list when a
 * refresh fails, and never reports a partial list as complete.
 */
export function useGitHubRepos() {
  const loadRepos = useServerFn(getGitHubRepos);
  const [state, setState] = useState({
    repos: [],
    meta: null,
    loading: true,
    error: null,
    fromCache: false,
  });

  const run = useCallback(
    async (force) => {
      const cached = readCache();
      const fresh = cached && Date.now() - cached.savedAt < CACHE_TTL;

      if (!force && fresh) {
        setState({
          repos: cached.repos,
          meta: cached.meta,
          loading: false,
          error: null,
          fromCache: true,
        });
        return;
      }

      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const result = await loadRepos({ data: { force: Boolean(force) } });
        if (result && result.ok) {
          writeCache(result);
          setState({
            repos: result.repos,
            meta: result.meta,
            loading: false,
            error: null,
            fromCache: Boolean(result.meta?.cached),
          });
          return;
        }

        // The server sends its last-known-good list with a failure, so it is
        // preferred over the browser copy.
        const serverFallback =
          result && Array.isArray(result.repos) && result.repos.length > 0
            ? { repos: result.repos, meta: result.meta }
            : null;
        const fallback = serverFallback || readCache();
        setState({
          repos: fallback ? fallback.repos : [],
          meta: fallback ? fallback.meta : null,
          loading: false,
          fromCache: Boolean(fallback),
          error: {
            message: result?.message || "GitHub could not be reached.",
            reason: result?.reason || "api_error",
          },
        });
      } catch {
        const fallback = readCache();
        setState({
          repos: fallback ? fallback.repos : [],
          meta: fallback ? fallback.meta : null,
          loading: false,
          fromCache: Boolean(fallback),
          error: {
            message: "The GitHub request failed, so the last saved list is shown.",
            reason: "network",
          },
        });
      }
    },
    [loadRepos]
  );

  useEffect(() => {
    run(false);
  }, [run]);

  return {
    ...state,
    refresh: () => run(true),
  };
}