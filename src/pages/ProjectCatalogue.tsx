import { Link } from 'react-router-dom';
import { PiArrowRight } from 'react-icons/pi';
import { PROJECTS, type ShowcaseItem } from '../data/projects';
import SearchPage from '../components/SearchPage';
import SEO from '../components/SEO';
import { PERSONAL_INFO } from '../data/config';

const description = 'A collection of my websites, prototypes, motion graphics, and more.';

export default function ProjectCatalogue() {
  return (
    <SearchPage<ShowcaseItem>
      title="Project Catalogue"
      description={description}
      items={PROJECTS}
      searchPlaceholder="Search projects..."
      containerClassName="grid grid-cols-1 md:grid-cols-2 gap-6"
      seoComponent={
        <SEO
          title={`Project Catalogue | ${PERSONAL_INFO.name}`}
          description={description}
          url={`${PERSONAL_INFO.baseUrl}/projects`}
        />
      }
      renderItem={(project) => (
        <article
          key={project.slug}
          className="relative flex flex-col gap-4 p-5 rounded-3xl border border-border bg-raised hover:bg-hover transition-colors"
        >
          {project.image && (
            <div className="aspect-video rounded-xl overflow-hidden bg-base">
              <img
                src={project.image}
                alt={project.imageAlt ?? ''}
                width={800}
                height={450}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium capitalize text-t-muted">{project.type}</span>
            <ul className="content-tags" aria-label="Project tags">
              {project.tags.slice(0, 2).map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <h2 className="text-3xl font-serif italic">{project.title}</h2>
          <p className="text-t-muted leading-relaxed">{project.description}</p>
          <div className="mt-auto flex flex-wrap items-center gap-2">
            {project.previewUrl && (
              <a
                className="site-control relative z-10"
                href={project.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Preview
              </a>
            )}
            {project.sourceUrl && (
              <a
                className="site-control relative z-10"
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source
              </a>
            )}
            <Link
              to={`/projects/${project.slug}`}
              aria-label={`View project: ${project.title}`}
              className="ml-auto inline-flex gap-2 items-center py-2 rounded font-medium text-sm after:absolute after:inset-0 after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-accent"
            >
              View project <PiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      )}
    />
  );
}
