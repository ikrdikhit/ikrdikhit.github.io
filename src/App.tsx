import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { PERSONAL_INFO } from './data/config';
import ThemeSwitcher from './components/ThemeSwitcher';
import Home from './pages/Home';
import Loading from './components/Loading';

const AboutMe = lazy(() => import('./pages/AboutMe'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Links = lazy(() => import('./pages/Links'));
const BlogList = lazy(() => import('./pages/BlogList'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const ProjectCatalogue = lazy(() => import('./pages/ProjectCatalogue'));
const Project = lazy(() => import('./pages/Project'));

function NavigationEffects() {
  const { pathname, hash } = useLocation();
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    try {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } catch {
      // Ignore malformed hash escapes.
    }
  }, [pathname, hash]);

  useEffect(() => {
    const title = document.querySelector('head title');
    if (!title) return;
    const observer = new MutationObserver(() => setAnnouncement(document.title));
    observer.observe(title, { childList: true, characterData: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <p role="status" aria-atomic="true" className="sr-only">
      {announcement}
    </p>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <NavigationEffects />
      <ThemeSwitcher />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          {PERSONAL_INFO.showProjects && <Route path="/projects" element={<ProjectCatalogue />} />}
          {PERSONAL_INFO.showProjects && <Route path="/projects/:id" element={<Project />} />}
          {PERSONAL_INFO.showBlog && <Route path="/blogs" element={<BlogList />} />}
          {PERSONAL_INFO.showBlog && <Route path="/blogs/:id" element={<BlogPost />} />}
          {PERSONAL_INFO.showLinks && <Route path="/links" element={<Links />} />}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
