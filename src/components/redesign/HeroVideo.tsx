import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import heroMp4 from "@/assets/hero-crew.mp4";
import heroWebm from "@/assets/hero-crew.webm";

/**
 * Silent looping crew video for the desktop hero.
 *
 * It must never slow the page down, so nothing is downloaded until the page
 * has finished loading, and nothing is downloaded at all on phones and
 * tablets, on slow or data-saving connections, or for visitors who ask for
 * reduced motion. They keep the still photo underneath, which is the video's
 * first frame, so the fade-in is not a jump.
 *
 * The files are cropped to 1400px wide, with each scene reframed so its subject
 * sits on the right, clear of the headline. Keep them right-aligned.
 *
 * The clipboard in the source footage shows the internal rate card. It is
 * blurred in these files. Do not replace them with the raw footage.
 */
const HeroVideo = () => {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const conn = (
      navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    const allowed =
      window.matchMedia("(min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !conn?.saveData &&
      (!conn?.effectiveType || conn.effectiveType === "4g");
    if (!allowed) return;

    let timer: number | undefined;
    const start = () => {
      timer = window.setTimeout(() => setEnabled(true), 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!enabled || !v) return;
    // React does not reliably set the muted attribute, and autoplay needs it.
    v.muted = true;
    v.play().catch(() => {});
  }, [enabled]);

  if (!enabled) return null;

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setVisible(true);
          setPaused(false);
        }}
        onPause={() => setPaused(true)}
        className={`absolute inset-0 hidden h-full w-full object-cover object-[100%_12%] transition-opacity duration-700 lg:block ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src={heroWebm} type='video/webm; codecs="av01.0.08M.10"' />
        <source src={heroMp4} type="video/mp4" />
      </video>
      {visible && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className="absolute bottom-6 right-6 z-20 hidden h-11 w-11 items-center justify-center rounded-full bg-hero-bg/70 text-hero-text transition-colors hover:bg-hero-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-hero-text lg:flex"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
      )}
    </>
  );
};

export default HeroVideo;
