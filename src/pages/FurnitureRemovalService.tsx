import HighlightSection from "@/components/redesign/HighlightSection";
import ServicePage from "@/components/redesign/ServicePage";
import { residentialServices } from "@/data/services";
import couchTruckImg from "@/assets/couch-truckload.webp";
import couchImg from "@/assets/step-couch.webp";
import truckloadImg from "@/assets/furniture-truckload.webp";
import crewImg from "@/assets/step-quote.webp";

const service = residentialServices.find((s) => s.slug === "furniture-removal")!;
const relatedServices = residentialServices.filter((s) => s.slug !== "furniture-removal").slice(0, 3);

const INCLUDES = [
  "Carried out from any room, upstairs included",
  "Taken apart if it won't fit through the door",
  "One piece or a whole house of furniture",
  "Same-day and next-day service available",
  "Your price before we start, with no hidden fees",
  "Donation and recycling whenever possible",
];

const STEPS = [
  ["Book Online", "Book in 60 seconds, call us, or text a photo of the furniture."],
  ["Free Estimate", "We price it by how much of the truck it fills. Single items start at $99."],
  ["Fast Removal", "Leave it where it is. We carry it out and load it."],
  ["Responsible Disposal", "Good pieces are donated when possible, and we recycle what we can."],
];

const COUCH_POINTS = [
  ["Starting at $99", "The price depends on your location and where the couch is, such as upstairs. You get it before we start."],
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
    accent="Starting at $99."
    heroImage={{ src: couchImg, alt: "Two Junk in the Truck Co crew members carrying a couch out of a house", width: 1080, height: 720 }}
    priceTitle="How Much Does Furniture Removal Cost?"
    itemsTitle="Furniture We Haul Away"
    items={["Sofas & couches", "Chairs", "Tables", "Beds & mattresses", "Dressers", "Entertainment centers", "Office furniture", "Outdoor furniture"]}
    itemsPhoto={{ src: truckloadImg, alt: "A recliner, cabinets and mattresses loaded in a junk removal truck", width: 940, height: 788 }}
    includes={INCLUDES}
    steps={STEPS}
    crewPhoto={{ src: crewImg, alt: "Crew member going over a quote with a customer inside their home", width: 1080, height: 720 }}
  >
    <HighlightSection
      title="Couch Removal & Pickup in Tampa"
      intro="Just need a couch gone? Leave it where it is. We carry it out, load it and haul it away."
      points={COUCH_POINTS}
      photo={{ src: couchTruckImg, alt: "A cream couch loaded in a junk removal truck with mattresses and a dresser", width: 940, height: 788 }}
    />
  </ServicePage>
);

export default FurnitureRemovalService;
