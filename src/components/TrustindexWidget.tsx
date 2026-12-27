import { ReactNode, useEffect, useRef, useState } from "react";

interface TrustindexWidgetProps {
  /** The id after "loader.js?" in the embed code Trustindex gives you. */
  widgetId: string;
  /** Shown until the live widget appears, and kept if it never does. */
  fallback?: ReactNode;
  className?: string;
  /** Wait until the visitor scrolls near it. Use for anything below the fold. */
  lazy?: boolean;
}

/**
 * A Trustindex review widget. The loader puts the widget next to its own
 * script tag, so the tag has to be added inside our container after mount
 * rather than written into the page.
 */
const TrustindexWidget = ({ widgetId, fallback, className, lazy = false }: TrustindexWidgetProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const check = () => {
      const widget = container.querySelector<HTMLElement>(".ti-widget");
      if (widget && widget.offsetHeight > 0) setReady(true);
    };
    const resize = new ResizeObserver(check);
    resize.observe(container);

    const src = `https://cdn.trustindex.io/loader.js?${widgetId}`;
    let timer: number | undefined;
    const load = () => {
      // Prevent duplicate loads (React StrictMode / remounts)
      if (container.querySelector("script, .ti-widget")) return;
      const script = document.createElement("script");
      script.src = src;
      script.defer = true;
      script.async = true;
      script.onerror = () => console.error("[TrustIndex] loader failed to load");
      container.appendChild(script);
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        load();
      },
      { rootMargin: "600px" },
    );
    if (lazy) near.observe(container);
    // Small delay improves reliability when the widget is near the top.
    else timer = window.setTimeout(load, 250);

    return () => {
      window.clearTimeout(timer);
      near.disconnect();
      resize.disconnect();
    };
  }, [widgetId, lazy]);

  return (
    <div className={className}>
      {!ready && fallback}
      <div ref={containerRef} />
    </div>
  );
};

export default TrustindexWidget;
