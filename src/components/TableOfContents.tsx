import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { PiCaretDown, PiList } from 'react-icons/pi';
import type { Heading } from '../content/types';
import { MISC_INFO } from '../data/config';
import BasePopup from './BasePopup';

interface TocEntry extends Heading {
  children: TocEntry[];
}

function groupHeadings(headings: Heading[]) {
  const root: TocEntry[] = [];
  const ancestors: TocEntry[] = [];
  for (const heading of headings) {
    const entry = { ...heading, children: [] };
    while (ancestors.length && ancestors.at(-1)!.level >= entry.level) ancestors.pop();
    (ancestors.at(-1)?.children ?? root).push(entry);
    ancestors.push(entry);
  }
  return root;
}

interface ListProps {
  entries: TocEntry[];
  activeId: string;
  openGroups: Set<string>;
  onToggle: (id: string) => void;
  onSelect: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
}

function TocList({ entries, activeId, openGroups, onToggle, onSelect }: ListProps) {
  return (
    <ul className="toc-list">
      {entries.map(({ id, text, children }) => {
        const open = openGroups.has(id);
        return (
          <li key={id}>
            <div className="toc-row">
              <a
                href={`#${encodeURIComponent(id)}`}
                aria-current={activeId === id ? 'location' : undefined}
                onClick={(event) => onSelect(event, id)}
              >
                {text}
              </a>
              {children.length > 0 && (
                <button
                  type="button"
                  aria-expanded={open}
                  aria-label={`${open ? 'Collapse' : 'Expand'} ${text}`}
                  onClick={() => onToggle(id)}
                >
                  <PiCaretDown size={16} aria-hidden="true" />
                </button>
              )}
            </div>
            {open && children.length > 0 && (
              <TocList {...{ entries: children, activeId, openGroups, onToggle, onSelect }} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

function initialGroups(entries: TocEntry[], depth = 1): string[] {
  if (depth > MISC_INFO.tocExpandDepth) return [];
  return entries.flatMap(({ id, children }) =>
    children.length ? [id, ...initialGroups(children, depth + 1)] : []
  );
}

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const [entries] = useState(() => groupHeadings(headings));
  const [openGroups, setOpenGroups] = useState(() => new Set(initialGroups(entries)));
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const desktopNav = useRef<HTMLElement>(null);

  useEffect(() => {
    const elements = headings
      .map(({ id }) => document.getElementById(id))
      .filter((node) => node !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      let next = '';
      for (const element of elements) {
        if (element.getBoundingClientRect().top > 120) break;
        if (element.getClientRects().length) next = element.id;
      }
      setActiveId(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    const article = document.querySelector('.markdown-body');
    if (article) observer.observe(article);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [headings]);

  useEffect(() => {
    if (!isOpen) return;
    const wide = window.matchMedia('(min-width: 68rem)');
    const closeOnDesktop = () => {
      if (wide.matches) setIsOpen(false);
    };
    wide.addEventListener('change', closeOnDesktop);
    return () => wide.removeEventListener('change', closeOnDesktop);
  }, [isOpen]);

  useEffect(() => {
    const nav = desktopNav.current;
    const link = nav?.querySelector('[aria-current="location"]');
    if (!nav || !link || !nav.getClientRects().length) return;
    const row = link.getBoundingClientRect();
    const panel = nav.getBoundingClientRect();
    if (row.top < panel.top) nav.scrollTop -= panel.top - row.top;
    if (row.bottom > panel.bottom) nav.scrollTop += row.bottom - panel.bottom;
  }, [activeId]);

  const list = (insidePopup = false) => (
    <TocList
      entries={entries}
      activeId={activeId}
      openGroups={openGroups}
      onToggle={(id) =>
        setOpenGroups((previous) => {
          const next = new Set(previous);
          if (!next.delete(id)) next.add(id);
          return next;
        })
      }
      onSelect={(event, id) => {
        if (!insidePopup || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        setIsOpen(false);
        const hash = `#${encodeURIComponent(id)}`;
        if (window.location.hash !== hash) history.pushState(history.state, '', hash);
        requestAnimationFrame(() => {
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: 'start' });
        });
      }}
    />
  );

  if (!headings.length) return null;

  return (
    <aside className="toc">
      <nav ref={desktopNav} className="toc-desktop" aria-label="Table of contents">
        <h2>Contents</h2>
        {list()}
      </nav>
      <button
        type="button"
        className="site-control toc-trigger"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        <PiList size={18} aria-hidden="true" /> Contents
      </button>
      <BasePopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        ariaLabel="Table of contents"
        className="toc-dialog max-w-md"
      >
        <h2 className="text-xl font-medium mb-4 pr-10">Contents</h2>
        <nav aria-label="Article sections">{list(true)}</nav>
      </BasePopup>
    </aside>
  );
}
