import { useEffect, useRef, useState } from 'react';
import { PiCaretLeft, PiCaretRight, PiMagnifyingGlassPlus } from 'react-icons/pi';
import type { ProjectImage } from '../../data/projects';
import BasePopup from '../BasePopup';
import ImageViewer from './ImageViewer';

export default function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const [failedSrc, setFailedSrc] = useState('');
  const thumbnails = useRef<HTMLDivElement>(null);
  const image = images[index];
  const multiple = images.length > 1;

  function step(offset: number) {
    setIndex((current) => (current + offset + images.length) % images.length);
  }

  useEffect(() => {
    const strip = thumbnails.current;
    const tile = strip?.children[index];
    if (!strip || !(tile instanceof HTMLElement)) return;
    if (tile.offsetLeft < strip.scrollLeft) strip.scrollLeft = tile.offsetLeft;
    else if (tile.offsetLeft + tile.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollLeft = tile.offsetLeft + tile.offsetWidth - strip.clientWidth;
    }
  }, [index, multiple]);

  return (
    <section className="project-gallery" aria-label="Project images">
      <figure>
        <div className="gallery-stage">
          {failedSrc === image.src ? (
            <p className="gallery-unavailable" role="status">
              Image unavailable
            </p>
          ) : (
            <button
              type="button"
              className="gallery-image-button"
              aria-label={`Enlarge ${image.alt}`}
              aria-haspopup="dialog"
              onClick={() => {
                setOpened(true);
                setIsOpen(true);
              }}
            >
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                decoding="async"
                fetchPriority={index === 0 ? 'high' : 'auto'}
                onError={() => setFailedSrc(image.src)}
              />
              <span className="gallery-enlarge" aria-hidden="true">
                <PiMagnifyingGlassPlus size={19} />
              </span>
            </button>
          )}
        </div>
        {(image.caption || multiple) && (
          <figcaption className="gallery-caption">
            <span aria-live={isOpen ? 'off' : 'polite'}>{image.caption}</span>
            {multiple && (
              <div className="gallery-navigation" aria-label="Browse project images" role="group">
                <button
                  className="gallery-nav"
                  type="button"
                  aria-label="Previous image"
                  onClick={() => step(-1)}
                >
                  <PiCaretLeft size={17} aria-hidden="true" />
                </button>
                <span className="gallery-count" aria-live={isOpen ? 'off' : 'polite'}>
                  {index + 1} / {images.length}
                </span>
                <button
                  className="gallery-nav"
                  type="button"
                  aria-label="Next image"
                  onClick={() => step(1)}
                >
                  <PiCaretRight size={17} aria-hidden="true" />
                </button>
              </div>
            )}
          </figcaption>
        )}
      </figure>
      {multiple && (
        <div
          ref={thumbnails}
          className="gallery-thumbnails"
          aria-label="Choose an image"
          role="group"
        >
          {images.map(({ src, thumbnail, alt }, position) => (
            <button
              key={`${src}-${position}`}
              type="button"
              className="gallery-thumbnail"
              aria-pressed={index === position}
              aria-label={`Image ${position + 1}: ${alt}`}
              onClick={() => setIndex(position)}
            >
              <img
                src={thumbnail ?? src}
                alt=""
                width={112}
                height={70}
                decoding="async"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
      <BasePopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        ariaLabel="Project image viewer"
        className="viewer-dialog"
      >
        {opened && (
          <ImageViewer
            active={isOpen}
            image={image}
            index={index}
            total={images.length}
            step={step}
          />
        )}
      </BasePopup>
    </section>
  );
}
