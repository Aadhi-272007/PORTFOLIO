export function repoToCard(repo) {
  return {
    key: `gh-${repo.id}`,
    source: "github",
    title: repo.name,
    description: repo.description,
    category: repo.category,
    language: repo.language,
    topics: repo.topics || [],
    stars: repo.stars,
    forks: repo.forks,
    updatedAt: repo.updated_at,
    url: repo.url,
    // GitHub's homepage field is a link the repository owner typed in. It is
    // not proof of a running deployment, so it is never called a live demo.
    liveUrl: "",
    liveVerified: false,
    websiteUrl: repo.homepage || "",
    image: "",
    archived: repo.archived,
  };
}

export function manualToCard(project) {
  return {
    key: `manual-${project.id}`,
    source: "manual",
    title: project.title,
    description: project.description,
    category: project.category || "other",
    language: "",
    topics: project.tech_tags || [],
    stars: null,
    forks: null,
    updatedAt: project.updated_at || project.created_date,
    url: project.repo_url || "",
    // Only an admin-verified URL is presented as a live demo; anything else is
    // shown as an unverified project site.
    liveUrl: project.live_url_verified ? project.live_url || "" : "",
    liveVerified: Boolean(project.live_url_verified && project.live_url),
    websiteUrl: project.live_url_verified ? "" : project.live_url || "",
    image: project.preview_image || "",
    archived: false,
  };
}

function normalizeUrl(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\/+$/, "");
}

/** Ranks repositories for the homepage: real descriptions and activity first. */
export function scoreRepo(repo) {
  const updated = repo.updated_at ? new Date(repo.updated_at).getTime() : 0;
  const days = updated ? Math.max(0, (Date.now() - updated) / 86400000) : 365;
  const recency = Math.max(0, 1 - days / 365);
  const description = (repo.description || "").trim();

  return (
    Math.min(description.length, 160) * 0.9 +
    (repo.stars || 0) * 12 +
    (repo.forks || 0) * 6 +
    (repo.topics || []).length * 4 +
    (repo.language ? 6 : 0) +
    recency * 40 -
    (repo.archived ? 30 : 0)
  );
}

/**
 * Homepage selection: manual featured projects first (in their chosen order),
 * then the best-scoring GitHub repositories to fill the remaining slots.
 */
export function pickFeatured({ repos = [], manual = [], limit = 6, perCategory = 2 }) {
  // Manual featured projects lead, in their chosen order, and can never push the
  // homepage past the limit.
  const manualCards = manual
    .filter((project) => project.featured && project.visible !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .map(manualToCard)
    .slice(0, limit);

  const takenUrls = new Set();
  const takenTitles = new Set();
  manualCards.forEach((card) => {
    const url = normalizeUrl(card.url);
    if (url) takenUrls.add(url);
    takenTitles.add(normalizeUrl(card.title));
  });

  const remaining = Math.max(0, limit - manualCards.length);
  const available = repos.filter(
    (repo) => !takenUrls.has(normalizeUrl(repo.url)) && !takenTitles.has(normalizeUrl(repo.name))
  );
  const ranked = available.slice().sort((a, b) => scoreRepo(b) - scoreRepo(a));

  // Spread the selection across categories so the homepage is not six variations
  // of the same repository type.
  const used = {};
  const picked = [];
  const isDuplicate = (repo) =>
    picked.some(
      (card) =>
        normalizeUrl(card.url) === normalizeUrl(repo.url) ||
        normalizeUrl(card.title) === normalizeUrl(repo.name)
    );

  ranked.forEach((repo) => {
    if (picked.length >= remaining) return;
    if (isDuplicate(repo)) return;
    const category = repo.category || "other";
    if ((used[category] || 0) >= perCategory) return;
    used[category] = (used[category] || 0) + 1;
    picked.push(repoToCard(repo));
  });

  if (picked.length < remaining) {
    ranked.forEach((repo) => {
      if (picked.length >= remaining) return;
      if (isDuplicate(repo)) return;
      picked.push(repoToCard(repo));
    });
  }

  return [...manualCards, ...picked].slice(0, limit);
}

/**
 * Projects page list: every GitHub repository plus every visible manual project.
 * A manual project that points at a repository replaces that one card, so the
 * same repository never appears twice.
 */
export function buildProjectList({ repos = [], manual = [] }) {
  const manualCards = manual
    .filter((project) => project.visible !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .map(manualToCard);

  const takenUrls = new Set(manualCards.map((card) => normalizeUrl(card.url)).filter(Boolean));
  const githubCards = repos
    .filter((repo) => !takenUrls.has(normalizeUrl(repo.url)))
    .map(repoToCard);

  return [...manualCards, ...githubCards];
}

export function projectStats(repos = [], manual = []) {
  const languages = new Set();
  let stars = 0;
  let forks = 0;
  let recent = 0;
  const cutoff = Date.now() - 1000 * 60 * 60 * 24 * 90;

  repos.forEach((repo) => {
    if (repo.language) languages.add(repo.language);
    stars += repo.stars || 0;
    forks += repo.forks || 0;
    if (repo.updated_at && new Date(repo.updated_at).getTime() >= cutoff) recent += 1;
  });

  manual.forEach((project) => {
    (project.tech_tags || []).forEach((tag) => languages.add(tag));
  });

  return {
    repositories: repos.length,
    stars,
    forks,
    languages: languages.size,
    recentlyUpdated: recent,
    manual: manual.length,
  };
}

export const SORT_OPTIONS = [
  { value: "updated", label: "Recently updated" },
  { value: "stars", label: "Most stars" },
  { value: "az", label: "Name A–Z" },
  { value: "za", label: "Name Z–A" },
];

export function sortProjects(cards, sort) {
  const list = [...cards];
  switch (sort) {
    case "stars":
      return list.sort((a, b) => (b.stars || 0) - (a.stars || 0) || a.title.localeCompare(b.title));
    case "az":
      return list.sort((a, b) => a.title.localeCompare(b.title));
    case "za":
      return list.sort((a, b) => b.title.localeCompare(a.title));
    default:
      return list.sort(
        (a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime()
      );
  }
}