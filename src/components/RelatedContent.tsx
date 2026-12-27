// RelatedContent: links a service-area page to the nearby city pages.

import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// City slug → service-area page path
const cityAreaPaths: Record<string, { name: string; href: string }> = {
  "south-tampa": { name: "South Tampa", href: "/service-areas/south-tampa-fl/" },
  "brandon": { name: "Brandon", href: "/service-areas/brandon-fl/" },
  "riverview": { name: "Riverview", href: "/service-areas/riverview-fl/" },
  "valrico": { name: "Valrico", href: "/service-areas/valrico-fl/" },
  "apollo-beach": { name: "Apollo Beach", href: "/service-areas/apollo-beach-fl/" },
  "carrollwood": { name: "Carrollwood", href: "/service-areas/carrollwood-fl/" },
  "temple-terrace": { name: "Temple Terrace", href: "/service-areas/temple-terrace-fl/" },
  "town-n-country": { name: "Town 'n' Country", href: "/service-areas/town-n-country-fl/" },
  "tampa": { name: "Tampa Bay", href: "/service-areas/" },
};

// Adjacency map for nearby cities
const cityAdjacency: Record<string, string[]> = {
  "south-tampa": ["brandon", "carrollwood", "town-n-country"],
  "brandon": ["riverview", "valrico", "south-tampa"],
  "riverview": ["brandon", "apollo-beach", "valrico"],
  "valrico": ["brandon", "riverview"],
  "apollo-beach": ["riverview", "brandon"],
  "carrollwood": ["town-n-country", "temple-terrace", "south-tampa"],
  "temple-terrace": ["carrollwood", "brandon"],
  "town-n-country": ["carrollwood", "south-tampa"],
  "tampa": ["south-tampa", "brandon", "carrollwood"],
};

interface Props {
  /** Slug of the current city, e.g. "south-tampa" */
  citySlug?: string;
  /** Heading override */
  heading?: string;
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div>
    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
      {title}
    </h3>
    {children}
  </div>
);

const PillLink: React.FC<{
  to: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}> = ({ to, icon, children }) => (
  <Link
    to={to}
    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background border border-border hover:border-primary hover:text-primary text-sm transition-colors"
  >
    {icon}
    {children}
  </Link>
);

const RelatedContent = ({
  citySlug,
  heading = "Related Services & Areas",
}: Props) => {
  const nearbyCities = citySlug
    ? (cityAdjacency[citySlug] || [])
        .map((c) => cityAreaPaths[c])
        .filter(Boolean)
    : [];

  const hasAnything =
    nearbyCities.length > 0;

  if (!hasAnything) return null;

  return (
    <section
      className="py-12 bg-muted/30 border-b border-border"
      aria-label="Related content"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">{heading}</h2>
        <Card>
          <CardContent className="p-6 space-y-6">
            {nearbyCities.length > 0 && (
              <Section title="Nearby service areas">
                <div className="flex flex-wrap gap-2">
                  {nearbyCities.map((c) => (
                    <PillLink
                      key={c.href}
                      to={c.href}
                      icon={<ChevronRight className="h-3.5 w-3.5" />}
                    >
                      {c.name}
                    </PillLink>
                  ))}
                </div>
              </Section>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default RelatedContent;
