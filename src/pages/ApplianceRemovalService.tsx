import HighlightSection from "@/components/redesign/HighlightSection";
import ServicePage from "@/components/redesign/ServicePage";
import { residentialServices } from "@/data/services";
import stoveImg from "@/assets/appliance-stove.webp";
import driverImg from "@/assets/crew-driver.webp";
import arrivingImg from "@/assets/crew-arriving.webp";
import doorImg from "@/assets/step-door.webp";

const service = residentialServices.find((s) => s.slug === "appliance-removal")!;
const relatedServices = residentialServices.filter((s) => s.slug !== "appliance-removal").slice(0, 3);

const INCLUDES = [
  "All the lifting, carrying and loading",
  "Carried out from upstairs and tight spaces",
  "One old fridge or a full set of appliances",
  "Same-day and next-day service available",
  "Your price before we start, with no hidden fees",
  "Recycling, and donation when it still works",
];

const STEPS = [
  ["Book Online", "Book in 60 seconds, call us, or text a photo of the appliance."],
  ["Free Estimate", "A single appliance starts at $99. You get the price before we start."],
  ["Fast Removal", "Have it disconnected before we arrive. We carry it out, load it and leave the area clean."],
  ["Responsible Disposal", "Working appliances are donated when possible. The rest are recycled."],
];

const FRIDGE_POINTS = [
  ["Starting at $99", "The price depends on your address and where the appliance is in your home. You get it before we start."],
  ["Refrigerators & freezers", "Kitchen fridges, garage fridges, mini fridges and freezers."],
  ["Washers & dryers", "One or both, including from upstairs laundry rooms and tight closets."],
  ["Disconnect it first", "Power, gas and water lines all need to be disconnected before we arrive. Then we take it from there."],
  ["Same-day pickup available", "Same-day and next-day pickup across Tampa Bay. Call early for the best shot at today."],
];

const ApplianceRemovalService = () => (
  <ServicePage
    service={service}
    categoryName="Junk Removal"
    categorySlug="junk-removal"
    relatedServices={relatedServices}
    title={<>Appliance <br />Removal <br />in Tampa</>}
    accent="Starting at $99."
    heroImage={{ src: stoveImg, alt: "Junk in the Truck Co crew member giving a thumbs up in front of an old stove", width: 940, height: 788, subjectLeft: true }}
    priceTitle="How Much Does Appliance Removal Cost?"
    itemsTitle="Appliances We Haul Away"
    items={["Refrigerators & freezers", "Washers & dryers", "Ovens & stoves", "Microwaves", "Dishwashers & compactors", "Air conditioners", "Water heaters", "Commercial kitchen equipment"]}
    itemsPhoto={{ src: driverImg, alt: "Crew member at the wheel of a Junk in the Truck Co truck", width: 940, height: 788 }}
    includes={INCLUDES}
    steps={STEPS}
    crewPhoto={{ src: doorImg, alt: "Customer greeting a crew member at the front door", width: 1080, height: 720 }}
  >
    <HighlightSection
      title="Refrigerator, Washer & Dryer Pickup in Tampa"
      intro="Got a new one coming, or an old one sitting in the garage? We carry it out, load it and haul it away."
      points={FRIDGE_POINTS}
      photo={{ src: arrivingImg, alt: "Junk in the Truck Co crew and truck arriving at a home", width: 1226, height: 634 }}
    />
  </ServicePage>
);

export default ApplianceRemovalService;
