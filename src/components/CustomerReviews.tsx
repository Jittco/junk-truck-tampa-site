import { useEffect, useRef } from 'react';
import { ReviewRating, Section, SectionHeading } from "@/components/redesign/brand";

const CustomerReviews = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scriptSrc = 'https://cdn.trustindex.io/loader.js?70ae7c528dd947220a166ea296a';

    // Prevent duplicate loads (React StrictMode / remounts)
    if (container.querySelector(`script[src="${scriptSrc}"]`)) return;

    const script = document.createElement('script');
    script.src = scriptSrc;
    script.defer = true;
    script.async = true;

    script.onload = () => {
      console.debug('[TrustIndex] loader loaded');
    };

    script.onerror = () => {
      console.error('[TrustIndex] loader failed to load');
    };

    // Small delay improves reliability when the section is near the top of the page
    const timer = window.setTimeout(() => {
      container.appendChild(script);
    }, 250);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <Section tone="sand">
      <SectionHeading title="5-Star Junk Removal in Tampa Bay — Verified Customer Reviews">
        <ReviewRating className="mb-4 text-hero-bg" />
        <p>Real reviews from homeowners, contractors, and businesses across Tampa Bay.</p>
      </SectionHeading>

      <div ref={containerRef} id="trustindex-widget">
        {/* TrustIndex widget will be loaded here */}
      </div>
    </Section>
  );
};

export default CustomerReviews;
