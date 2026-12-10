import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { PiCaretDown, PiList, PiSidebarSimple } from 'react-icons/pi';
import type { Heading } from '../content/types';
import { MISC_INFO } from '../data/config';
import BasePopup from './BasePopup';

interface TocEntry extends Heading {
  children: TocEntry[];
}

function groupHeadings(headings: Heading[]) {
  const root: TocEntry[] = [];
  const ancestors: TocEntry[] = [];
  const parents = new Map<string, string>();
  for (const heading of headings) {
    const entry = { ...heading, children: [] };
    while (ancestors.length && ancestors.at(-1)!.level >= entry.level) ancestors.pop();
    const parent = ancestors.at(-1);
    if (parent) parents.set(entry.id, parent.id);
    (parent?.children ?? root).push(entry);
    ancestors.push(entry);
  }
  return { entries: root, parents };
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

const desktopViewport = '(min-width: 68rem)';
const preferenceKey = 'toc-visible';

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const [{ entries, parents }] = useState(() => groupHeadings(headings));
  const [openGroups, setOpenGroups] = useState(() => new Set(initialGroups(entries)));
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(() => {
    try {
      return localStorage.getItem(preferenceKey) !== 'false';
    } catch {
      return true;
    }
  });
  const desktopNavId = useId();
  const desktopNav = useRef<HTMLElement>(null);
  const mobileNav = useRef<HTMLElement>(null);
  let visibleActiveId = activeId;
  for (let parent = parents.get(activeId); parent !== undefined; parent = parents.get(parent)) {
    if (!openGroups.has(parent)) visibleActiveId = parent;
  }

  useEffect(() => {
    if (!headings.length) return;
    const desktop = window.matchMedia(desktopViewport);
    const elements = headings
      .map(({ id }) => document.getElementById(id))
      .filter((node) => node !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      let next = '';
      const root = document.documentElement;
      const atEnd =
        window.scrollY > 0 && window.scrollY + root.clientHeight >= root.scrollHeight - 2;
      for (const element of elements) {
        const rect = element.getBoundingClientRect();
        if (!rect.height) continue;
        if (!atEnd && rect.top > 120) break;
        next = element.id;
      }
      setActiveId(next);
    };
    const schedule = () => {
      if (!frame && (sidebarVisible || !desktop.matches)) frame = requestAnimationFrame(update);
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
  }, [headings, sidebarVisible]);

  useEffect(() => {
    if (!isOpen) return;
    const wide = window.matchMedia(desktopViewport);
    const closeOnDesktop = () => {
      if (wide.matches) setIsOpen(false);
    };
    wide.addEventListener('change', closeOnDesktop);
    return () => wide.removeEventListener('change', closeOnDesktop);
  }, [isOpen]);

  useEffect(() => {
    const nav = isOpen ? mobileNav.current : desktopNav.current;
    const link = nav?.querySelector('[aria-current="location"]');
    if (!nav || !link || !nav.getClientRects().length) return;
    const row = link.getBoundingClientRect();
    const panel = nav.getBoundingClientRect();
    if (row.top < panel.top) nav.scrollTop -= panel.top - row.top;
    if (row.bottom > panel.bottom) nav.scrollTop += row.bottom - panel.bottom;
  }, [visibleActiveId, openGroups, sidebarVisible, isOpen]);

  function toggleSidebar() {
    const next = !sidebarVisible;
    setSidebarVisible(next);
    try {
      localStorage.setItem(preferenceKey, String(next));
    } catch {
      // The toggle still works when saving browser preferences is unavailable.
    }
  }

  const list = (insidePopup = false) => (
    <TocList
      entries={entries}
      activeId={visibleActiveId}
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
      <button
        type="button"
        className="site-control toc-desktop-toggle"
        aria-controls={desktopNavId}
        aria-expanded={sidebarVisible}
        onClick={toggleSidebar}
      >
        <PiSidebarSimple size={17} aria-hidden="true" />
        {sidebarVisible ? 'Hide contents' : 'Show contents'}
      </button>
      <nav
        ref={desktopNav}
        id={desktopNavId}
        hidden={!sidebarVisible}
        className="toc-desktop"
        aria-label="Table of contents"
      >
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
        <nav ref={mobileNav} aria-label="Article sections">
          {list(true)}
        </nav>
      </BasePopup>
    </aside>
  );
}
