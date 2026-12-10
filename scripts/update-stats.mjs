import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "shukizen";
const TOKEN = process.env.GITHUB_TOKEN;

if (!TOKEN) {
  console.error("Missing GITHUB_TOKEN environment variable.");
  process.exit(1);
}

const QUERY = `
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            contributionCount
            date
          }
        }
      }
    }
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false, orderBy: { field: PUSHED_AT, direction: DESC }) {
      totalCount
      nodes {
        name
        pushedAt
        isEmpty
        primaryLanguage {
          name
          color
        }
      }
    }
  }
}
`;

const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatDateId(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return `${d.getUTCDate()} ${MONTHS_ID[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function truncate(str, max) {
  return str.length > max ? `${str.slice(0, max - 1)}…` : str;
}

function normalizeLangLabel(langName) {
  if (langName === "Jupyter Notebook") return "Python / Jupyter";
  return langName;
}

async function fetchGitHubStats() {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "shukizen-profile-stats",
    },
    body: JSON.stringify({ query: QUERY, variables: { login: USERNAME } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL error: ${res.status} ${await res.text()}`);
  }
  const payload = await res.json();
  if (payload.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(payload.errors)}`);
  }

  const user = payload.data.user;
  const calendar = user.contributionsCollection.contributionCalendar;
  const days = calendar.weeks
    .flatMap((w) => w.contributionDays)
    .sort((a, b) => a.date.localeCompare(b.date));

  let activeDays = 0;
  let longestStreak = 0;
  let running = 0;
  for (const day of days) {
    if (day.contributionCount > 0) {
      activeDays++;
      running++;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  const repos = user.repositories.nodes.filter((r) => r.name.toLowerCase() !== USERNAME.toLowerCase() && !r.isEmpty);
  const langMap = new Map();
  for (const repo of repos) {
    if (!repo.primaryLanguage) continue;
    const label = normalizeLangLabel(repo.primaryLanguage.name);
    langMap.set(label, (langMap.get(label) || 0) + 1);
  }

  const totalCodedRepos = Array.from(langMap.values()).reduce((a, b) => a + b, 0) || 1;
  const topLanguages = Array.from(langMap.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      count,
      pct: Math.round((count / totalCodedRepos) * 100),
    }));

  const recentRepos = repos.slice(0, 3).map((r) => ({
    name: r.name,
    date: formatDateId(r.pushedAt),
    lang: r.primaryLanguage ? normalizeLangLabel(r.primaryLanguage.name) : "Repo",
  }));

  return {
    totalContributions: calendar.totalContributions,
    activeDays,
    longestStreak,
    publicRepos: user.repositories.totalCount,
    topLanguages,
    recentRepos,
    updatedAt: formatDateId(new Date().toISOString()),
  };
}

function renderSvg(stats, mode) {
  const dark = mode === "dark";
  const c = dark
    ? {
        bg: "#12171E",
        card: "#171E27",
        border: "#28303B",
        cardBorder: "#2A3340",
        divider: "#252D38",
        text: "#F0F6FC",
        muted: "#9BA3AE",
        sub: "#8B949E",
        track: "#232B36",
        accent: "#E07A5F",
        sage: "#5FA885",
        barColors: ["#E07A5F", "#5FA885", "#60A5FA", "#C084FC", "#94A3B8"],
      }
    : {
        bg: "#F8F9FB",
        card: "#FFFFFF",
        border: "#D4DCE5",
        cardBorder: "#D8E0E8",
        divider: "#DCE3EC",
        text: "#1F2328",
        muted: "#4B5563",
        sub: "#57606A",
        track: "#E5EAF0",
        accent: "#C85A3F",
        sage: "#2E7D5B",
        barColors: ["#C85A3F", "#2E7D5B", "#2563EB", "#7C3AED", "#64748B"],
      };

  const kpis = [
    { label: "KONTRIBUSI (1 THN)", value: String(stats.totalContributions), accent: c.accent },
    { label: "HARI AKTIF", value: String(stats.activeDays), accent: c.sage },
    { label: "REPO PUBLIK", value: String(stats.publicRepos), accent: c.text },
  ];

  const kpiSvg = kpis
    .map((k, idx) => {
      const x = 32 + idx * 144;
      return `
  <rect x="${x}" y="52" width="134" height="68" rx="9" fill="${c.card}" stroke="${c.cardBorder}" stroke-width="1"/>
  <text x="${x + 14}" y="73" fill="${c.sub}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" letter-spacing="0.6">${escapeXml(k.label)}</text>
  <text x="${x + 14}" y="106" fill="${k.accent}" font-family="ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="26" font-weight="700">${escapeXml(k.value)}</text>`;
    })
    .join("");

  const recentSvg = stats.recentRepos
    .map((repo, idx) => {
      const y = 160 + idx * 24;
      return `
  <circle cx="40" cy="${y - 4}" r="3" fill="${idx === 0 ? c.sage : c.sub}"/>
  <text x="52" y="${y}" fill="${c.text}" font-family="ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="12.5" font-weight="600">${escapeXml(truncate(repo.name, 26))}</text>
  <text x="454" y="${y}" text-anchor="end" fill="${c.sub}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11">${escapeXml(repo.date)}</text>`;
    })
    .join("");

  const maxBarWidth = 368;
  const langSvg = stats.topLanguages
    .map((item, idx) => {
      const y = 74 + idx * 31;
      const barWidth = Math.max(14, Math.round((item.pct / 100) * maxBarWidth));
      const color = c.barColors[idx % c.barColors.length];
      return `
  <text x="500" y="${y}" fill="${c.text}" font-family="ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="12" font-weight="600">${escapeXml(item.name)}</text>
  <text x="868" y="${y}" text-anchor="end" fill="${c.sub}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11">${item.count} repo · ${item.pct}%</text>
  <rect x="500" y="${y + 7}" width="${maxBarWidth}" height="7" rx="3.5" fill="${c.track}"/>
  <rect x="500" y="${y + 7}" width="${barWidth}" height="7" rx="3.5" fill="${color}" class="lang-bar" style="animation-delay: ${(idx * 0.1).toFixed(1)}s"/>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="244" viewBox="0 0 900 244" role="img" aria-label="Ringkasan statistik GitHub shukizen">
  <title>Statistik GitHub @${escapeXml(USERNAME)}</title>
  <style>
    @keyframes barGrow {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }
    .lang-bar {
      transform-box: fill-box;
      transform-origin: left;
      animation: barGrow 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    @media (prefers-reduced-motion: reduce) {
      .lang-bar { animation: none !important; }
    }
  </style>

  <rect x="1" y="1" width="898" height="242" rx="12" fill="${c.bg}" stroke="${c.border}" stroke-width="1.2"/>

  <!-- Header -->
  <text x="32" y="34" fill="${c.sub}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" letter-spacing="0.8">AKTIVITAS LIVE · @${escapeXml(USERNAME)}</text>
  <text x="868" y="34" text-anchor="end" fill="${c.sub}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10.5">Diperbarui ${escapeXml(stats.updatedAt)}</text>

  <!-- Left KPI Cards -->
  ${kpiSvg}

  <!-- Recent Pushes -->
  <text x="32" y="140" fill="${c.sub}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10.5" letter-spacing="0.7">PEMBARUAN REPO TERBARU</text>
  ${recentSvg}

  <!-- Vertical Divider -->
  <line x1="478" y1="52" x2="478" y2="220" stroke="${c.divider}" stroke-width="1"/>

  <!-- Right Language Breakdown -->
  <text x="500" y="56" fill="${c.sub}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10.5" letter-spacing="0.7">DISTRIBUSI BAHASA UTAMA (PER REPO)</text>
  ${langSvg}
</svg>
`;
}

async function main() {
  const stats = await fetchGitHubStats();
  const outDir = resolve(process.cwd(), "dist");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, "stats-dark.svg"), renderSvg(stats, "dark"), "utf8");
  writeFileSync(resolve(outDir, "stats-light.svg"), renderSvg(stats, "light"), "utf8");
  console.log("Generated dist/stats-dark.svg and dist/stats-light.svg:", JSON.stringify(stats));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
