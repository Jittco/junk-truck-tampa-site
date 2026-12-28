import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import type { SubService } from "@/data/services";
import LocalBusinessSchema from "./LocalBusinessSchema";
import BreadcrumbSchema from "./BreadcrumbSchema";

interface ServiceHeadProps {
  service: SubService;
  categoryName: string;
  categorySlug: string;
}

/** Title, description, canonical and schema for a service page. */
const ServiceHead = ({ service, categoryName, categorySlug }: ServiceHeadProps) => {
  // The page's real address. Not built from service.slug: four slugs differ from
  // their live URL (garage-clean-out vs garage-cleanout), which pointed the
  // canonical and breadcrumbs at addresses that only redirect.
  const pagePath = `${useLocation().pathname.replace(/\/+$/, "")}/`;

  const structuredData = service.slug === 'appliance-removal' ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Appliance Removal",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Junk in the Truck Co.",
      "image": "https://www.junkinthetruckco.com/logo.png",
      "url": "https://www.junkinthetruckco.com/services/junk-removal/appliance-removal/",
      "telephone": "844-858-6546",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "3810 W San Carlos Street",
        "addressLocality": "Tampa",
        "addressRegion": "FL",
        "postalCode": "33629",
        "addressCountry": "US"
      }
    },
    "areaServed": {
      "@type": "Place",
      "name": "Tampa Bay, Brandon, Riverview, Gibsonton, Apollo Beach, Ruskin, Valrico, Carrollwood"
    },
    "description": "Professional appliance removal in Tampa Bay. We haul refrigerators, freezers, washers, dryers, stoves, ovens, dishwashers, AC units, and more with eco-friendly disposal."
  } : {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.shortDescription,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Junk in the Truck Co",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "3810 W San Carlos Street",
        "addressLocality": "Tampa Bay",
        "addressRegion": "FL",
        "postalCode": "33629",
        "addressCountry": "US"
      },
      "telephone": "844-858-6546",
      "url": "https://www.junkinthetruckco.com"
    },
    "areaServed": "Tampa Bay, FL",
    "serviceType": service.name
  };
  const faqStructuredData = service.slug === 'garage-clean-out' ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "How much does it cost to declutter a garage?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Costs depend on volume, access, and item types. For most homes it is a few hundred dollars; extreme, wall-to-wall or hoarding cleanouts can reach into the thousands. An on-site quote is provided before any work begins."
      }
    }, {
      "@type": "Question",
      "name": "How to clean out a garage full of junk?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use four piles: keep, donate, recycle, dispose. Create a staging area, work left-to-right and top-to-bottom, box small items, and stack large items by type. For heavy or unsafe items, book a professional cleanout for safe lifting, hauling, and compliant disposal."
      }
    }, {
      "@type": "Question",
      "name": "How much to clear out a garage?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It varies with how packed the space is, presence of bulky or heavy items, stairs, and any hazardous materials. Many standard cleanouts land in the few-hundred-dollar range; multi-car or very full garages can be higher."
      }
    }, {
      "@type": "Question",
      "name": "How much is junk removal for a garage?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pricing typically reflects the truck space used plus labor and disposal. A few bulky items may be modest, while full-garage cleanouts or specialty items cost more. Providers give an upfront quote before work starts."
      }
    }, {
      "@type": "Question",
      "name": "What should I do before the crew arrives?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Unlock access, clear the driveway, separate valuables and paperwork, unplug appliances, and secure pets. Label donate vs. keep piles to speed the process."
      }
    }, {
      "@type": "Question",
      "name": "Do you donate or recycle garage items?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Usable items are donated when possible. Metals, e-waste, and cardboard are recycled, and hazardous materials are handled per local regulations."
      }
    }]
  } : service.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faq.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;
  return <>
      <LocalBusinessSchema 
        serviceName={service.name}
        serviceDescription={service.metaDescription}
        serviceUrl={`https://www.junkinthetruckco.com${pagePath}`}
      />
      <Helmet>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
        <meta property="og:title" content={service.metaTitle} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:image" content={service.heroImage} />
        <meta property="og:url" content={`https://www.junkinthetruckco.com${pagePath}`} />
        <link rel="canonical" href={`https://www.junkinthetruckco.com${pagePath}`} />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        {faqStructuredData && <script type="application/ld+json">
            {JSON.stringify(faqStructuredData)}
          </script>}
      </Helmet>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: categoryName, url: `/services/${categorySlug}/` },
          { name: service.name, url: pagePath },
        ]}
      />
    </>;
};

export default ServiceHead;
