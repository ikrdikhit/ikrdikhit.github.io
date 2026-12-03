import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { PiCaretLeft, PiCaretRight, PiMinus, PiPlus } from 'react-icons/pi';
import type { ProjectImage } from '../../data/projects';

const zoomLevels = [1, 1.5, 2, 3, 4];
const emptySize = { width: 0, height: 0 };

interface ImageViewerProps {
  active: boolean;
  image: ProjectImage;
  index: number;
  total: number;
  step: (offset: number) => void;
}

export default function ImageViewer({ active, image, index, total, step }: ImageViewerProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState(emptySize);
  const [loaded, setLoaded] = useState<{ src: string; width: number; height: number }>();
  const imageSize = loaded?.src === image.src ? loaded : emptySize;
  const [failedSrc, setFailedSrc] = useState('');
  const [zoomIndex, setZoomIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const pointer = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(
    null
  );
  const zoom = zoomLevels[zoomIndex];

  useEffect(() => {
    if (active) setZoomIndex(0);
  }, [active, index]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => {
      if (stage.offsetWidth > 0 && stage.offsetHeight > 0) {
        setStageSize({ width: stage.offsetWidth, height: stage.offsetHeight });
      }
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const fit =
    imageSize.width > 0 && stageSize.width > 0
      ? Math.min(stageSize.width / imageSize.width, stageSize.height / imageSize.height, 1)
      : 0;

  function changeZoom(nextIndex: number) {
    const stage = stageRef.current;
    if (!stage || !fit || nextIndex === zoomIndex) return;
    const centerX = (stage.scrollLeft + stage.clientWidth / 2) / stage.scrollWidth;
    const centerY = (stage.scrollTop + stage.clientHeight / 2) / stage.scrollHeight;
    setZoomIndex(nextIndex);
    requestAnimationFrame(() => {
      stage.scrollLeft = centerX * stage.scrollWidth - stage.clientWidth / 2;
      stage.scrollTop = centerY * stage.scrollHeight - stage.clientHeight / 2;
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === '+' || event.key === '=')
      changeZoom(Math.min(zoomIndex + 1, zoomLevels.length - 1));
    else if (event.key === '-') changeZoom(Math.max(zoomIndex - 1, 0));
    else if (event.key === '0') changeZoom(0);
    else if (
      zoomIndex === 0 &&
      total > 1 &&
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    ) {
      step(event.key === 'ArrowLeft' ? -1 : 1);
    } else return;
    event.preventDefault();
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const stage = event.currentTarget;
    if (event.pointerType === 'mouse' && zoomIndex === 0) return;
    if (!event.isPrimary || event.button !== 0 || (event.pointerType === 'touch' && zoomIndex > 0))
      return;
    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: stage.scrollLeft,
      top: stage.scrollTop,
    };
    stage.setPointerCapture(event.pointerId);
    if (zoomIndex > 0) setDragging(true);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId || zoomIndex === 0) return;
    event.currentTarget.scrollLeft = start.left + start.x - event.clientX;
    event.currentTarget.scrollTop = start.top + start.y - event.clientY;
  }

  function finishPointer(event: PointerEvent<HTMLDivElement>, swipe: boolean) {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId) return;
    pointer.current = null;
    setDragging(false);
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (
      swipe &&
      zoomIndex === 0 &&
      total > 1 &&
      Math.abs(x) > 45 &&
      Math.abs(x) > Math.abs(y) * 1.5
    ) {
      step(x > 0 ? -1 : 1);
    }
  }

  return (
    <div className="viewer" onKeyDown={onKeyDown}>
      <div className="viewer-toolbar">
        <span className="gallery-count" aria-live="polite">
          {index + 1} / {total}
        </span>
        <div className="viewer-zoom" aria-label="Zoom controls" role="group">
          <button
            type="button"
            className="viewer-icon"
            aria-label="Zoom out"
            disabled={!fit || zoomIndex === 0}
            onClick={() => changeZoom(zoomIndex - 1)}
          >
            <PiMinus size={18} />
          </button>
          <button
            type="button"
            className="viewer-reset"
            aria-label="Reset zoom"
            aria-live="polite"
            disabled={!fit}
            onClick={() => changeZoom(0)}
          >
            {zoomIndex === 0 ? 'Fit' : `${zoom * 100}%`}
          </button>
          <button
            type="button"
            className="viewer-icon"
            aria-label="Zoom in"
            disabled={!fit || zoomIndex === zoomLevels.length - 1}
            onClick={() => changeZoom(zoomIndex + 1)}
          >
            <PiPlus size={18} />
          </button>
        </div>
      </div>
      <div
        ref={stageRef}
        className="viewer-stage"
        data-zoomed={zoomIndex > 0}
        data-dragging={dragging}
        tabIndex={0}
        role="region"
        aria-label="Zoomable image"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => finishPointer(event, true)}
        onPointerCancel={(event) => finishPointer(event, false)}
        onLostPointerCapture={(event) => finishPointer(event, false)}
      >
        <div className="viewer-plane">
          {failedSrc === image.src ? (
            <p className="text-t-muted">Image unavailable</p>
          ) : (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              draggable={false}
              onLoad={(event) =>
                setLoaded({
                  src: image.src,
                  width: event.currentTarget.naturalWidth,
                  height: event.currentTarget.naturalHeight,
                })
              }
              onError={() => setFailedSrc(image.src)}
              style={
                fit
                  ? { width: imageSize.width * fit * zoom, height: imageSize.height * fit * zoom }
                  : { visibility: 'hidden' }
              }
            />
          )}
        </div>
      </div>
      <div className="viewer-footer">
        <p>{image.caption || image.alt}</p>
        <div className="viewer-footer-actions">
          <a href={image.src} target="_blank" rel="noopener noreferrer">
            Open original
          </a>
          {total > 1 && (
            <>
              <button
                type="button"
                className="viewer-icon"
                aria-label="Previous image"
                onClick={() => step(-1)}
              >
                <PiCaretLeft size={20} />
              </button>
              <button
                type="button"
                className="viewer-icon"
                aria-label="Next image"
                onClick={() => step(1)}
              >
                <PiCaretRight size={20} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
