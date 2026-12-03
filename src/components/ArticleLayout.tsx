import { Link } from 'react-router-dom';
import { PiArrowLeft } from 'react-icons/pi';
import type { BlogPost } from '../data/blogs';
import { PERSONAL_INFO } from '../data/config';
import MarkdownBody from '../content/MarkdownBody';
import useContent from '../content/useContent';
import SEO from './SEO';
import TableOfContents from './TableOfContents';

export default function ArticleLayout({ post }: { post: BlogPost }) {
  const { content, retry } = useContent('blogs', post.slug);
  const url = `${PERSONAL_INFO.baseUrl}/blogs/${post.slug}`;
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <main className="reading-page">
      <SEO
        title={`${post.title} | ${PERSONAL_INFO.name}`}
        description={post.description}
        image={post.image}
        imageAlt={post.title}
        type="article"
        url={url}
        datePublished={post.date}
        tags={post.tags}
        breadcrumbs={[
          { name: 'Blogs', url: `${PERSONAL_INFO.baseUrl}/blogs` },
          { name: post.title, url },
        ]}
      />

      <div className="article-progress" aria-hidden="true" />
      <article className="h-entry" itemScope itemType="https://schema.org/BlogPosting">
        <header className="article-header">
          <Link className="content-back" to="/blogs">
            <PiArrowLeft aria-hidden="true" /> All articles
          </Link>
          <h1 className="p-name entry-title" itemProp="headline">
            {post.title}
          </h1>
          <p className="article-summary p-summary entry-summary" itemProp="description">
            {post.description}
          </p>
          <div className="article-meta">
            <span className="p-author" itemProp="author">
              {PERSONAL_INFO.name}
            </span>
            <time dateTime={post.date} itemProp="datePublished">
              {formattedDate}
            </time>
            <span className="article-read-time">
              {content ? `${content.minutes} min read` : ''}
            </span>
          </div>
          {post.tags.length > 0 && (
            <ul className="content-tags" aria-label="Article tags">
              {post.tags.map((tag) => (
                <li key={tag} className="p-category">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          {post.image && (
            <img
              className="article-cover u-photo"
              src={post.image}
              alt={post.title}
              width={800}
              height={450}
              fetchPriority="high"
              decoding="async"
            />
          )}
        </header>
        <div className="content-columns">
          {content && <TableOfContents key={post.slug} headings={content.headings} />}
          <div className="content-prose">
            <MarkdownBody content={content} retry={retry} />
            {content && (
              <Link className="content-back article-end-link" to="/blogs">
                <PiArrowLeft aria-hidden="true" /> All articles
              </Link>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
