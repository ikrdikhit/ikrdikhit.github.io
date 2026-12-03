import { readFileSync, statSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';
import QRCode from 'qrcode';
import type { Plugin } from 'vite';
import { contentUrl, type ContentFolder } from '../src/content/types';
import { BLOG_POSTS } from '../src/data/blogs';
import { ACTIVE_THEME, THEMES } from '../src/data/colors.config';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../src/data/config';
import { PROJECTS } from '../src/data/projects';
import { renderMarkdown } from './renderMarkdown';

const { baseUrl, showBlog, showProjects, showLinks } = PERSONAL_INFO;
const theme = THEMES[ACTIVE_THEME];
const today = new Date().toISOString().slice(0, 10);

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  ...(showProjects ? [{ path: '/projects', priority: '0.8', changefreq: 'weekly' }] : []),
  ...(showBlog ? [{ path: '/blogs', priority: '0.8', changefreq: 'weekly' }] : []),
  ...(showLinks ? [{ path: '/links', priority: '0.5', changefreq: 'monthly' }] : []),
];

const content = [
  ...(showBlog ? BLOG_POSTS.map((post) => ({ ...post, folder: 'blogs' as const })) : []),
  ...(showProjects
    ? PROJECTS.map((project) => ({ ...project, folder: 'projects' as const, date: today }))
    : []),
];

function sitemap() {
  const entries = [
    ...staticRoutes.map((route) => ({ ...route, date: today })),
    ...content.map((item) => ({
      path: `/${item.folder}/${encodeURIComponent(item.slug)}`,
      date: item.date,
      priority: '0.7',
      changefreq: 'monthly',
    })),
  ];
  const escape = (value: string) =>
    value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(({ path, date, priority, changefreq }) =>
      [
        '  <url>',
        `    <loc>${escape(baseUrl + path)}</loc>`,
        `    <lastmod>${escape(date)}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n')
    ),
    '</urlset>',
  ].join('\n');
}

function upiQr() {
  const id = SOCIAL_LINKS.upiId?.trim();
  if (!showLinks || !id) return;
  return QRCode.toString(
    `upi://pay?pa=${encodeURIComponent(id)}&pn=${encodeURIComponent(PERSONAL_INFO.name)}&cu=INR`,
    { type: 'svg', margin: 4, errorCorrectionLevel: 'M' }
  );
}

export function siteAssets(): Plugin {
  const assets = new Map<
    string,
    { type: string; source: () => string | Promise<string | undefined> }
  >();
  const add = (path: string, type: string, source: () => string | Promise<string | undefined>) =>
    assets.set(path, { type, source });

  add(
    '/robots.txt',
    'text/plain',
    () => `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`
  );
  add('/sitemap.xml', 'application/xml', sitemap);
  add('/metadata.json', 'application/json', () =>
    JSON.stringify(
      {
        name: `${PERSONAL_INFO.name}'s Portfolio`,
        description: PERSONAL_INFO.bio,
        requestFramePermissions: [],
      },
      null,
      2
    )
  );
  add('/site.webmanifest', 'application/manifest+json', () =>
    JSON.stringify(
      {
        name: PERSONAL_INFO.name,
        short_name: PERSONAL_INFO.namealt,
        description: PERSONAL_INFO.bio,
        start_url: '/',
        display: 'standalone',
        background_color: theme.bgBase,
        theme_color: theme.bgBase,
        icons: [
          { src: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
          { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
          { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
        ],
      },
      null,
      2
    )
  );
  if (showLinks && SOCIAL_LINKS.upiId?.trim()) {
    add('/upi-qr.svg', 'image/svg+xml', async () => upiQr());
  }

  let publicDir: string;
  const routes = new Map(
    content.map(({ folder, markdownFile, slug }) => [
      new URL(`/${folder}/${markdownFile}`, 'https://portfolio.invalid').pathname,
      `/${folder}/${encodeURIComponent(slug)}`,
    ])
  );

  function addContent(folder: ContentFolder, slug: string, markdownFile: string) {
    let cached: { mtime: number; json: string } | undefined;
    add(contentUrl(folder, slug), 'application/json', () => {
      const directory = resolve(publicDir, folder);
      const filename = resolve(directory, markdownFile);
      const within = relative(directory, filename);
      if (!within || within.startsWith('..') || isAbsolute(within))
        throw new Error('Invalid Markdown path');
      const { mtimeMs } = statSync(filename);
      if (cached?.mtime === mtimeMs) return cached.json;
      const json = JSON.stringify(
        renderMarkdown(readFileSync(filename, 'utf8'), `/${folder}/${markdownFile}`, routes)
      );
      cached = { mtime: mtimeMs, json };
      return json;
    });
  }

  for (const item of content) addContent(item.folder, item.slug, item.markdownFile);

  return {
    name: 'portfolio-assets',
    configResolved(config) {
      publicDir = config.publicDir;
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const pathname = req.url?.split('?')[0] ?? '';
        const asset = assets.get(pathname);
        if (!asset) return next();
        try {
          const source = await asset.source();
          res.setHeader('Content-Type', `${asset.type}; charset=utf-8`);
          res.end(source ?? '');
        } catch (error) {
          server.config.logger.error(`${pathname}: ${String(error)}`);
          res.statusCode = 404;
          res.end('Content unavailable');
        }
      });
    },
    async generateBundle() {
      for (const [path, asset] of assets) {
        try {
          const source = await asset.source();
          if (source !== undefined)
            this.emitFile({ type: 'asset', fileName: path.slice(1), source });
        } catch (error) {
          if (!path.startsWith('/_content/')) this.error(`${path}: ${String(error)}`);
          this.warn(`${path}: ${String(error)}`);
        }
      }
    },
  };
}
