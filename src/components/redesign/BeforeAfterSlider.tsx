import { useCallback, useRef, useState } from "react";
import { cardTitle } from "./brand";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  alt: string;
  title: string;
  detail: string;
}

/**
 * Draggable before/after comparison. For junk removal the transformation IS the product, so the two states need to be
 * in the same frame at the same moment. Dragging the handle is also the single
 * most engaging thing on the page — it invites a hand.
 *
 * Pointer events rather than mouse/touch pairs so pen and touch work for free.
 */
const BeforeAfterSlider = ({
  before,
  after,
  alt,
  title,
  detail,
}: BeforeAfterSliderProps) => {
  const [pct, setPct] = useState(55);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.min(100, Math.max(0, next)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    setDragging(true);
    setFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setFromClientX(e.clientX);
  };

  const endDrag = () => setDragging(false);

  // Keyboard support: the handle is a real slider, so arrow keys move it.
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPct((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPct((p) => Math.min(100, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPct(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPct(100);
    }
  };

  return (
    <figure className="group">
      <div
        ref={frameRef}
        className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-xl bg-hero-bg md:aspect-[16/10]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
      >
        {/* AFTER sits underneath and is fully painted. */}
        <img
          src={after}
          alt={`${alt} — after`}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />

        {/* BEFORE is clipped to the handle position. inset() keeps the image
            at its natural size so the two halves stay in register — animating
            width would scale the photo and break the illusion. */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <img
            src={before}
            alt={`${alt} — before`}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>

        <span className="pointer-events-none absolute left-4 top-4 rounded-md bg-hero-bg px-3 py-1.5 font-hero text-xs font-black uppercase italic text-hero-text">
          Before
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-md bg-hero-cta px-3 py-1.5 font-hero text-xs font-black uppercase italic text-hero-bg">
          After
        </span>

        {/* Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Reveal before and after for ${alt}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          onKeyDown={onKeyDown}
          className="absolute inset-y-0 z-10 w-1 -translate-x-1/2 bg-hero-paper shadow-[0_0_0_1px_rgba(26,22,20,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hero-orange"
          style={{ left: `${pct}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-hero-paper shadow-lg transition-transform duration-200 ease-out group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-hero-bg"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 6 4 12l5 6M15 6l5 6-5 6" />
            </svg>
          </span>
        </div>
      </div>

      <figcaption className="mt-4">
        <h3 className={cardTitle}>{title}</h3>
        <p className="mt-1 text-base text-hero-muted">{detail}</p>
      </figcaption>
    </figure>
  );
};

export default BeforeAfterSlider;
