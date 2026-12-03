import GithubSlugger from 'github-slugger';
import { toString } from 'hast-util-to-string';
import type { Element, Root } from 'hast';
import type { Root as MarkdownRoot } from 'mdast';
import { all } from 'lowlight';
import rehypeHighlight from 'rehype-highlight';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema, type Options as SanitizeOptions } from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import remarkEmoji from 'remark-emoji';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { SKIP, visit } from 'unist-util-visit';
import type { Heading, RenderedContent } from '../src/content/types';

const at = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\r?\n|$)/;
const labels = {
  NOTE: 'Note',
  TIP: 'Tip',
  IMPORTANT: 'Important',
  WARNING: 'Warning',
  CAUTION: 'Caution',
} as const;
const schema: SanitizeOptions = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    blockquote: [...defaultSchema.attributes!.blockquote, 'dataAlert'],
    code: [['className', /^language-./, 'math-inline', 'math-display']],
    source: ['srcSet', 'type'],
  },
  tagNames: [...defaultSchema.tagNames!, 'mark', 'small'],
};

function remarkAlerts() {
  return (tree: MarkdownRoot) => {
    visit(tree, 'blockquote', (quote) => {
      const first = quote.children[0];
      if (first?.type !== 'paragraph' || first.children[0]?.type !== 'text') return;
      const marker = first.children[0];
      const match = at.exec(marker.value);
      if (!match) return;
      marker.value = marker.value.slice(match[0].length);
      if (!marker.value) first.children.shift();
      if (!first.children.length) quote.children.shift();
      quote.data = { ...quote.data, hProperties: { dataAlert: match[1] } };
    });
  };
}

function element(
  tagName: string,
  properties: Element['properties'],
  children: Element['children'] = []
): Element {
  return { type: 'element', tagName, properties, children };
}

function text(value: string) {
  return { type: 'text' as const, value };
}

function rehypePresentation(sourcePath: string, routes: ReadonlyMap<string, string>) {
  return (tree: Root, file: { data: Record<string, unknown> }) => {
    const headings: Heading[] = [];
    const slugger = new GithubSlugger();
    const explicitIds = new Set<string>();
    const words: string[] = [];
    let hasMath = false;
    let hasDiagrams = false;

    visit(tree, 'element', (node) => {
      if (typeof node.properties.id === 'string') explicitIds.add(node.properties.id);
    });

    visit(tree, 'element', (node, index, parent) => {
      const { tagName, properties } = node;
      const level = /^h([1-6])$/.exec(tagName);
      if (level && properties.id !== 'user-content-footnote-label') {
        const label = toString(node).trim();
        if (label) {
          let id = slugger.slug(label) || slugger.slug('section');
          while (explicitIds.has(id)) id = slugger.slug(label) || slugger.slug('section');
          headings.push({ id, text: label, level: Number(level[1]) });
          node.properties.id = id;
          if (tagName === 'h1') node.tagName = 'h2';
          node.children.push(
            element(
              'a',
              {
                href: `#${encodeURIComponent(id)}`,
                className: ['heading-link'],
                ariaLabel: `Link to ${label}`,
              },
              [element('span', { ariaHidden: 'true' }, [text('#')])]
            )
          );
        }
      }

      if (tagName === 'a' && typeof properties.href === 'string') {
        const href = properties.href;
        if (href.startsWith('#')) {
          let target = href.slice(1);
          try {
            target = decodeURIComponent(target);
          } catch {
            // Leave malformed percent escapes alone.
          }
          if (explicitIds.has(`user-content-${target}`)) {
            properties.href = `#user-content-${encodeURIComponent(target)}`;
          }
        } else if (!/^(?:[\w+.-]+:|\/\/)/.test(href)) {
          const url = new URL(href, `https://portfolio.invalid${sourcePath}`);
          properties.href = `${routes.get(url.pathname) ?? url.pathname}${url.search}${url.hash}`;
        }
      }

      if (tagName === 'img') {
        properties.loading = 'lazy';
        properties.decoding = 'async';
        if (typeof properties.src === 'string' && !/^(?:[\w+.-]+:|\/)/.test(properties.src)) {
          const url = new URL(properties.src, `https://portfolio.invalid${sourcePath}`);
          properties.src = `${url.pathname}${url.search}${url.hash}`;
        }
      }

      const alert = properties.dataAlert as keyof typeof labels;
      if (tagName === 'blockquote' && Object.hasOwn(labels, alert)) {
        node.tagName = 'aside';
        node.properties = {
          className: ['markdown-alert', `markdown-alert-${alert.toLowerCase()}`],
        };
        node.children.unshift(
          element('p', { className: ['markdown-alert-title'] }, [text(labels[alert])])
        );
      }

      if (tagName === 'code' && Array.isArray(properties.className)) {
        hasMath ||= properties.className.some((name) =>
          ['math-inline', 'math-display', 'language-math'].includes(String(name))
        );
      }

      if (tagName === 'pre' && parent && index !== undefined) {
        const code = node.children.find(
          (child): child is Element => child.type === 'element' && child.tagName === 'code'
        );
        if (!code) return;
        const classes = code.properties.className;
        const language = Array.isArray(classes)
          ? classes
              .find((name) => String(name).startsWith('language-'))
              ?.toString()
              .slice(9)
          : undefined;
        if (language === 'math') {
          hasMath = true;
          return;
        }
        hasDiagrams ||= language === 'mermaid';
        if (language === 'poem') {
          parent.children[index] = element('blockquote', { className: ['markdown-poem'] }, [
            text(toString(code).trimEnd()),
          ]);
        } else {
          const copy = element(
            'button',
            { type: 'button', dataCopyCode: '', ariaLabel: 'Copy code' },
            [text('Copy')]
          );
          parent.children[index] = element(
            'figure',
            {
              className: ['markdown-code'],
              ...(language === 'mermaid' ? { dataDiagram: '' } : {}),
            },
            [
              element('figcaption', {}, [element('span', {}, [text(language || 'Code')]), copy]),
              node,
            ]
          );
        }
        return [SKIP, index + 1];
      }
    });

    visit(tree, 'element', (node, index, parent) => {
      const { tagName } = node;
      if (tagName === 'table' && parent && index !== undefined) {
        parent.children[index] = element(
          'div',
          {
            className: ['markdown-table'],
            tabIndex: 0,
            role: 'region',
            ariaLabel: 'Scrollable table',
          },
          [node]
        );
        return [SKIP, index + 1];
      }
    });

    visit(tree, 'element', (node) => {
      if (
        ['pre', 'code', 'figcaption'].includes(node.tagName) ||
        node.properties.dataFootnotes !== undefined
      )
        return SKIP;
      if (node.tagName === 'p' || /^h[1-6]$/.test(node.tagName) || node.tagName === 'td') {
        words.push(toString(node));
        return SKIP;
      }
    });

    file.data.headings = headings;
    file.data.minutes = Math.max(
      1,
      Math.ceil((words.join(' ').trim().match(/\S+/g)?.length ?? 0) / 200)
    );
    file.data.hasMath = hasMath;
    file.data.hasDiagrams = hasDiagrams;
  };
}

export function renderMarkdown(
  markdown: string,
  sourcePath: string,
  routes: ReadonlyMap<string, string>
): RenderedContent {
  const result = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkEmoji, { accessible: true })
    .use(remarkAlerts)
    .use(remarkRehype, { allowDangerousHtml: true, clobberPrefix: '' })
    .use(rehypeRaw)
    .use(rehypeSanitize, schema)
    .use(rehypePresentation, sourcePath, routes)
    .use(rehypeKatex, { trust: false, strict: 'ignore' })
    .use(rehypeHighlight, { languages: all, plainText: ['mermaid'] })
    .use(rehypeStringify)
    .processSync(markdown);

  const { headings, minutes, hasMath, hasDiagrams } = result.data as Omit<RenderedContent, 'html'>;
  return { html: String(result), headings, minutes, hasMath, hasDiagrams };
}
