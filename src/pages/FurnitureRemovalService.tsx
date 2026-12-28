import ServicePage from "@/components/redesign/ServicePage";
import { residentialServices } from "@/data/services";
import couchImg from "@/assets/step-couch.webp";
import truckloadImg from "@/assets/furniture-truckload.webp";
import crewImg from "@/assets/step-quote.webp";

const service = residentialServices.find((s) => s.slug === "furniture-removal")!;
const relatedServices = residentialServices.filter((s) => s.slug !== "furniture-removal").slice(0, 3);

const FurnitureRemovalService = () => (
  <ServicePage
    service={service}
    categoryName="Junk Removal"
    categorySlug="junk-removal"
    relatedServices={relatedServices}
    title={<>Furniture &amp; <br />Couch Removal <br />in Tampa</>}
    accent="From $99. We do the lifting."
    heroImage={{ src: couchImg, alt: "Two Junk in the Truck Co crew members carrying a couch out of a house", width: 1080, height: 720 }}
    priceTitle="How Much Does Furniture Removal Cost?"
    itemsTitle="Furniture We Haul Away"
    items={["Sofas & couches", "Chairs", "Tables", "Beds", "Dressers", "Entertainment centers", "Office furniture", "Outdoor furniture"]}
    itemsPhoto={{ src: truckloadImg, alt: "A recliner, cabinets and mattresses loaded in a junk removal truck", width: 940, height: 788 }}
    crewPhoto={{ src: crewImg, alt: "Crew member going over a quote with a customer inside their home", width: 1080, height: 720 }}
  />
);

export default FurnitureRemovalService;
