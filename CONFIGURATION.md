<div align="center">

# ⚙️ Configuration Reference

**A complete, field-by-field guide to every configurable aspect of the portfolio.**

<br />

<a href="./README.md">
  <img src="https://img.shields.io/badge/%E2%86%90_Back_to_README-111111?style=for-the-badge&logoColor=white" alt="Back to README" />
</a>
&nbsp;
<img src="https://img.shields.io/badge/Primary_Config-src%2Fdata%2Fconfig.ts-646CFF?style=for-the-badge&logo=typescript&logoColor=white&labelColor=111111" alt="Primary config file" />

<br /><br />

> Start with `src/data/config.ts` for the most common changes.
> Refer to the later sections for theming, fonts, syntax highlighting, and build behaviour.

<br />

</div>

---

> [!WARNING]
> **The built-in `light` theme is currently broken.** Do not set `ACTIVE_THEME = 'light'` or allow users to select it. See [Adding a New Theme](#adding-a-new-theme) to define a working light palette from scratch — it only requires one config object.

---

This document covers every configurable aspect of the portfolio, organised by area of concern.

---

## Table of Contents

- [Primary Config File (`config.ts`)](#primary-config-file-configts)
  - [PERSONAL_INFO](#personal_info)
  - [THEMES](#themes)
  - [ACTIVE_THEME](#active_theme)
  - [SKILLS](#skills)
  - [EXPERIENCE](#experience)
  - [STATS](#stats)
  - [SOCIAL_LINKS](#social_links)
  - [MISC_INFO](#misc_info)
- [Blog Posts (`blogs.ts`)](#blog-posts-blogsts)
- [Projects (`projects.ts`)](#projects-projectsts)
- [Themes In Depth](#themes-in-depth)
  - [All 11 Colour Tokens Explained](#all-11-colour-tokens-explained)
  - [Adding a New Theme](#adding-a-new-theme)
  - [Theme Switcher Visibility](#theme-switcher-visibility)
- [Syntax Highlighting](#syntax-highlighting)
  - [Changing the Highlight Theme](#changing-the-highlight-theme)
- [Markdown Features](#markdown-features)
  - [Supported GFM Elements](#supported-gfm-elements)
  - [Poem Blocks](#poem-blocks)
  - [Markdown Visual Styles](#markdown-visual-styles)
- [Fonts](#fonts)
  - [Changing or Adding a Font](#changing-or-adding-a-font)
  - [Font Preload Hints](#font-preload-hints)
- [Hero Headline Syntax](#hero-headline-syntax)
- [Feature Flags](#feature-flags)
- [CSS Theme Tokens (`index.css`)](#css-theme-tokens-indexcss)
- [Table of Contents Component](#table-of-contents-component)
- [Sitemap Configuration](#sitemap-configuration)
- [Build & Bundle Configuration](#build--bundle-configuration)
- [Vite Plugins](#vite-plugins)
- [Profile Picture](#profile-picture)

---

## Primary Config File (`config.ts`)

**Location:** `src/data/config.ts`

This is the single file you should reach for first. It exports six named constants that feed the entire application. No other file should need editing for routine personalisation.

---

### PERSONAL_INFO

The most important object. Every field is described below with its type, where it renders, and what happens when you change it.

```ts
export const PERSONAL_INFO = {
  name: 'Dikhit Das',
```

**Type:** `string`. Used in page `<title>` tags (e.g. `"About Me | Dikhit Das"`), the JSON-LD `Person` schema, the Open Graph `site_name` meta tag, the footer, and the contact popup heading. Change this first.

```ts
  namealt: 'Dikhit',
```

**Type:** `string`. The short version of your name, used only in the hero section greeting: `"Hi, I'm Dikhit"`. Useful if your full name is long or formal.

```ts
  role: 'Developer',
```

**Type:** `string`. Used in the default SEO description (`"Portfolio of X, a Developer specialising in…"`), in the JSON-LD `Person.jobTitle` field, and in SEO component fallback text. It does not appear in any visible UI element by default.

```ts
  email: 'dikhitdas@outlook.com',
```

**Type:** `string`. Rendered as a clickable `mailto:` link inside the contact popup. Also used by the `SOCIAL_LINKS.email` field (they are separate; `PERSONAL_INFO.email` powers the popup, `SOCIAL_LINKS.email` powers the links page).

```ts
  location: 'India',
  remoteAvailable: true,
```

**Type:** `string` and `boolean`. Both render in the homepage info section and inside the contact popup. When `remoteAvailable` is `true`, the text `"(Remote Available)"` appears next to the location in the popup, and `"Remote Available"` appears as a secondary line under the location on the homepage.

```ts
  bio: 'Developer that\'s also interested in...',
```

**Type:** `string`. The short tagline shown under the hero headline on the homepage. Also used as the default `<meta name="description">` for pages that don't set their own description.

```ts
  about: 'I\'m Dikhit, a developer and designer...',
```

**Type:** `string`. The longer personal paragraph rendered under the "My Story" heading on the About Me page. This can be multiple sentences and is not length-limited.

```ts
  knowMore: [
    'First paragraph.',
    'Second paragraph.',
  ],
```

**Type:** `string[]`. Each string becomes a separate `<p>` in the "Know More" section at the bottom of the About Me page. Add as many strings as you like.

```ts
  profilePicture: '/pfp.webp',
```

**Type:** `string`. The path, relative to `public/`, of your profile picture. It renders in four places: the About Me page (desktop static + mobile animated), the Links page (circular avatar), the SEO fallback og:image, and the JSON-LD schema. See the [Profile Picture](#profile-picture) section for format and size guidance.

```ts
  baseUrl: 'https://ikrdikhit.is-a.dev',
```

**Type:** `string`. **No trailing slash.** Used to construct absolute URLs for canonical links, Open Graph `og:url`, sitemap entries, and the `robots.txt` sitemap reference. This must be your actual deployment domain for SEO to work correctly.

```ts
  twitterHandle: '@ikrdikhit',
```

**Type:** `string`. Used in `twitter:creator` and `twitter:site` meta tags. Must include the `@` symbol.

```ts
  resumeUrl: null as string | null,
```

**Type:** `string | null`. When set to a path like `'/resume.pdf'`, a download button appears next to the "Tech Stack & Skills" heading on the About Me page. When `null`, the button is hidden entirely. Drop your PDF into `public/` and reference it here.

```ts
  careerStartYear: 2020,
```

**Type:** `number`. Used to auto-calculate the "Years building" stat: `new Date().getFullYear() - careerStartYear`. Update this once and it stays accurate forever.

```ts
  showContactButton: true,
  contactButtonLabel: 'Hire Me',
  contactDescription: '...',
```

`showContactButton` (**`boolean`**) controls whether the contact CTA button appears on the homepage and the About Me page (where it has a scroll-hide behaviour). `contactButtonLabel` sets the button text. `contactDescription` is the subtitle paragraph inside the contact popup modal — it should be one or two sentences about your availability.

```ts
  showStatus: true,
  statusLabel: 'Open for freelance projects',
```

`showStatus` (**`boolean`**) controls a pulsing green availability badge inside the contact popup. When `true`, an animated green dot appears alongside a briefcase icon and the `statusLabel` text. Set to `false` when you're not taking work.

```ts
  heroHeadline: 'I like {breaking} stuff till I make something {worthy}.',
```

**Type:** `string`. The large headline on the homepage. Words and phrases wrapped in `{curly braces}` are rendered in Playfair Display italic. Everything outside braces uses DM Sans bold. See [Hero Headline Syntax](#hero-headline-syntax) for full details.

```ts
  footerText: 'Thank You for Visiting <3',
```

**Type:** `string`. Plain text rendered in the homepage footer. HTML is not escaped — do not put user-generated content here.

```ts
  showBlog: true,
  showProjects: true,
  showLinks: true,
```

**Type:** `boolean`. Feature flags covered in detail under [Feature Flags](#feature-flags).

---

### THEMES

```ts
export const THEMES: Record<string, Theme> = {
  dark: { ... },
  light: { ... },
  catppuccin: { ... },
};
```

A dictionary of all available themes. The key (e.g. `'dark'`) is the theme's identifier stored in `localStorage` and referenced by `ACTIVE_THEME`. The value is a `Theme` object with exactly 11 colour tokens. See [Themes In Depth](#themes-in-depth) for what each token controls and how to add your own.

---

### ACTIVE_THEME

```ts
export const ACTIVE_THEME = 'dark';
```

**Type:** `string`. Must match a key in `THEMES`. This controls two things simultaneously: the theme applied before React mounts (via the inline script in `index.html`, generated by `vite.config.ts`), and the fallback theme if a user has no preference stored in `localStorage`. Changing this line is all you need to do to switch the default.

> **⚠️ Known issue:** The built-in `light` theme is currently broken and will produce incorrect colours across several components. Do not set `ACTIVE_THEME = 'light'` or allow users to select it. If you need a light theme, define a new one from scratch using the guide in [Adding a New Theme](#adding-a-new-theme) — a working light palette will give you full control over the tokens anyway.

There is also a static snapshot exported for direct use in components that need a colour value outside of React's render cycle:

```ts
export const THEME = THEMES[ACTIVE_THEME];
```

The reading progress bar uses the active theme’s CSS accent variable.

---

### SKILLS

```ts
export const SKILLS = {
  frontend: 'React, Next.js, TypeScript, Tailwind CSS, Bootstrap, HTML, CSS, JavaScript',
  backend: 'Node.js, Python, PHP, MongoDB, PostgreSQL',
  design: 'Figma, GIMP, Typography, UI/UX, Prototyping',
  other: 'Git, Vercel, Lua, Bash, Linux, Motion Graphics, Photo/Video Editing, Sprites',
};
```

Each value is a comma-separated string rendered as plain text. These four keys (`frontend`, `backend`, `design`, `other`) are hardcoded by name in `AboutMe.tsx` — if you rename a key here, you must also rename the corresponding destructured key in the `AboutMe.tsx` skills grid:

```tsx
// In AboutMe.tsx — update this array if you rename SKILLS keys
[
  { label: 'Frontend', value: SKILLS.frontend },
  { label: 'Design', value: SKILLS.design },
  { label: 'Backend', value: SKILLS.backend },
  { label: 'Other', value: SKILLS.other },
];
```

The label (e.g. `'Frontend'`) is the heading displayed above each skill string and is independent of the key name.

---

### EXPERIENCE

```ts
export const EXPERIENCE = [
  {
    role: 'Freelancing',
    company: 'Independent',
    period: 'Present',
    description: '...',
    isCurrent: true,
  },
];
```

An array of job objects rendered as a vertical timeline on the About Me page. The array renders in order from top to bottom, so put the most recent entry first. Each object has five fields:

`role` — the job title, displayed in a larger weight. `company` — shown in smaller uppercase tracking below the title. `period` — a freeform string (e.g. `'2022 – Present'` or `'Jan 2021 – Mar 2023'`), right-aligned in the timeline. `description` — a paragraph of plain text. `isCurrent` — controls the timeline dot: `true` gives a filled white dot, `false` gives a hollow dot in the border colour.

---

### STATS

```ts
export const STATS = [
  { label: 'Projects shipped', value: '10+' },
  {
    label: 'Years building',
    value: `${new Date().getFullYear() - PERSONAL_INFO.careerStartYear}+`,
  },
  { label: 'Clients worked with', value: '5+' },
];
```

Each object has a `label` (string) and `value` (string or `null`). Setting `value: null` hides that individual stat. The `STATS` array is exported but not currently rendered by any page component — it is ready to be imported and displayed wherever you need it (e.g. a stats row in the About Me page or homepage).

---

### SOCIAL_LINKS

```ts
export const SOCIAL_LINKS = {
  github: 'https://github.com/ikrdikhit',
  x: 'https://x.com/ikrdikhit',
  instagram: 'https://instagram.com/ikrdikhit',
  discord: null as string | null,
  discordServer: 'https://spicydevs.js.org/discord',
  discordServerTitle: 'Spicydevs',
  linkedin: null as string | null,
  buyMeACoffee: 'https://buymeacoffee.com/dikhit',
  upiId: null as string | null,
  email: 'mailto:dikhitdas@outlook.com',
};
```

Setting any value to `null` hides that link from the `/links` page. Note that `github` and `x` also appear as icon buttons in the homepage info section — setting them to `null` removes them there too. The `discordServerTitle` key controls the title text shown for the Discord server link on the `/links` page (e.g. `"Spicydevs Discord Server"`). There is no `discordServerTitle` fallback if you leave it blank, so always set it when `discordServer` is non-null.

Set `SOCIAL_LINKS.upiId` to your UPI ID, such as `name@bank`. The Links page shows **Pay with UPI** when the value is present. Vite generates `dist/upi-qr.svg` at build time from the standard `upi://pay` URI, using your site name as the payee name. Visitors can scan the QR or copy the ID from the dialog. Leave `upiId` as `null` to disable both the link and QR.

---

### MISC_INFO

```ts
export const MISC_INFO = {
  keywords: 'Developer, Designer, Portfolio, React, Next.js',
  googleAnalyticsId: null as string | null,
  defaultOgImage: '/pfp.webp',
  imagePath: '/img',
  tocExpandDepth: 1,
  showThemeSwitcher: false,
};
```

`keywords` — a comma-separated string appended to the `<meta name="keywords">` tag on every page, combined with the user's name.

`googleAnalyticsId` — set to your GA4 measurement ID (e.g. `'G-XXXXXXXXXX'`) to enable Google Analytics. When set, `SEO.tsx` injects the gtag script and config call into the `<head>` of every page.

`defaultOgImage` — the fallback `og:image` for pages that don't specify their own image. Defaults to the profile picture.

`imagePath` — the base path prepended to all image filenames in `blogs.ts` and `projects.ts`. The `.map()` at the bottom of both files uses this, so you only write the bare filename (e.g. `'my-image.webp'`) in the data arrays.

`tocExpandDepth` — the number of heading levels whose groups start expanded. Set `0` to collapse all groups initially. See [Table of Contents Component](#table-of-contents-component).

`showThemeSwitcher` — shows or hides the `PiPaintBrush` button in the bottom-left corner. Even when `false`, the theme system still works — users can change their theme via `localStorage` or by calling `useTheme().setTheme()` programmatically.

---

## Blog Posts (`blogs.ts`)

**Location:** `src/data/blogs.ts`

```ts
export const BLOG_POSTS: BlogPost[] = (
  [
    {
      slug: 'my-post-slug',
      title: 'My Post Title',
      description: 'One-sentence summary.',
      image: 'card-image.webp',
      markdownFile: 'my-post-slug.md',
      date: '2024-06-15',
      tags: ['tech', 'guide'],
      featured: true,
    },
  ] as BlogPost[]
).map((post) => ({
  ...post,
  image: `${MISC_INFO.imagePath}/${post.image}`,
}));
```

Every field in the `BlogPost` type is required. Here is what each one does:

`slug` — the URL segment for this post (`/blogs/my-post-slug`). Must be lowercase, hyphen-separated, and match the markdown filename without the `.md` extension. Also used as the sitemap entry path.

`title` — displayed as the `<h1>` on the article page, as the card title in the blog list, and in `<title>` and Open Graph tags.

`description` — shown as a subtitle on the article page, as the card excerpt in the blog list, and as the `<meta name="description">`.

`image` — the filename of the card image, stored in `public/img/`. The `.map()` at the bottom of the array automatically prepends `MISC_INFO.imagePath` (`/img`). Use a 16:9 WebP at around 800×450 px. This image also becomes the Open Graph `og:image` for the post.

`markdownFile` — the filename (including `.md`) of the markdown file in `public/blogs/`. Usually the same as the slug with `.md` appended, but doesn't have to be.

`date` — an ISO 8601 date string (`YYYY-MM-DD`). Used in the blog card date display, in the article's `<time>` element, in the `article:published_time` meta tag, in the JSON-LD `BlogPosting.datePublished`, and for sorting the blog list (newest first by default).

`tags` — an array of strings. The first two tags appear on the blog card. All tags are collected into the filter panel on the blog list page. They also populate the `p-category` microformat class on the article page.

`featured` — when `true`, the post appears in the "Featured Writings" section on the homepage in addition to the full blog list.

---

## Projects (`projects.ts`)

**Location** `src/data/projects.ts`

Add an entry to the existing project list and put its long-form description in `public/projects/`.

```ts
{
  slug: 'my-project',
  title: 'My Project',
  description: 'A short summary for the project header, cards, and sharing.',
  image: 'my-project.webp',
  imageAlt: 'Overview of the project dashboard',
  imageCaption: 'Dashboard overview.',
  imageWidth: 1600,
  imageHeight: 1000,
  gallery: [
    {
      src: 'my-project-editor.webp',
      alt: 'The editor with a project open',
      caption: 'Editing a project.',
      thumbnail: 'my-project-editor-thumb.webp',
      width: 1600,
      height: 1000,
    },
  ],
  markdownFile: 'my-project.md',
  previewUrl: 'https://live-demo.example.com',
  sourceUrl: 'https://github.com/you/repo',
  type: 'project',
  tags: ['react', 'typescript'],
  featured: true,
  displayStyle: 'image',
}
```

`image` is the cover and appears first in the gallery. `imageAlt` and `imageCaption` are optional. Each optional `gallery` entry takes a `src` and descriptive `alt`, with optional `caption` and `thumbnail`. Bare filenames use `MISC_INFO.imagePath` (usually `public/img/`). Root-relative paths such as `/screens/editor.webp` and full HTTPS URLs also work. Provide a small thumbnail for large images so the full image loads when selected. A cover on its own still opens in the viewer. Images display in their own proportions. Supply `imageWidth` and `imageHeight` for the cover, or `width` and `height` for a gallery entry, to reserve space before the image loads.

Use the viewer buttons or left/right keys to navigate at fit size. On touch screens, swipe across the image at fit size. Use the zoom controls or `+`, `-`, and `0` to change zoom, and drag or scroll to pan when zoomed. **Open original** opens the original asset.

`markdownFile` points to the optional write-up in `public/projects/`. Omit it or set it to `null` for a project with just its header and optional gallery. Empty or missing Markdown files also leave the write-up section hidden. Set `previewUrl` or `sourceUrl` to `null` to hide that action. The project's `type` appears in the showcase header and listing. The `displayStyle` setting controls the featured card on the homepage.

---

## Themes In Depth

### All 11 Colour Tokens Explained

Every theme object must define exactly these 11 keys. Understanding what each one does makes it much easier to design a coherent theme:

```ts
{
  label: 'My Theme',     // The display name shown in the theme switcher popup
  bgBase: '#111111',     // The page background — used by <body> and full-screen wrappers
  bgRaised: '#1A1A1A',   // One step lighter — cards, inputs, code block headers, tag pills
  bgOverlay: '#161616',  // Modals (BasePopup), code block content areas, blockquotes
  bgHover: '#222222',    // Hover state background for interactive elements
  textPrimary: '#F3F3F3', // Main body text, headings, active states
  textMuted: '#9A9A9A',   // Secondary text — dates, descriptions, placeholders, captions
  border: '#333333',      // Primary borders — card outlines, dividers, timeline lines
  borderSubtle: '#222222',// Lighter borders — code block inner borders, subtle separators
  accent: '#F3F3F3',      // Scroll progress bar, active TOC dot, text selection highlight
  accentFg: '#111111',    // Text colour rendered on top of the accent — used for ::selection
}
```

The key relationships to keep in mind when designing a theme are: `bgBase` → `bgRaised` → `bgOverlay` should form a subtle gradient of lightness (or darkness) to create visual depth. `textPrimary` must have strong contrast against `bgBase`. `textMuted` sits between the two and should still be readable. `accent` should pop against `bgBase` — it's used sparingly but importantly (the scrollbar, the TOC dot, and text selection).

### Adding a New Theme

Adding a theme is entirely additive — you only touch `config.ts`. No component or CSS file needs to change. This is also the recommended path if you need a working light theme, since the built-in `light` theme is currently broken.

```ts
// In src/data/config.ts, add an entry to the THEMES object:
export const THEMES: Record<string, Theme> = {
  dark: { ... },
  light: { ... },
  catppuccin: { ... },

  // Your new theme:
  nord: {
    label: 'Nord',
    bgBase: '#2E3440',
    bgRaised: '#3B4252',
    bgOverlay: '#343A47',
    bgHover: '#434C5E',
    textPrimary: '#ECEFF4',
    textMuted: '#9099A8',
    border: '#4C566A',
    borderSubtle: '#3B4252',
    accent: '#88C0D0',
    accentFg: '#2E3440',
  },
};
```

Once you add the object, the theme automatically appears in the theme switcher popup (if `showThemeSwitcher` is `true`) and becomes selectable via `useTheme().setTheme('nord')`. To make it the default, set `ACTIVE_THEME = 'nord'`.

The theme switcher popup renders all themes by iterating `Object.keys(THEMES)`, so order in the object is the display order.

### Theme Switcher Visibility

The theme switcher button is a small paint-brush icon (`PiPaintBrush`) pinned to the bottom-left corner of the screen. It is intentionally invisible by default (`text-transparent`) so it doesn't clutter the design for users who don't care about themes, but it is still focusable and clickable.

```ts
// In MISC_INFO:
showThemeSwitcher: true, // Set to true to make the button visibly coloured
```

Even when `showThemeSwitcher` is `false`, the entire theme system (flash prevention, ThemeProvider, localStorage persistence) remains active. You can still drive theme changes programmatically with `useTheme().setTheme('nord')` from anywhere in the app.

---

## Syntax Highlighting

Use a fenced code block with a language identifier such as `typescript`, `bash`, `xml`, or `rust`. Highlight.js renders the registered grammars at build time. Unknown languages and unlabeled fences still render as code and have a **Copy** button.

### Changing the Highlight Theme

Update the `--code-*` tokens in `src/data/colors.config.ts` and their default values in `src/index.css`. The selector-to-token mapping lives in `src/content/markdown.css`.

---

## Markdown Features

### Supported GFM Elements

Both `public/blogs/` and `public/projects/` accept standard Markdown and GitHub Flavored Markdown, including tables, autolinks, strikethrough, and task lists. The renderer also supports footnotes, GitHub-style alerts, emoji shortcodes, math, Mermaid, and sanitized HTML such as `<details>`, `<summary>`, `<kbd>`, `<sub>`, and `<sup>`.

````md
> [!TIP]
> Use a leading exclamation marker to add a callout.

Use :sparkles: for emoji, $a^2+b^2=c^2$ for inline math, or a `math` fence for display math.

```mermaid
flowchart LR
  A[Write Markdown] --> B[Build the site]
```
````

Headings get GitHub-style fragment IDs, including suffixes for duplicate headings. The site title is the page's `h1`, so a Markdown `#` renders as `h2`. The table of contents uses the same IDs and heading order as the page. Relative paths resolve from the Markdown file, so `../img/example.webp` points to `public/img/example.webp` and a link to a configured sibling Markdown file opens its site page.

Use complete GitHub URLs when linking to issues, pull requests, and repository mentions.

### Poem Blocks

Use the `poem` fence for verse with preserved line breaks.

````md
```poem
A line of verse
And another line
```
````

### Markdown Visual Styles

The styles for Markdown, code, and contents navigation are in `src/content/markdown.css`. Edit `scripts/renderMarkdown.ts` to change the parser or allowed HTML.

---

## Fonts

The portfolio uses two self-hosted variable fonts loaded from `public/fonts/`:

`DM Sans` — the primary sans-serif, used for all body text, UI labels, and code-adjacent text. Loaded in both normal and italic axis weights 100–1000.

`Playfair Display` — the display serif, used for page titles, article headings, blog card titles, and the italic portions of the hero headline. Loaded in weights 400–700 for both normal and italic.

### Changing or Adding a Font

**Step 1 — Add the font file.** Place your `.woff2` file in `public/fonts/`. Always use `.woff2` — it is the most compressed format with universal modern browser support.

**Step 2 — Declare the `@font-face` in `src/index.css`.**

```css
@font-face {
  font-family: 'My Font';
  font-style: normal;
  font-weight: 100 900; /* Range for variable fonts; single value for static */
  font-display: swap; /* Keep swap to prevent FOIT (invisible text while loading) */
  src: url('/fonts/my-font.woff2') format('woff2');
}
```

**Step 3 — Register in the `@theme` block in `src/index.css`.**

```css
@theme {
  --font-sans: 'My Font', ui-sans-serif, system-ui, sans-serif;
  /* Or, to replace the serif font: */
  --font-serif: 'My Serif', ui-serif, Georgia, serif;
}
```

Tailwind's `font-sans` and `font-serif` utilities map to these CSS variables, so the change propagates everywhere automatically.

### Font Preload Hints

For fonts used on the very first render (DM Sans and Playfair Display are both used above the fold), `index.html` includes `<link rel="preload">` hints to tell the browser to download them at the highest network priority, before the browser has parsed the CSS. If you change the primary fonts, update these hints to match — otherwise the new fonts will load late and may cause a flash:

```html
<!-- In index.html <head>, update these to match your font filenames -->
<link rel="preload" as="font" type="font/woff2" href="/fonts/dm-sans.woff2" crossorigin />
<link rel="preload" as="font" type="font/woff2" href="/fonts/playfair-display-italic.woff2" crossorigin />
```

You only need to preload the fonts that are actually visible before the user scrolls — typically your primary sans-serif. Adding preload hints for many fonts can hurt performance by competing for bandwidth with critical resources.

---

## Hero Headline Syntax

The `heroHeadline` string in `PERSONAL_INFO` uses a lightweight inline syntax to mix two typefaces in the same headline. Any word or phrase wrapped in `{curly braces}` is rendered in **Playfair Display italic**. Everything outside braces is rendered in **DM Sans bold**. Braces can wrap any number of words.

```ts
heroHeadline: 'I like {breaking} stuff till I make something {worthy}.';
// Renders as:
// "I like " (DM Sans bold) + "breaking" (Playfair italic) + " stuff till..."
```

```ts
heroHeadline: '{Building} things {that matter}.';
// Renders as:
// "Building" (serif) + " things " (sans) + "that matter" (serif) + "." (sans)
```

The parsing is done by `renderHeadline()` in `Home.tsx`, which splits the string on `{...}` groups and maps each segment to either a `<span className="font-serif italic font-normal">` or a plain text node. The function currently supports multiple brace groups in the same string — you can have as many as you like. However, nested braces are not supported and will produce unexpected output.

---

## Feature Flags

Three boolean flags on `PERSONAL_INFO` control the visibility of entire sections and routes:

`showProjects` — when `false`, the `/projects` and `/projects/:id` routes are removed from the React Router config entirely (not just hidden), the "Featured Work" section disappears from the homepage, and the "Show all" projects link is removed. The `PROJECTS` data array still exists but is unreachable.

`showBlog` — when `false`, the `/blogs` and `/blogs/:id` routes are removed, the "Featured Writings" section disappears from the homepage, and the "Show all" blogs link is removed.

`showLinks` — when `false`, the `/links` route is removed. However, `showLinks` does **not** affect the social icon buttons in the homepage info section — those are always shown if the corresponding `SOCIAL_LINKS` values are non-null. What `showLinks: false` removes is the dedicated links page itself and any "More links" button that leads to it.

`showContactButton` — hides the "Hire Me" button on the homepage and About Me page when `false`. The contact popup component itself is still mounted in the component tree; it simply has no trigger.

`showStatus` — hides the availability badge row inside the contact popup when `false`.

`showThemeSwitcher` — hides the theme switcher button (bottom-left brush icon) when `false`.

---

## CSS Theme Tokens (`index.css`)

The `@theme` block in `src/index.css` maps Tailwind utility classes to CSS variables. This is how components use theme-aware colours via standard Tailwind classes without any JavaScript:

```css
@theme {
  --color-base: var(--bg-base);
  --color-raised: var(--bg-raised);
  --color-overlay: var(--bg-overlay);
  --color-hover: var(--bg-hover);
  --color-t-primary: var(--text-primary);
  --color-t-muted: var(--text-muted);
  --color-border: var(--border);
  --color-border-subtle: var(--border-subtle);
  --color-accent: var(--accent);
  --color-accent-fg: var(--accent-fg);
}
```

This means a class like `bg-base` resolves to `background-color: var(--bg-base)`, which is set at runtime by `ThemeContext.tsx`. The full mapping of Tailwind class → CSS variable → theme token is:

| Tailwind class                    | CSS variable      | Theme key      |
| --------------------------------- | ----------------- | -------------- |
| `bg-base`                         | `--bg-base`       | `bgBase`       |
| `bg-raised`                       | `--bg-raised`     | `bgRaised`     |
| `bg-overlay`                      | `--bg-overlay`    | `bgOverlay`    |
| `bg-hover`                        | `--bg-hover`      | `bgHover`      |
| `text-t-primary`                  | `--text-primary`  | `textPrimary`  |
| `text-t-muted`                    | `--text-muted`    | `textMuted`    |
| `border-border`                   | `--border`        | `border`       |
| `border-border-subtle`            | `--border-subtle` | `borderSubtle` |
| `bg-accent` / `text-accent`       | `--accent`        | `accent`       |
| `bg-accent-fg` / `text-accent-fg` | `--accent-fg`     | `accentFg`     |

If you want to add a new colour token to the theme system (for example, a dedicated `success` colour), the process is: add the key to the `Theme` type in `config.ts`, add it to every theme object, add a `r.style.setProperty()` call in `ThemeContext.tsx`'s `applyTheme()`, add a CSS variable to `:root` in `index.css` as a fallback, and add the `@theme` mapping in `index.css`.

---

## Table of Contents Component

`MISC_INFO.tocExpandDepth` determines how many levels of heading groups start expanded. The contents use a sticky sidebar at widths of 68 rem and above. **Hide contents** and **Show contents** share a browser preference between articles and projects. Narrower screens get a **Contents** button that opens the same links in a dialog.

---

## Sitemap Configuration

`scripts/siteAssets.ts` emits `dist/sitemap.xml` and `dist/robots.txt` on each build. The sitemap uses `PERSONAL_INFO.baseUrl`, the static route list, and the enabled blog and project entries. Edit `staticRoutes` in that script to add another static page.

---

## Build & Bundle Configuration

`npm run build` emits the site to `dist/`. Run `npm run typecheck` to check TypeScript separately. The main route loads immediately, secondary routes load on demand, and article and project Markdown load as individual pre-rendered assets. Production builds include KaTeX styles and the Mermaid renderer only when published Markdown uses those features. The browser loads them on demand.

Set `DISABLE_HMR=true` to turn off Vite's hot module replacement during development.

---

## Vite Plugins

`portfolioHtml` fills the site's HTML template and applies a saved theme before the first paint. `siteAssets` generates the sitemap, robots file, manifest, metadata, rendered Markdown, and optional UPI QR. It also serves those generated assets in development.

---

## Profile Picture

**Location:** `public/pfp.webp`

The profile picture is referenced in three places and optimised differently in each context:

On the About Me page, it's the **Largest Contentful Paint (LCP) element** on mobile (the animated shrinking image) and a significant element on desktop. For best performance it should be a WebP file under 200 KB, at 400×400 px or larger (since it renders up to 300px wide on mobile before scrolling).

The `index.html` includes a high-priority preload hint specifically for this image:

```html
<link rel="preload" as="image" href="/pfp.webp" type="image/webp" />
```

If you change the filename, update both the `profilePicture` key in `PERSONAL_INFO` **and** this preload hint. Forgetting to update the preload hint won't break anything, but it will cause the LCP image to load later than necessary.

On the Links page, it renders as a small 96×96 circular avatar. On the About Me desktop view, it fills a `w-full aspect-square` container inside a `w-1/3` column, which makes it roughly 250–350 px wide depending on screen size. The `grayscale` filter is applied by default; it lifts to full colour on hover (desktop) or tap-and-hold (mobile).
