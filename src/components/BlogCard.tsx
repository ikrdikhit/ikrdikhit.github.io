import { Link } from 'react-router-dom';
import { PiArrowRight } from 'react-icons/pi';
import type { BlogPost } from '../data/blogs';

export default function BlogCard({
  post,
  headingLevel = 'h2',
}: {
  post: BlogPost;
  headingLevel?: 'h2' | 'h3';
}) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const Heading = headingLevel;

  return (
    <Link
      to={`/blogs/${post.slug}`}
      className="group block rounded-3xl border border-border bg-raised hover:bg-hover transition-colors"
    >
      <article className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-5 md:gap-7 p-5 md:p-6">
        {post.image && (
          <div className="aspect-video rounded-xl overflow-hidden bg-base">
            <img
              src={post.image}
              alt=""
              width={800}
              height={450}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
        <div
          className={
            post.image
              ? 'min-w-0 flex flex-col gap-2.5'
              : 'min-w-0 flex flex-col gap-2.5 md:col-span-2'
          }
        >
          <div className="flex flex-wrap items-center gap-2">
            <time dateTime={post.date} className="text-t-muted text-sm">
              {formattedDate}
            </time>
            <ul className="content-tags" aria-label="Tags">
              {post.tags.slice(0, 2).map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <Heading className="text-2xl md:text-3xl font-serif leading-tight">{post.title}</Heading>
          <p className="text-t-muted leading-relaxed">{post.description}</p>
          <div className="flex items-center gap-2 font-medium text-sm mt-auto pt-1">
            Read article{' '}
            <PiArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </article>
    </Link>
  );
}
