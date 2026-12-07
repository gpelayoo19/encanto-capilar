import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

/**
 * Controles compartidos por los carruseles: anterior, puntos, siguiente y pausa.
 * `labels` trae los textos accesibles de cada carrusel.
 */
export default function CarouselControls({
  className = '',
  count,
  active,
  onSelect,
  onPrev,
  onNext,
  playing,
  onTogglePlay,
  labels,
}) {
  return (
    <div className={`carousel-controls ${className}`.trim()}>
      <button type="button" className="carousel-btn" aria-label={labels.prev} onClick={onPrev}>
        <ChevronLeft size={22} />
      </button>

      <div className="carousel-dots" role="group" aria-label={labels.dots}>
        {Array.from({ length: count }, (_, k) => (
          <button
            key={k}
            type="button"
            className={`carousel-dot${k === active ? ' is-active' : ''}`}
            aria-label={labels.dot(k)}
            aria-current={k === active ? 'true' : undefined}
            onClick={() => onSelect(k)}
          />
        ))}
      </div>

      {onNext && (
        <button type="button" className="carousel-btn" aria-label={labels.next} onClick={onNext}>
          <ChevronRight size={22} />
        </button>
      )}

      {onTogglePlay && (
        <button
          type="button"
          className="carousel-btn"
          aria-label={playing ? labels.pause : labels.play}
          onClick={onTogglePlay}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      )}
    </div>
  );
}
