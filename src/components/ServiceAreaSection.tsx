import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { Section, SectionHeading, buttonClass, cardTitle } from "@/components/redesign/brand";

const ServiceAreaSection = () => {
  const serviceAreas: { name: string; href: string }[] = [
    { name: "South Tampa", href: "/service-areas/south-tampa-fl/" },
    { name: "Clearwater", href: "/service-areas/clearwater-fl/" },
    { name: "Carrollwood", href: "/service-areas/carrollwood-fl/" },
    { name: "Davis Island", href: "/service-areas/davis-islands-fl/" },
    { name: "Temple Terrace", href: "/service-areas/temple-terrace-fl/" },
    { name: "Citrus Park", href: "/service-areas/citrus-park-fl/" },
    { name: "Tampa Palms", href: "/service-areas/tampa-palms-fl/" },
    { name: "Pinellas Park", href: "/service-areas/pinellas-park-fl/" },
    { name: "Riverview", href: "/service-areas/riverview-fl/" },
    { name: "Bloomingdale", href: "/service-areas/bloomingdale-fl/" },
  ];

  return (
    <Section tone="paper">
      <SectionHeading title="Junk Removal Service Areas Across Tampa Bay">
        <p>
          Junk in the Truck Co proudly provides professional junk removal services throughout Tampa Bay.
          Our local crews serve homeowners and businesses across Hillsborough and Pinellas Counties with
          fast, reliable service.
        </p>
      </SectionHeading>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3523.1234567890123!2d-82.5066304!3d27.9232938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2c48e9a5b7c3d%3A0x1234567890abcdef!2sJunk%20in%20the%20Truck%20Co%20Junk%20Removal!5e0!3m2!1sen!2sus!4v1234567890123"
          width="100%"
          height="400"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Junk in the Truck Co Service Area Map"
          className="block w-full rounded-xl border-0 bg-hero-sand lg:col-span-7"
        />

        <div className="lg:col-span-5">
          <h3 className={cardTitle}>Areas We Serve</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-6">
            {serviceAreas.map((area) => (
              <li key={area.href} className="border-b border-hero-bg/15">
                <Link
                  to={area.href}
                  className="flex min-h-12 items-center text-base font-semibold underline-offset-4 hover:text-hero-banner hover:underline"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/service-areas" className={`mt-8 w-full sm:w-auto ${buttonClass()}`}>
            <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
            View All Service Areas
          </Link>
        </div>
      </div>
    </Section>
  );
};

export default ServiceAreaSection;
