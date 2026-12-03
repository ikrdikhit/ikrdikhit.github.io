import { PiArrowRight } from 'react-icons/pi';
import type { ShowcaseItem } from '../data/projects';

export default function ProjectCard({
  project,
  onClick,
}: {
  project: ShowcaseItem;
  onClick: () => void;
}) {
  if (project.displayStyle === 'text') {
    return (
      <div className="col-span-full py-5 border-b border-border">
        <button
          type="button"
          onClick={onClick}
          aria-haspopup="dialog"
          className="group flex items-center gap-3 cursor-pointer rounded"
        >
          <span className="font-serif italic text-3xl md:text-4xl">{project.title}</span>
          <PiArrowRight
            className="w-5 h-5 text-t-muted transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={`View project: ${project.title}`}
      className="group grid gap-3 text-left cursor-pointer rounded-3xl"
      onClick={onClick}
    >
      <span className="block rounded-3xl overflow-hidden aspect-video bg-raised border border-border group-hover:border-t-muted transition-colors">
        {project.image && (
          <img
            src={project.image}
            alt=""
            width={800}
            height={450}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
            loading="lazy"
            decoding="async"
          />
        )}
      </span>
      <span className="flex justify-between gap-2 items-center px-1">
        <span className="font-semibold">{project.title}</span>
        <span className="text-sm text-t-muted capitalize">{project.type}</span>
      </span>
    </button>
  );
}
