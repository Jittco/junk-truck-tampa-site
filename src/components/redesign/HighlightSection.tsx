import { Camera, Phone } from "lucide-react";
import { SMS_BODY, SMS_PHONE, VOICE_PHONE, buildSmsHref, buildTelHref } from "@/config/hero";
import { BrandButton, Section, SectionHeading, cardTitle } from "./brand";

interface HighlightSectionProps {
  /** The h2: the item people search for by name, such as couches. */
  title: string;
  intro: string;
  /** [name, text] pairs. */
  points: string[][];
  photo: { src: string; alt: string; width: number; height: number };
}

/** One popular item in detail, on a service page. */
const HighlightSection = ({ title, intro, points, photo }: HighlightSectionProps) => (
  <Section tone="paper">
    <SectionHeading title={title}>
      <p>{intro}</p>
    </SectionHeading>
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <img {...photo} className="aspect-[6/5] w-full rounded-xl object-cover lg:order-2" loading="lazy" decoding="async" />
      <div>
        <ul className="border-t-2 border-hero-bg">
          {points.map(([name, text]) => (
            <li key={name} className="border-b border-hero-bg/20 py-5">
              <h3 className={cardTitle}>{name}</h3>
              <p className="mt-1 text-base text-hero-muted">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
          <BrandButton href={buildTelHref(VOICE_PHONE)}>
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            Call {VOICE_PHONE}
          </BrandButton>
          <BrandButton href={buildSmsHref(SMS_PHONE, SMS_BODY)} variant="outline">
            <Camera className="h-5 w-5 shrink-0" aria-hidden="true" />
            Text a photo. Get a price.
          </BrandButton>
        </div>
      </div>
    </div>
  </Section>
);

export default HighlightSection;
