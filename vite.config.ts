import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { siteAssets } from './scripts/siteAssets';
import { ACTIVE_THEME, THEMES } from './src/data/colors.config';
import { PERSONAL_INFO } from './src/data/config';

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
    transformIndexHtml(html) {
      return {
        html: html
          .replaceAll('__SITE_NAME__', () => escapeHtml(PERSONAL_INFO.name))
          .replaceAll('__SITE_DESCRIPTION__', () => escapeHtml(PERSONAL_INFO.bio))
          .replaceAll('__SITE_URL__', () => escapeHtml(PERSONAL_INFO.baseUrl))
          .replaceAll('__TWITTER_HANDLE__', () => escapeHtml(PERSONAL_INFO.twitterHandle))
          .replaceAll('__THEME_COLOR__', () => THEMES[ACTIVE_THEME].bgBase)
          .replaceAll('__BORDER_COLOR__', () => THEMES[ACTIVE_THEME].border),
        tags: [
          {
            tag: 'script',
            children: `(function(){var themes=${JSON.stringify(themeVars).replaceAll('<', '\\u003c')},name=${JSON.stringify(ACTIVE_THEME)};try{var saved=localStorage.getItem('theme');if(Object.prototype.hasOwnProperty.call(themes,saved))name=saved}catch(e){}Object.entries(themes[name]).forEach(function(pair){document.documentElement.style.setProperty(pair[0],pair[1])})}())`,
            injectTo: 'head-prepend',
          },
        ],
      };
    },
  };
}

export default defineConfig({
  plugins: [portfolioHtml(), siteAssets(), react(), tailwindcss()],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
  },
});
