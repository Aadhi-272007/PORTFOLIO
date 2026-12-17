export const CATEGORIES = [
  { key: "ai-ml", label: "Artificial Intelligence & Machine Learning", short: "AI & ML" },
  { key: "web", label: "Web Applications", short: "Web Apps" },
  { key: "fintech", label: "Finance & FinTech", short: "FinTech" },
  { key: "enterprise", label: "Enterprise Software", short: "Enterprise" },
  { key: "devtools", label: "Developer Tools", short: "Dev Tools" },
  { key: "java", label: "Java Projects", short: "Java" },
  { key: "automation", label: "Automation & Productivity", short: "Automation" },
  { key: "other", label: "Other Projects", short: "Other" },
];

export const CATEGORY_LABEL = CATEGORIES.reduce((acc, item) => {
  acc[item.key] = item.label;
  return acc;
}, {});

export const CATEGORY_SHORT = CATEGORIES.reduce((acc, item) => {
  acc[item.key] = item.short;
  return acc;
}, {});

const WEB_LANGUAGES = ["JavaScript", "TypeScript", "HTML", "CSS", "Vue", "Svelte", "PHP"];

// Ordered rules: the first match wins. Anything unmatched falls back to "other",
// so a repository is never dropped just because it cannot be classified.
const RULES = [
  {
    key: "fintech",
    words: [
      "bank", "banking", "finance", "financial", "fintech", "finova", "payment", "payments",
      "pay", "wallet", "money", "invoice", "billing", "ledger", "trading", "stock", "credit",
      "loan", "transaction", "expense",
    ],
  },
  {
    key: "ai-ml",
    words: [
      "ai", "a.i", "ml", "machine-learning", "machine", "learning", "deep", "neural", "nlp",
      "vision", "tensorflow", "pytorch", "torch", "llm", "gpt", "model", "data-science",
      "artificial", "intelligence", "poai", "librora", "recommendation", "classifier",
    ],
  },
  {
    key: "enterprise",
    words: [
      "enterprise", "erp", "crm", "management", "human-resource", "human", "hr", "inventory",
      "payroll", "attendance", "hospital", "clinic", "school", "library", "admin", "portal",
    ],
  },
  {
    key: "java",
    words: ["java", "spring", "springboot", "jdbc", "swing", "javafx"],
  },
  {
    key: "devtools",
    words: [
      "tool", "tools", "cli", "algorithm", "algorithms", "daa", "lab", "record", "challenge",
      "collection", "collections", "competitive", "programming", "sdk", "library", "framework",
      "compiler", "parser", "script", "snippet",
    ],
  },
  {
    key: "automation",
    words: ["automation", "automate", "productivity", "workflow", "bot", "scraper", "scheduler", "task"],
  },
  {
    key: "web",
    words: [
      "web", "website", "webapp", "react", "next", "node", "frontend", "backend", "html",
      "css", "vue", "svelte", "express", "fullstack", "portfolio", "landing",
    ],
  },
];

function tokenize(value) {
  return String(value || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

export function categorizeRepo({ name, description, topics, language }) {
  const tokens = tokenize(
    [name, description, (topics || []).join(" "), language || ""].join(" ")
  );
  const tokenSet = new Set(tokens);
  const haystack = tokens.join(" ");

  for (const rule of RULES) {
    const hit = rule.words.some((word) => {
      if (word.includes("-")) return haystack.includes(word);
      return tokenSet.has(word);
    });
    if (hit) return rule.key;
  }

  if (language && WEB_LANGUAGES.includes(language)) return "web";
  return "other";
}

export function countByCategory(repos) {
  const counts = {};
  (repos || []).forEach((repo) => {
    const key = repo.category || "other";
    counts[key] = (counts[key] || 0) + 1;
  });
  return counts;
}