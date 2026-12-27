import { Star, Clock, DollarSign, Recycle } from "lucide-react";
import { Section, SectionHeading, cardTitle } from "@/components/redesign/brand";

const features = [
  {
    icon: Star,
    title: "5-Star Rated Tampa Bay Junk Removal",
    description: "Trusted by hundreds of satisfied customers across the Tampa Bay area."
  },
  {
    icon: Clock,
    title: "Professional crews that show up on time",
    description: "Reliable service you can count on. We respect your time and schedule."
  },
  {
    icon: DollarSign,
    title: "Upfront, honest pricing with no surprises",
    description: "Transparent pricing with no hidden fees. You'll know the cost before we start."
  },
  {
    icon: Recycle,
    title: "Eco-friendly disposal",
    description: "We donate & recycle whenever possible, keeping items out of landfills."
  }
];

const WhyChooseUs = () => (
  <Section tone="paper">
    <SectionHeading title="Why Tampa Bay Chooses Junk in the Truck Co">
      <p>Experience the difference with Tampa Bay's most trusted junk removal company.</p>
    </SectionHeading>

    <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2">
      {features.map(({ icon: Icon, title, description }) => (
        <li key={title} className="flex gap-5 border-t-2 border-hero-bg pt-6">
          <Icon className="mt-0.5 h-7 w-7 shrink-0 text-hero-cta-deep" aria-hidden="true" />
          <div>
            <h3 className={cardTitle}>{title}</h3>
            <p className="mt-2 text-base leading-relaxed text-hero-muted">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

export default WhyChooseUs;
