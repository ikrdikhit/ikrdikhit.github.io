import { BLOG_POSTS } from './blogs';
import { PERSONAL_INFO } from './config';
import { PROJECTS } from './projects';

const { name, role, showBlog, showProjects, showLinks } = PERSONAL_INFO;
export const notFoundTitle = '404 - Page Not Found';
export const pageTitles = new Map<string, string>([
  ['/', `${name} | ${role} Portfolio`],
  ['/about', `About Me | ${name}`],
]);

function addSection(path: string, label: string, items: { slug: string; title: string }[]) {
  pageTitles.set(path, `${label} | ${name}`);
  for (const { slug, title } of items) {
    pageTitles.set(`${path}/${encodeURIComponent(slug)}`, `${title} | ${name}`);
  }
}

if (showBlog) addSection('/blogs', 'Writings & Thoughts', BLOG_POSTS);
if (showProjects) addSection('/projects', 'Project Catalogue', PROJECTS);
if (showLinks) pageTitles.set('/links', `Links | ${name}`);

export function pageTitle(pathname: string) {
  return pageTitles.get(pathname.replace(/\/+$/, '') || '/') ?? notFoundTitle;
}
