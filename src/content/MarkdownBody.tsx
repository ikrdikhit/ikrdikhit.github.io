import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { loadDiagrams, loadMath } from 'virtual:portfolio-markdown-features';
import { copyText } from '../lib/clipboard';
import type { RenderedContent } from './types';
import './markdown.css';

interface MarkdownBodyProps {
  content: RenderedContent | null | undefined;
  retry: () => void;
}

export default function MarkdownBody({ content, retry }: MarkdownBodyProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [announcement, setAnnouncement] = useState('');
  const timers = useRef(new Map<HTMLButtonElement, number>());
  const markup = useMemo(() => ({ __html: content?.html ?? '' }), [content]);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (!content || !window.location.hash) return;
    let id = window.location.hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // Hashes can contain a literal percent sign.
    }
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }, [content, pathname]);

  useEffect(() => {
    if (!content) return;
    if (content.hasMath) void loadMath?.().catch(() => {});
    const load = loadDiagrams;
    if (!content.hasDiagrams || !load) return;
    const diagrams = Array.from(
      sectionRef.current?.querySelectorAll<HTMLElement>('[data-diagram]') ?? []
    );
    if (!diagrams.length) return;

    const controller = new AbortController();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          void load()
            .then(({ renderDiagram }) =>
              renderDiagram(entry.target as HTMLElement, controller.signal)
            )
            .catch(() => {});
        }
      },
      { rootMargin: '200px' }
    );
    diagrams.forEach((figure) => observer.observe(figure));
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, [content]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(window.clearTimeout);
      pending.clear();
    };
  }, [content]);

  async function handleClick(event: MouseEvent<HTMLElement>) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (
      link &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      !link.hasAttribute('target') &&
      !link.hasAttribute('download') &&
      link.origin === window.location.origin &&
      link.pathname !== pathname &&
      /^\/(blogs|projects)\/[^/.]+$/.test(link.pathname)
    ) {
      event.preventDefault();
      navigate(link.pathname + link.search + link.hash);
      return;
    }

    const button = event.target.closest<HTMLButtonElement>('[data-copy-code]');
    const code = button?.closest('figure')?.querySelector('pre code')?.textContent;
    if (!button || code === undefined) return;

    let message: string;
    try {
      await copyText(code.replace(/\n$/, ''));
      message = 'Copied';
    } catch {
      message = 'Copy unavailable';
    }
    if (!button.isConnected) return;
    setAnnouncement(message);
    button.textContent = message;
    window.clearTimeout(timers.current.get(button));
    timers.current.set(
      button,
      window.setTimeout(() => {
        button.textContent = 'Copy';
        setAnnouncement('');
        timers.current.delete(button);
      }, 1800)
    );
  }

  if (content === undefined)
    return (
      <p role="status" className="content-status">
        Loading content…
      </p>
    );
  if (content === null) {
    return (
      <div className="content-status">
        <p>This content is temporarily unavailable.</p>
        <button className="site-control mt-3" type="button" onClick={retry}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <>
      <section
        ref={sectionRef}
        className="markdown-body e-content entry-content"
        aria-label="Content"
        itemProp="articleBody"
        onClick={handleClick}
        // The build sanitizes author HTML before generating this asset.
        dangerouslySetInnerHTML={markup}
      />
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </>
  );
}
