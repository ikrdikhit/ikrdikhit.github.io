import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { siteAssets } from './scripts/siteAssets';
import { ACTIVE_THEME, THEMES } from './src/data/colors.config';
import { notFoundTitle, pageTitle, pageTitles } from './src/data/pageTitles';

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function portfolioHtml(): Plugin {
  const themeVars = Object.fromEntries(
    Object.entries(THEMES).map(([name, theme]) => [
      name,
      {
        '--bg-base': theme.bgBase,
        '--bg-raised': theme.bgRaised,
        '--bg-overlay': theme.bgOverlay,
        '--bg-hover': theme.bgHover,
        '--text-primary': theme.textPrimary,
        '--text-muted': theme.textMuted,
        '--border': theme.border,
        '--border-subtle': theme.borderSubtle,
        '--accent': theme.accent,
        '--accent-fg': theme.accentFg,
      },
    ])
  );

  return {
    name: 'portfolio-html',
    transformIndexHtml(html, context) {
      return {
        html: html
          .replace('__PAGE_TITLE__', () =>
            context.server
              ? escapeHtml(
                  pageTitle(
                    new URL(context.originalUrl ?? context.path, 'http://localhost').pathname
                  )
                )
              : '__PAGE_TITLE__'
          )
          .replaceAll('__THEME_COLOR__', () => THEMES[ACTIVE_THEME].bgBase),
        tags: [
          {
            tag: 'script',
            children: `(function(){var themes=${JSON.stringify(themeVars).replaceAll('<', '\\u003c')},name=${JSON.stringify(ACTIVE_THEME)};try{var saved=localStorage.getItem('theme');if(Object.prototype.hasOwnProperty.call(themes,saved))name=saved}catch(e){}Object.entries(themes[name]).forEach(function(pair){document.documentElement.style.setProperty(pair[0],pair[1])})}())`,
            injectTo: 'head-prepend',
          },
        ],
      };
    },
    configurePreviewServer(server) {
      // Vite's SPA preview falls back to the home entry for extensionless requests.
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://localhost');
        const path = url.pathname.replace(/\/+$/, '') || '/';
        if (pageTitles.has(path) && path !== '/') {
          req.url = path + '/index.html' + url.search;
        } else if (
          !pageTitles.has(path) &&
          req.headers.accept?.includes('text/html') &&
          !path.split('/').pop()?.includes('.')
        ) {
          try {
            const file = resolve(server.config.root, server.config.build.outDir, '404.html');
            const html = await readFile(file);
            res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(html);
          } catch (error) {
            next(error);
          }
          return;
        }
        next();
      });
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html'];
        if (!index || index.type !== 'asset' || typeof index.source !== 'string') {
          this.error('Missing HTML entry for page title generation');
        }
        const template = index.source;
        const render = (title: string) =>
          template.replace('__PAGE_TITLE__', () => escapeHtml(title));
        index.source = render(pageTitle('/'));
        for (const [path, title] of pageTitles) {
          if (path === '/') continue;
          const fileName = decodeURIComponent(path.slice(1)) + '/index.html';
          this.emitFile({ type: 'asset', fileName, source: render(title) });
        }
        this.emitFile({ type: 'asset', fileName: '404.html', source: render(notFoundTitle) });
      },
    },
  };
}

export default defineConfig({
  plugins: [portfolioHtml(), siteAssets(), react(), tailwindcss()],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
  },
});
