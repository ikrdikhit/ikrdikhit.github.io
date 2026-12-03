import { PiFileText, PiGlobe, PiGithubLogo } from 'react-icons/pi';
import { Link } from 'react-router-dom';
import type { ShowcaseItem } from '../data/projects';
import BasePopup from './BasePopup';

interface ProjectPopupProps {
  project: ShowcaseItem;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectPopup({ project, isOpen, onClose }: ProjectPopupProps) {
  return (
    <BasePopup isOpen={isOpen} onClose={onClose} className="p-5 sm:p-6" ariaLabel={project.title}>
      <h2 className="font-serif italic text-3xl mb-3 pr-12">{project.title}</h2>
      {project.image && (
        <img
          src={project.image}
          alt={project.imageAlt ?? project.title}
          className="w-full aspect-video object-cover rounded-xl bg-base mb-4"
          width={800}
          height={450}
          decoding="async"
        />
      )}
      <p className="text-t-muted mb-5 leading-relaxed">{project.description}</p>
      <div className="flex flex-wrap gap-2">
        <Link to={`/projects/${project.slug}`} className="site-control">
          <PiFileText aria-hidden="true" /> View project
        </Link>
        {project.previewUrl && (
          <a
            href={project.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-control"
          >
            <PiGlobe aria-hidden="true" /> Preview
          </a>
        )}
        {project.sourceUrl && (
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-control"
          >
            <PiGithubLogo aria-hidden="true" /> Source
          </a>
        )}
      </div>
    </BasePopup>
  );
}
