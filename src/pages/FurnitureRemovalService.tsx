import ServicePage from "@/components/redesign/ServicePage";
import { residentialServices } from "@/data/services";
import { Camera, Phone } from "lucide-react";
import { BrandButton, Section, SectionHeading, cardTitle } from "@/components/redesign/brand";
import { SMS_BODY, SMS_PHONE, VOICE_PHONE, buildSmsHref, buildTelHref } from "@/config/hero";
import couchTruckImg from "@/assets/couch-truckload.webp";
import couchImg from "@/assets/step-couch.webp";
import truckloadImg from "@/assets/furniture-truckload.webp";
import crewImg from "@/assets/step-quote.webp";

const service = residentialServices.find((s) => s.slug === "furniture-removal")!;
const relatedServices = residentialServices.filter((s) => s.slug !== "furniture-removal").slice(0, 3);

const COUCH_POINTS = [
  ["From $99", "The price depends on your location and where the couch is, such as upstairs. You get it before we start."],
  ["Any size couch", "Sofas, large sectionals and recliners. We can take a couch apart if it won't fit through the door."],
  ["Same-day pickup available", "Same-day and next-day pickup across Tampa Bay. Call early for the best shot at today."],
  ["Donated when we can", "Couches in good condition go to local charities whenever possible."],
];

const FurnitureRemovalService = () => (
  <ServicePage
    service={service}
    categoryName="Junk Removal"
    categorySlug="junk-removal"
    relatedServices={relatedServices}
    title={<>Furniture <br />Removal <br />in Tampa</>}
    accent="From $99. We do the lifting."
    heroImage={{ src: couchImg, alt: "Two Junk in the Truck Co crew members carrying a couch out of a house", width: 1080, height: 720 }}
    priceTitle="How Much Does Furniture Removal Cost?"
    itemsTitle="Furniture We Haul Away"
    items={["Sofas & couches", "Chairs", "Tables", "Beds", "Dressers", "Entertainment centers", "Office furniture", "Outdoor furniture"]}
    itemsPhoto={{ src: truckloadImg, alt: "A recliner, cabinets and mattresses loaded in a junk removal truck", width: 940, height: 788 }}
    crewPhoto={{ src: crewImg, alt: "Crew member going over a quote with a customer inside their home", width: 1080, height: 720 }}
  >
    <Section tone="paper">
      <SectionHeading title="Couch Pickup in Tampa">
        <p>Just need a couch gone? Leave it where it is. We carry it out, load it and haul it away.</p>
      </SectionHeading>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <img
          src={couchTruckImg}
          alt="A cream couch loaded in a junk removal truck with mattresses and a dresser"
          className="aspect-[6/5] w-full rounded-xl object-cover lg:order-2"
          width={940}
          height={788}
          loading="lazy"
          decoding="async"
        />
        <div>
          <ul className="border-t-2 border-hero-bg">
            {COUCH_POINTS.map(([name, text]) => (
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
  </ServicePage>
);

export default FurnitureRemovalService;
