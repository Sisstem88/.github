import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeHtmlAttr(str) {
  return escapeXml(str);
}

function renderBannerSvg(theme, apps, topRightLabel) {
  const isDark = theme === 'dark';
  const c = isDark
    ? {
        bg: '#0D1117',
        border: '#30363D',
        gridV: '#21262D',
        gridH: '#21262D',
        cross: '#484F58',
        muted: '#8B949E',
        tileBg: '#161B22',
        tileBorder: '#30363D',
        monoTop: '#F0F6FC',
        monoBottom: '#8B949E',
        title: '#F0F6FC',
        chipBg: '#161B22',
        chipBorder: '#30363D',
        chipText: '#F0F6FC',
      }
    : {
        bg: '#F5F6F7',
        border: '#DCDFE4',
        gridV: '#DCDFE4',
        gridH: '#E5E7EB',
        cross: '#969BA3',
        muted: '#5A5E66',
        tileBg: '#18191B',
        tileBorder: '#2D3035',
        monoTop: '#F5F6F7',
        monoBottom: '#969BA3',
        title: '#111315',
        chipBg: '#FFFFFF',
        chipBorder: '#DCDFE4',
        chipText: '#111315',
      };

  // Lay out app hairline chips cleanly within x=[0..648]
  const chips = [];
  let cursorX = 0;
  let cursorY = 0;
  const maxWidth = 648;
  const gapX = 10;
  const rowStepY = 28;

  for (const app of apps) {
    const label = String(app.name || '').toUpperCase();
    const width = Math.max(72, Math.round(label.length * 7.6 + 32));
    if (cursorX > 0 && cursorX + width > maxWidth) {
      cursorX = 0;
      cursorY += rowStepY;
    }
    const centerX = cursorX + width / 2;
    const textY = cursorY + 14.5;
    chips.push(
      `    <rect x="${cursorX}" y="${cursorY}" width="${width}" height="22" rx="2" fill="${c.chipBg}" stroke="${c.chipBorder}" />\n` +
        `    <text x="${centerX}" y="${textY}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="10.5" font-weight="600" fill="${c.chipText}">\n` +
        `      ${escapeXml(label)}\n` +
        `    </text>`
    );
    cursorX += width + gapX;
  }

  const extraHeight = cursorY;
  const totalHeight = 200 + extraHeight;
  const crossBottomY = 182 + extraHeight;

  return `<svg viewBox="0 0 880 ${totalHeight}" width="880" height="${totalHeight}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sisstem88 — Tools and apps built by the people who use them">
  <rect x="0.5" y="0.5" width="879" height="${totalHeight - 1}" rx="6" fill="${c.bg}" stroke="${c.border}" />

  <!-- Architectural grid accents -->
  <line x1="168" y1="0.5" x2="168" y2="${totalHeight - 0.5}" stroke="${c.gridV}" stroke-dasharray="3 4" />
  <line x1="0.5" y1="36" x2="879.5" y2="36" stroke="${c.gridH}" />
  <g stroke="${c.cross}" stroke-width="1">
    <line x1="16" y1="18" x2="26" y2="18" />
    <line x1="21" y1="13" x2="21" y2="23" />
    <line x1="854" y1="${crossBottomY}" x2="864" y2="${crossBottomY}" />
    <line x1="859" y1="${crossBottomY - 5}" x2="859" y2="${crossBottomY + 5}" />
  </g>

  <!-- Top bar metadata -->
  <text x="196" y="23" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="11" font-weight="600" letter-spacing="2.2" fill="${c.muted}">
    INDEPENDENT OPEN-SOURCE LAB
  </text>
  <text x="844" y="23" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="11" font-weight="500" letter-spacing="1.6" fill="${c.muted}">
    ${escapeXml(topRightLabel)}
  </text>

  <!-- SS88 Obsidian Squircle Monogram -->
  <g transform="translate(42 62)">
    <rect x="1.5" y="1.5" width="81" height="81" rx="19" fill="${c.tileBg}" stroke="${c.tileBorder}" stroke-width="1.25" />
    <g transform="translate(14 14) scale(2)">
      <path d="M12.2 3.5H5.8C4.8 3.5 4 4.3 4 5.3V6.9C4 7.9 4.8 8.7 5.8 8.7H10.4C11.4 8.7 12.2 9.5 12.2 10.5V11.2C12.2 12.2 11.4 13 10.4 13H4" stroke="${c.monoTop}" stroke-width="2.1" stroke-linecap="square" />
      <path d="M24 3.5H17.6C16.6 3.5 15.8 4.3 15.8 5.3V6.9C15.8 7.9 16.6 8.7 17.6 8.7H22.2C23.2 8.7 24 9.5 24 10.5V11.2C24 12.2 23.2 13 22.2 13H15.8" stroke="${c.monoTop}" stroke-width="2.1" stroke-linecap="square" />
      <rect x="4.2" y="15.8" width="7.8" height="4.2" rx="1.6" stroke="${c.monoBottom}" stroke-width="2" />
      <rect x="4.2" y="20" width="7.8" height="4.5" rx="1.7" stroke="${c.monoBottom}" stroke-width="2" />
      <rect x="16" y="15.8" width="7.8" height="4.2" rx="1.6" stroke="${c.monoBottom}" stroke-width="2" />
      <rect x="16" y="20" width="7.8" height="4.5" rx="1.7" stroke="${c.monoBottom}" stroke-width="2" />
    </g>
  </g>

  <!-- Title & Tagline -->
  <text x="196" y="106" font-family="ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif" font-size="42" font-weight="700" letter-spacing="-1" fill="${c.title}">
    Sisstem88
  </text>
  <text x="196" y="138" font-family="ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif" font-size="16" font-weight="400" fill="${c.muted}">
    Tools and apps built by the people who use them.
  </text>

  <!-- Bottom hairline chips -->
  <g transform="translate(196 156)">
${chips.join('\n\n')}
  </g>
</svg>
`;
}

function renderReadme({ assetsPrefix, apps, meta }) {
  const countLabel = `${String(apps.length).padStart(2, '0')} APPS`;
  const rows = apps
    .map((app) => {
      const url = `https://github.com/${app.repo}`;
      const desc = String(app.description || '').replace(/\|/g, '\\|');
      const focus = escapeHtmlAttr(app.focus || '').replace(/\|/g, '\\|');
      const platforms = String(app.platforms || '').replace(/\|/g, '\\|');
      const status = String(app.status || 'Active').replace(/\|/g, '\\|');
      return `| **[${app.name}](${url})** | ${desc} | ${focus} | ${platforms} | ${status} |`;
    })
    .join('\n');

  return `<!-- Generated from apps.json via \`npm run generate\` — edit apps.json to update apps and banners. -->
<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="${assetsPrefix}banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="${assetsPrefix}banner-light.svg" />
  <img alt="Sisstem88 — Tools and apps built by the people who use them" src="${assetsPrefix}banner-light.svg" width="100%" />
</picture>

<br />

<p align="center">
  <sub><strong>${countLabel}</strong> &nbsp;&middot;&nbsp; <strong>LOCAL-FIRST</strong> &nbsp;&middot;&nbsp; <strong>BUILT BY USERS</strong> &nbsp;&middot;&nbsp; <strong>OPEN SOURCE</strong></sub>
</p>

</div>

---

### What is Sisstem88?

Sisstem88 is where I build the software I wish already existed.

The idea is simple: **tools and apps built by the people who use them.** Instead of putting up with bloated, subscription-locked apps that harvest your data or stop working when your internet drops, every project here starts with a real day-to-day workflow gap on my own desk. When software is shaped directly by the person relying on it, it stays fast, focused, and honest.

Every repository is published open-source so you can download it, run it locally on your own machine, inspect how it works, and adapt it to fit your own setup.

---

### How Software Is Built Here

| Principle | What It Means in Practice |
| :--- | :--- |
| **Local-First by Default** | Your files and data stay on your own machine. Software should load quickly, run offline, and never depend on someone else's server staying online. |
| **Built by Its Users** | Every tool starts with a genuine workflow problem or daily annoyance. Features earn their place through real use rather than checklist bloat. |
| **Calm and Transparent** | Clean interfaces, sensible defaults, and straightforward code you can read and understand without a manual. |
| **Open Blueprints** | Everything here is shared openly. Inspect how it works, fork the code, and modify it to suit your own workflow. |

---

### Application Suite

> Explore the suite launcher at **[sisstem88.github.io](https://sisstem88.github.io/)**

| Application | What It Does | Focus | Platforms | Status |
| :--- | :--- | :--- | :--- | :--- |
${rows}

---

### About Me

* **Who I Am:** I'm **James Edwards** ([@AnxAnd](https://github.com/AnxAnd)), an independent builder based in the United Kingdom. I started Sisstem88 to build focused, local-first software that solves real day-to-day workflow problems without subscriptions, accounts, or clutter.
* **How I Build:** Every app starts with a workflow gap I run into myself. I define the product direction, calm interface, and local-first standards upfront, then pair with AI-driven coding to rapidly prototype, build, and refine local-first applications using **Tauri**, **Rust**, **TypeScript**, and **Node.js**.
* **What I Want From Sisstem88:** I want to put genuinely useful, free tools into people's hands while maintaining a transparent portfolio of shipped work — and connect with fellow builders, users, and collaborators along the way.

---

### Licences and Contributions

Sisstem88 is an independent solo lab, not a commercial software vendor. I build these tools to solve real problems first and share them openly in case they help someone else.

* **Licences:** Projects here are released under open-source licences such as **GPLv3** and **MIT**. You are free to download, run, study, and modify the software for personal or business use in line with each project's licence. Check each repository's \`LICENSE\` file for exact details.
* **Feedback and Ideas:** If you spot a bug, have an idea to make a tool sharper, or want to share how you adapted something, feel free to open an issue or pull request in the relevant repository.

---

<div align="center">

*${meta.footerTagline}*

</div>
`;
}

const config = JSON.parse(await fs.readFile(path.join(ROOT_DIR, 'apps.json'), 'utf8'));
const apps = Array.isArray(config.apps) ? config.apps : [];
const meta = config.meta || {};
const topRightLabel = meta.topRightLabel || 'LOCAL-FIRST · OPEN SOURCE';

await fs.mkdir(path.join(ROOT_DIR, 'assets'), { recursive: true });
await fs.mkdir(path.join(ROOT_DIR, 'profile'), { recursive: true });

await Promise.all([
  fs.writeFile(
    path.join(ROOT_DIR, 'assets', 'banner-dark.svg'),
    renderBannerSvg('dark', apps, topRightLabel),
    'utf8'
  ),
  fs.writeFile(
    path.join(ROOT_DIR, 'assets', 'banner-light.svg'),
    renderBannerSvg('light', apps, topRightLabel),
    'utf8'
  ),
  fs.writeFile(
    path.join(ROOT_DIR, 'README.md'),
    renderReadme({ assetsPrefix: './assets/', apps, meta }),
    'utf8'
  ),
  fs.writeFile(
    path.join(ROOT_DIR, 'profile', 'README.md'),
    renderReadme({ assetsPrefix: '../assets/', apps, meta }),
    'utf8'
  ),
]);

console.log(`Generated banners and READMEs for ${apps.length} apps (${apps.map((a) => a.name).join(', ')}).`);
