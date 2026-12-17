import { categorizeRepo } from "@/lib/github-categories";

const GITHUB_API = "https://api.github.com";
export const GITHUB_USERNAME = "Aadhi-272007";
const PER_PAGE = 100;

function nextPageUrl(linkHeader) {
  if (!linkHeader) return null;

  for (const part of linkHeader.split(",")) {
    const match = part.match(/<([^>]+)>\s*;\s*rel="next"/);
    if (match) return match[1];
  }

  return null;
}

function normalize(repo) {
  const description = repo.description || "";
  const language = repo.language || "";
  const topics = Array.isArray(repo.topics) ? repo.topics : [];

  const homepage =
    typeof repo.homepage === "string" && /^https?:\/\//i.test(repo.homepage)
      ? repo.homepage
      : "";

  return {
    id: repo.id,
    source: "github",
    name: repo.name,
    description,
    url: repo.html_url,
    homepage,
    language,
    topics,
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    updated_at: repo.updated_at,
    created_at: repo.created_at,
    visibility: repo.visibility || (repo.private ? "private" : "public"),
    default_branch: repo.default_branch || "main",
    archived: Boolean(repo.archived),
    fork: Boolean(repo.fork),
    category: categorizeRepo({ name: repo.name, description, topics, language }),
  };
}

function rateFrom(res) {
  return {
    remaining: res.headers.get("x-ratelimit-remaining"),
    limit: res.headers.get("x-ratelimit-limit"),
    reset: res.headers.get("x-ratelimit-reset"),
  };
}

export async function fetchAllRepos() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "tharun-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  // Optional server-side token. Public repositories work without one.
  if (typeof process !== "undefined" && process.env?.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  let expected = null;

  try {
    const accountRes = await fetch(
      `${GITHUB_API}/users/${GITHUB_USERNAME}`,
      { headers }
    );

    if (accountRes.ok) {
      const account = await accountRes.json();
      expected = typeof account.public_repos === "number"
        ? account.public_repos
        : null;
    }
  } catch {
    // Repository fetching can still continue.
  }

  const collected = [];
  let page = 1;
  let pages = 0;
  let rate = null;

  while (true) {
    pages++;

    let res;

    try {
      res = await fetch(
        `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?per_page=${PER_PAGE}&page=${page}&sort=updated`,
        { headers }
      );
    } catch {
      return {
        ok: false,
        reason: "network",
        message: "GitHub could not be reached. Check your internet connection.",
      };
    }

    rate = rateFrom(res);

    if (!res.ok) {
      const limited = res.status === 403 || res.status === 429;

      return {
        ok: false,
        reason: limited ? "rate_limited" : "api_error",
        status: res.status,
        rate,
        message: limited
          ? "GitHub API rate limit reached. Please try again later."
          : `GitHub returned HTTP ${res.status}.`,
      };
    }

    let batch;

    try {
      batch = await res.json();
    } catch {
      return {
        ok: false,
        reason: "api_error",
        message: "GitHub returned an invalid response.",
      };
    }

    if (!Array.isArray(batch)) {
      return {
        ok: false,
        reason: "api_error",
        message: "GitHub returned an unexpected response.",
      };
    }

    batch
      .filter((repo) => !repo.private)
      .forEach((repo) => collected.push(repo));

    const linked = nextPageUrl(res.headers.get("link"));

    if (linked) {
      page++;
      continue;
    }

    if (batch.length >= PER_PAGE) {
      page++;
      continue;
    }

    break;
  }

  const repos = collected
    .map(normalize)
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

  return {
    ok: true,
    repos,
    meta: {
      username: GITHUB_USERNAME,
      count: repos.length,
      expected,
      mismatch: typeof expected === "number" && repos.length !== expected,
      pages,
      fetched_at: new Date().toISOString(),
      rate,
    },
  };
}

export async function getPortfolio({ force = false } = {}) {
  const result = await fetchAllRepos();

  if (!result.ok) return result;

  return {
    ...result,
    meta: {
      ...result.meta,
      cached: false,
      cache_age_ms: 0,
    },
  };
}
