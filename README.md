<div align="center">

# </> Developer Portfolio

**A fast, minimal, and fully themeable developer portfolio — configured from a single file.**

<br />

<a href="https://github.com/ikrdikhit/ikrdikhit.github.io/stargazers">
  <img src="https://img.shields.io/github/stars/ikrdikhit/ikrdikhit.github.io?style=for-the-badge&logo=starship&color=f3c94e&logoColor=f3c94e&labelColor=111111" alt="GitHub Stars" />
</a>
&nbsp;
<a href="https://github.com/ikrdikhit/ikrdikhit.github.io/forks">
  <img src="https://img.shields.io/github/forks/ikrdikhit/ikrdikhit.github.io?style=for-the-badge&logo=git&color=9A9A9A&logoColor=9A9A9A&labelColor=111111" alt="GitHub Forks" />
</a>
&nbsp;
<a href="https://github.com/ikrdikhit/ikrdikhit.github.io/issues">
  <img src="https://img.shields.io/github/issues/ikrdikhit/ikrdikhit.github.io?style=for-the-badge&logo=github&color=9A9A9A&logoColor=9A9A9A&labelColor=111111" alt="GitHub Issues" />
</a>
&nbsp;
<img src="https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=339933&labelColor=111111" alt="Node.js 18+" />
&nbsp;
<img src="https://img.shields.io/badge/license-MIT-9A9A9A?style=for-the-badge&labelColor=111111" alt="MIT License" />

<br /><br />

<a href="https://github.com/sponsors/ikrdikhit">
  <img src="https://img.shields.io/badge/Sponsor-EA4AAA?style=for-the-badge&logo=githubsponsors&logoColor=white&labelColor=111111" alt="Sponsor on GitHub" />
</a>
&nbsp;
<a href="https://buymeacoffee.com/dikhit">
  <img src="https://img.shields.io/badge/Buy_Me_a_Coffee-FBBF24?style=for-the-badge&logo=buymeacoffee&logoColor=111111&labelColor=111111" alt="Buy Me a Coffee" />
</a>

<br /><br />

<img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=61DAFB&labelColor=111111" />
&nbsp;
<img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=646CFF&labelColor=111111" />
&nbsp;
<img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=3178C6&labelColor=111111" />
&nbsp;
<img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=06B6D4&labelColor=111111" />

<br /><br />

> 📖 **Complete configuration reference →** **[CONFIGURATION.md](./CONFIGURATION.md)**

<br />

</div>

---

> [!WARNING]
> **The built-in `light` theme is currently broken** and produces incorrect colours across several components. Use `dark` or `catppuccin`. If you need a light theme, defining a custom one takes about 30 seconds — see [Adding a New Theme](./CONFIGURATION.md#adding-a-new-theme).

---

## Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#%EF%B8%8F-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [⚙️ Configuration](#%EF%B8%8F-configuration)
- [📝 Adding Content](#-adding-content)
  - [Blog Post](#adding-a-blog-post)
  - [Project](#adding-a-project)
  - [Writing Markdown](#writing-markdown)
- [🗂️ Pages Reference](#%EF%B8%8F-pages-reference)
- [🏗️ Architecture](#%EF%B8%8F-architecture)
- [🚢 Build & Deployment](#-build--deployment)
- [🎨 Customisation Tips](#-customisation-tips)
- [❓ FAQ](#-faq)

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

**🎨 &nbsp;Theming**

- Zero-flash theme switching via inline `<script>` + CSS variables — no flicker on any reload
- Ships with `dark` and `catppuccin` themes
- Add a new theme with one config object, no component changes
- User preference persisted to `localStorage`

**📝 &nbsp;Blog & Projects**

- Build-time Markdown rendering, with each page’s content loaded on demand
- GitHub Flavored Markdown with alerts, footnotes, math, and Mermaid
- Syntax highlighting and copy buttons for fenced code
- Special `poem` fence for literary / poetic formatting
- Reading-time estimate on every article
- Configurable project galleries with full-screen image viewing and zoom
- Optional UPI QR and copyable UPI ID on the Links page

</td>
<td width="50%" valign="top">

**🔍 &nbsp;SEO**

- Per-page `<title>`, Open Graph, Twitter Cards
- JSON-LD structured data: `Person`, `WebSite`, `BlogPosting`
- Auto-generated `sitemap.xml` and `robots.txt` at build time
- Canonical URLs on every page

**⚡ &nbsp;Performance & Accessibility**

- Self-hosted fonts with preload hints
- Lazy-loaded routes with instant navigation loading indicator
- Accessible by default: focus traps, ARIA labels, skip-to-content, `prefers-reduced-motion`
- Collapsible table of contents with scroll-aware section links
- Single-file configuration (`src/data/config.ts`)

</td>
</tr>
</table>

---

## 🛠️ Tech Stack

<div align="center">

![Tech Stack](https://skillicons.dev/icons?i=react,vite,ts,tailwind,md&theme=dark)

</div>

<br />

| Layer            | Technology                                                                                                                            | Notes                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| **UI Framework** | ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) React 19                            | Concurrent features, lazy routes                   |
| **Build Tool**   | ![Vite](https://img.shields.io/badge/Vite-1a1a2e?style=flat-square&logo=vite&logoColor=646CFF) Vite 6                                 | Static asset generation and route splitting           |
| **Language**     | ![TypeScript](https://img.shields.io/badge/TypeScript-1a1a2e?style=flat-square&logo=typescript&logoColor=3178C6) TypeScript 5.8       | Source type checking                             |
| **Styling**      | ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-1a1a2e?style=flat-square&logo=tailwindcss&logoColor=06B6D4) Tailwind CSS v4     | CSS-first `@theme` config, no `tailwind.config.js` |
| **Routing**      | ![React Router](https://img.shields.io/badge/React_Router-1a1a2e?style=flat-square&logo=reactrouter&logoColor=CA4245) React Router v7 | Lazy-loaded pages, conditional routes              |
| **Animation**    | CSS transitions and native dialogs | Supports reduced motion |
| **Markdown**     | Unified, Remark, and Rehype | Build-time rendering and sanitization |
| **Highlighting** | Highlight.js | Build-time language highlighting |
| **SEO**          | `react-helmet-async`                                                                                                                  | JSON-LD, OG, Twitter Cards                         |
| **Icons**        | `react-icons` — Phosphor set                                                                                                          | Tree-shakeable per icon                            |
| **Sitemap**      | Vite asset plugin | Uses the site and content config |

---

## 📁 Project Structure

```
.
├── public/
│   ├── blogs/               ← Markdown files for blog posts
│   ├── projects/            ← Markdown files for projects
│   ├── img/                 ← Card images (WebP recommended)
│   ├── fonts/               ← Self-hosted woff2 font files
│   ├── pfp.webp             ← Profile picture  (LCP element — keep < 200 KB)
│   └── favicon.*
│
├── src/
│   ├── components/
│   │   ├── ArticleLayout.tsx    ← Article reading layout
│   │   ├── BasePopup.tsx        ← Accessible modal (focus trap, Escape, focus restore)
│   │   ├── BlogCard.tsx         ← Blog list card
│   │   ├── ContactPopup.tsx     ← Contact details modal
│   │   ├── ErrorBoundary.tsx    ← Top-level error boundary
│   │   ├── Loading.tsx          ← Route-transition loading dots
│   │   ├── ProjectCard.tsx      ← Project grid / text-list card
│   │   ├── ProjectPopup.tsx     ← Project preview modal
│   │   ├── SearchPage.tsx       ← Generic searchable + filterable list page
│   │   ├── SEO.tsx              ← Per-page Helmet SEO + JSON-LD structured data
│   │   ├── TableOfContents.tsx  ← Scroll-aware collapsible TOC sidebar
│   │   └── ThemeSwitcher.tsx    ← Theme picker popup
│   │
│   ├── content/               ← Shared Markdown presentation and styles
│   ├── context/
│   │   └── ThemeContext.tsx     ← Theme state, CSS var injection, localStorage
│   │
│   ├── data/
│   │   ├── config.ts            ← ★  PRIMARY CONFIG — start here
│   │   ├── blogs.ts             ← Blog post metadata array
│   │   └── projects.ts          ← Project metadata array
│   │
│   ├── pages/
│   │   ├── Home.tsx · AboutMe.tsx · BlogList.tsx · BlogPost.tsx
│   │   └── ProjectCatalogue.tsx · Project.tsx · Links.tsx · NotFound.tsx
│   │
│   ├── App.tsx          ← Router setup, lazy loading, navigation loader
│   ├── main.tsx         ← React root and providers
│   ├── index.css        ← Theme tokens and shared UI styles
│   └── vite-env.d.ts
│
├── scripts/
│   ├── renderMarkdown.ts    ← Markdown parsing and sanitization
│   └── siteAssets.ts        ← Generated content, metadata, and QR
│
├── index.html           ← HTML template and font preload hints
├── vite.config.ts       ← Vite setup and theme initialization
└── package.json
```

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18+.

```bash
# 1. Clone
git clone https://github.com/ikrdikhit/ikrdikhit.github.io.git your_preferred_name
cd your_preferred_name

# 2. Install
npm install

# 3. Run — opens at http://localhost:3000
npm run dev
```

### All Scripts

| Command             | What it does                                                   |
| ------------------- | -------------------------------------------------------------- |
| `npm run dev`       | Start dev server with HMR on port 3000                         |
| `npm run build`     | Build the site and generate static assets in `dist/` |
| `npm run preview`   | Serve the production build locally                             |
| `npm run typecheck` | `tsc --noEmit` without building                                |
| `npm run format`    | Prettier over the whole project                                |
| `npm run clean`     | `rm -rf dist/`                                                 |


---

## ⚙️ Configuration

All personalisation lives in **`src/data/config.ts`** — name, bio, themes, social links, feature flags, skills, experience. You should rarely need to touch a component for routine changes.

> ### 📖 [Full field-by-field reference → CONFIGURATION.md](./CONFIGURATION.md)

Here is a quick map of what lives where:

| File                               | Controls                                                           |
| ---------------------------------- | ------------------------------------------------------------------ |
| `src/data/config.ts`               | Name, bio, hero, links, themes, flags, skills, experience, stats   |
| `src/data/blogs.ts`                | Blog post metadata: slug, title, date, tags, featured              |
| `src/data/projects.ts`             | Project metadata: slug, title, URLs, type, display style           |
| `src/content/markdown.css` | Markdown styles and syntax colors |
| `src/index.css`                    | `@theme` CSS variable tokens, shared UI styles, font faces   |
| `vite.config.ts`                   | Bundle splitting, Vite plugins (robots, webmanifest, theme script) |

---

## 📝 Adding Content

### Adding a Blog Post

**1.** Write your post at `public/blogs/your-post-slug.md`.

**2.** Register it in `src/data/blogs.ts`:

```ts
{
  slug: 'your-post-slug',           // → URL: /blogs/your-post-slug
  title: 'Your Post Title',
  description: 'One-sentence summary for cards and meta tags.',
  image: 'card-image.webp',         // filename only — lives in public/img/
  markdownFile: 'your-post-slug.md',
  date: '2024-06-15',               // YYYY-MM-DD — used for sorting and SEO dates
  tags: ['tech', 'guide'],          // first 2 shown on the card; all usable as filters
  featured: true,                   // true → also shown on the homepage
}
```

**3.** Drop `card-image.webp` into `public/img/` — 16:9 at ~800×450 px WebP is ideal.

The post will appear in the blog list, on the homepage (if `featured: true`), and will receive a sitemap entry on the next build automatically.

---

### Adding a Project

**1.** Write `public/projects/your-project-slug.md`.

**2.** Register it in `src/data/projects.ts`:

```ts
{
  slug: 'your-project-slug',        // → URL: /projects/your-project-slug
  title: 'My Project',
  description: 'What it does and why it matters.',
  image: 'my-project.webp',         // filename only — lives in public/img/
  markdownFile: 'your-project-slug.md',
  previewUrl: 'https://live-demo.com',
  sourceUrl: 'https://github.com/you/repo',
  type: 'project',                  // freeform label: 'tool', 'showcase', 'experiment', …
  tags: ['react', 'typescript'],
  featured: true,
  displayStyle: 'image',            // 'image' = thumbnail card · 'text' = minimal row
}
```

---

Add `gallery` entries with `src`, `alt`, and optional `caption` and `thumbnail`. The cover appears first and each image keeps its proportions. Omit `markdownFile` or set it to `null` for a project without a write-up. See the [project configuration example](./CONFIGURATION.md#projects-projectsts).

### Writing Markdown

Write long-form content in `public/blogs/` or `public/projects/`. Both use the same renderer for GitHub Flavored Markdown, syntax-highlighted code, footnotes, alerts, emoji, math, Mermaid, and safe HTML. See [Markdown features](./CONFIGURATION.md#markdown-features) for examples.

### Enabling UPI

Set `SOCIAL_LINKS.upiId` in `src/data/config.ts` and rebuild. The Links page will show a payment dialog with the generated QR and a copy button. Set the value to `null` to hide it.

---

## 🗂️ Pages Reference

| Route           | Component              | Description                                                |
| --------------- | ---------------------- | ---------------------------------------------------------- |
| `/`             | `Home.tsx`             | Hero, info strip, featured projects, featured writings     |
| `/about`        | `AboutMe.tsx`          | Story, skills grid, experience timeline, know-more section |
| `/projects`     | `ProjectCatalogue.tsx` | Searchable + filterable project grid with popup preview    |
| `/projects/:id` | `Project.tsx`          | Full project article with live preview + source buttons    |
| `/blogs`        | `BlogList.tsx`         | Searchable + filterable blog list, sorted newest-first     |
| `/blogs/:id`    | `BlogPost.tsx`         | Full blog post with scroll progress bar + floating TOC     |
| `/links`        | `Links.tsx`            | Linktree-style social links page                           |
| `*`             | `NotFound.tsx`         | 404 — `noindex`                                            |

Pages are added and removed based on `showBlog`, `showProjects`, and `showLinks` in `PERSONAL_INFO`. Setting `showBlog: false` removes both `/blogs` and `/blogs/:id` from the router entirely — they don't just hide, they cease to exist as routes.

---

## 🏗️ Architecture

### 🎨 Theme System — zero flash, guaranteed

The system is built around one hard constraint: no colour flash, ever, even on hard refresh.

**1 — Build time:** `vite.config.ts`'s `themeScriptPlugin` serialises the entire `THEMES` map into a minimal inline `<script>` and injects it at `<head-prepend>`, before any stylesheet or React bundle.

**2 — Before first paint:** that script reads `localStorage.getItem('theme')`, finds the matching CSS variable map, and calls `document.documentElement.style.setProperty()` for all tokens synchronously. The browser applies these before drawing a single pixel.

**3 — After React mounts:** `ThemeProvider` reads the same key and calls `applyTheme()` on change. Since the DOM already has the correct values, this is a no-op on first load and a seamless transition on user action.

**4 — CSS consumption:** `src/index.css` declares an `@theme` block mapping Tailwind utilities (`bg-base`, `text-t-primary`, `border-border`, …) to CSS variables. No component ever hardcodes a colour.

### 🔍 SEO System

`SEO.tsx` wraps `react-helmet-async` and injects a complete set of meta tags per page in a single call: `<title>`, description, keywords, canonical link, full Open Graph tags, Twitter Card tags, article publication dates, and three JSON-LD blocks (`Person`, `WebSite`, and `BlogPosting` for articles). `vite.config.ts` emits `robots.txt` and `sitemap.xml` automatically on every production build.

### 🔤 Font Loading

The site self-hosts DM Sans and Playfair Display. The homepage preloads the font files it uses in the first view.

### 📄 Articles and Projects

`scripts/renderMarkdown.ts` generates sanitized HTML and heading metadata at build time. The article reader and the project showcase share `MarkdownBody.tsx` and a responsive table of contents with a saved desktop visibility preference. Visual components for the project gallery and zoom viewer live in `src/components/project/`.

---

## 🚢 Build & Deployment

```bash
npm run build
# Deploy the generated dist/ directory
```

The build writes an HTML entry for each enabled route, including configured articles and projects. Serve directory indexes so direct visits receive the correct page title before JavaScript loads. Cloudflare Pages serves the generated `404.html` for missing routes.

<br />

| Platform                                                                                                                                   | Setup                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| ![Vercel](https://img.shields.io/badge/Vercel-000?style=flat-square&logo=vercel&logoColor=white) **Vercel**                                | Zero config — Vite is auto-detected                       |
| ![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white) **Netlify**                         | Generated route indexes and a custom 404               |
| ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-181717?style=flat-square&logo=github&logoColor=white) **GitHub Pages**           | Use `vite-plugin-gh-pages` or a GitHub Actions workflow   |
| ![Cloudflare](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white) **Cloudflare Pages** | Build command: `npm run build` · Output directory: `dist` |

---

## 🎨 Customisation Tips

**Changing fonts** — Replace the `.woff2` files in `public/fonts/`, update the `@font-face` rules in `src/index.css`, and update the `<link rel="preload">` hints in `index.html`. Full procedure in [CONFIGURATION.md → Fonts](./CONFIGURATION.md#fonts).

**Changing the profile picture** — Replace `public/pfp.webp`, or update `profilePicture` in `PERSONAL_INFO`. Size and format guidance in [CONFIGURATION.md → Profile Picture](./CONFIGURATION.md#profile-picture).

**Adding or changing a theme** — Add a new object to `THEMES` in `config.ts` and set `ACTIVE_THEME` to its key. What each of the 11 tokens controls is explained token-by-token in [CONFIGURATION.md → Themes In Depth](./CONFIGURATION.md#themes-in-depth). The built-in `light` theme is currently broken — define a new one instead.

**Changing syntax colors** — See [Syntax Highlighting](./CONFIGURATION.md#syntax-highlighting).

---

## ❓ FAQ

<details>
<summary><strong>When does Markdown load?</strong></summary>

Vite compiles Markdown at build time. The browser fetches the rendered article or project when its page opens.

</details>

<details>
<summary><strong>How do I add a completely custom page?</strong></summary>
<br />

Create `src/pages/Gallery.tsx`, add a lazy import in `App.tsx` (`const Gallery = lazy(() => import('./pages/Gallery'))`), add a `<Route path="/gallery" element={<Gallery />} />` inside the `<Routes>` block, and optionally add the path to `staticRoutes` in `scripts/siteAssets.ts` so it gets a sitemap entry.

</details>

<details>
<summary><strong>The TOC isn't showing on my blog post. Why?</strong></summary>
<br />

The contents appear when the document has a rendered heading. A heading inside a code example stays part of the example.

</details>

<details>
<summary><strong>A code block is rendering without syntax highlighting. Why?</strong></summary>
<br />

Check the language identifier in the opening fence. Unknown languages are displayed as plain code. See [Syntax Highlighting](./CONFIGURATION.md#syntax-highlighting).

</details>

---

<div align="center">

<br />

Made with ♥ by **[Dikhit Das](https://github.com/ikrdikhit)**

<br />

_If this saved you time, a ⭐ goes a long way — it genuinely helps others find it._

<br />

</div>
