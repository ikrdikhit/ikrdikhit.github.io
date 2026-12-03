import { Link, useParams } from 'react-router-dom';
import { PiArrowLeft, PiGlobe, PiGithubLogo } from 'react-icons/pi';
import { PROJECTS, type ShowcaseItem } from '../data/projects';
import { PERSONAL_INFO } from '../data/config';
import SEO from '../components/SEO';
import TableOfContents from '../components/TableOfContents';
import ProjectGallery from '../components/project/ProjectGallery';
import MarkdownBody from '../content/MarkdownBody';
import useContent from '../content/useContent';
import '../components/project/project.css';

function Showcase({ project }: { project: ShowcaseItem }) {
  const { content, retry } = useContent(
    'projects',
    project.slug,
    Boolean(project.markdownFile?.trim())
  );
  const url = `${PERSONAL_INFO.baseUrl}/projects/${project.slug}`;
  const summary = project.description?.trim();
  const images = [
    ...(project.image
      ? [
          {
            src: project.image,
            alt: project.imageAlt ?? project.title,
            caption: project.imageCaption,
            width: project.imageWidth,
            height: project.imageHeight,
          },
        ]
      : []),
    ...(project.gallery ?? []),
  ];
  const hasMedia = images.length > 0;

  return (
    <main className="project-page">
      <SEO
        title={`${project.title} | ${PERSONAL_INFO.name}`}
        description={summary || undefined}
        image={images[0]?.src}
        imageAlt={images[0]?.alt}
        url={url}
        breadcrumbs={[
          { name: 'Projects', url: `${PERSONAL_INFO.baseUrl}/projects` },
          { name: project.title, url },
        ]}
      />
      <div className="project-shell">
        <Link to="/projects" className="content-back">
          <PiArrowLeft aria-hidden="true" /> All projects
        </Link>
        <div className="project-overview" data-media={hasMedia}>
          <header className="showcase-header">
            <p className="showcase-kind">{project.type}</p>
            <h1>{project.title}</h1>
            {summary && <p className="showcase-summary">{summary}</p>}
            {project.tags.length > 0 && (
              <ul className="content-tags" aria-label="Project tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
            {(project.previewUrl || project.sourceUrl) && (
              <div className="showcase-actions">
                {project.previewUrl && (
                  <a
                    className="site-control showcase-primary"
                    href={project.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <PiGlobe aria-hidden="true" /> Live preview
                  </a>
                )}
                {project.sourceUrl && (
                  <a
                    className="site-control"
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <PiGithubLogo aria-hidden="true" /> Source code
                  </a>
                )}
              </div>
            )}
          </header>
          {hasMedia && <ProjectGallery images={images} />}
        </div>
        {(content?.html.trim() || content === null) && (
          <article className="content-columns showcase-content" aria-label="Project description">
            {content && <TableOfContents headings={content.headings} />}
            <div className="content-prose">
              <MarkdownBody content={content} retry={retry} />
            </div>
          </article>
        )}
      </div>
    </main>
  );
}

export default function Project() {
  const { id } = useParams();
  const project = PROJECTS.find(({ slug }) => slug === id);
  if (project) return <Showcase key={project.slug} project={project} />;

  return (
    <main className="min-h-screen grid place-content-center justify-items-center gap-4">
      <h1 className="text-3xl font-serif italic">Project not found</h1>
      <Link className="content-back" to="/projects">
        All projects
      </Link>
    </main>
  );
}
