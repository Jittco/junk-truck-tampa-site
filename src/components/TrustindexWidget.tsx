import { ReactNode, useEffect, useRef, useState } from "react";

interface TrustindexWidgetProps {
  /** The id after "loader.js?" in the embed code Trustindex gives you. */
  widgetId: string;
  /** Shown until the live widget appears, and kept if it never does. */
  fallback?: ReactNode;
  className?: string;
}

/**
 * A Trustindex review widget. The loader puts the widget next to its own
 * script tag, so the tag has to be added inside our container after mount
 * rather than written into the page.
 */
const TrustindexWidget = ({ widgetId, fallback, className }: TrustindexWidgetProps) => {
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
    // Small delay improves reliability when the widget is near the top.
    const timer = window.setTimeout(() => {
      // Prevent duplicate loads (React StrictMode / remounts)
      if (container.querySelector("script, .ti-widget")) return;
      const script = document.createElement("script");
      script.src = src;
      script.defer = true;
      script.async = true;
      script.onerror = () => console.error("[TrustIndex] loader failed to load");
      container.appendChild(script);
    }, 250);

    return () => {
      window.clearTimeout(timer);
      resize.disconnect();
    };
  }, [widgetId]);

  return (
    <div className={className}>
      {!ready && fallback}
      <div ref={containerRef} />
    </div>
  );
};

export default TrustindexWidget;
