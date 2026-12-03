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
  const { content, retry } = useContent('projects', project.slug);
  const url = `${PERSONAL_INFO.baseUrl}/projects/${project.slug}`;
  const images = [
    ...(project.image
      ? [
          {
            src: project.image,
            alt: project.imageAlt ?? project.title,
            caption: project.imageCaption,
          },
        ]
      : []),
    ...(project.gallery ?? []),
  ];

  return (
    <main className="project-page">
      <SEO
        title={`${project.title} | ${PERSONAL_INFO.name}`}
        description={project.description}
        image={project.image || undefined}
        imageAlt={project.imageAlt ?? project.title}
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
        <header className="showcase-header">
          <div>
            <p className="showcase-kind">{project.type === 'project' ? 'Project' : project.type}</p>
            <h1>{project.title}</h1>
            <p className="showcase-summary">{project.description}</p>
          </div>
          <div className="showcase-meta">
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
          </div>
        </header>
        {images.length > 0 && <ProjectGallery images={images} />}
        <article className="content-columns showcase-content" aria-label="Project description">
          {content && <TableOfContents key={project.slug} headings={content.headings} />}
          <div className="content-prose">
            <MarkdownBody content={content} retry={retry} />
          </div>
        </article>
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
