import { Home, Building, Wrench, Key, Briefcase, Heart, Truck, MapPin, Hammer, TreePine, Church } from "lucide-react";
import { BrandButton, Section, SectionHeading, cardTitle } from "@/components/redesign/brand";
const WhoWeHelp = () => {
  const situations = [{
    icon: <Truck className="h-6 w-6" />,
    text: "Moving cleanouts (before or after a move in Tampa or St. Pete)"
  }, {
    icon: <Home className="h-6 w-6" />,
    text: "Garage, attic, or basement cleanouts in Hillsborough & Pinellas"
  }, {
    icon: <Heart className="h-6 w-6" />,
    text: "Estate cleanouts for families handling a property"
  }, {
    icon: <Hammer className="h-6 w-6" />,
    text: "Renovation & remodeling debris removal for contractors"
  }, {
    icon: <TreePine className="h-6 w-6" />,
    text: "Yard cleanups & storm debris removal in Tampa Bay"
  }, {
    icon: <Briefcase className="h-6 w-6" />,
    text: "Office or commercial junk hauling"
  }, {
    icon: <Key className="h-6 w-6" />,
    text: "Tenant turnover & eviction cleanouts for landlords & property managers"
  }];
  const whoUsesUs = [{
    icon: <Home className="h-6 w-6" />,
    text: "Tampa Bay homeowners & renters"
  }, {
    icon: <MapPin className="h-6 w-6" />,
    text: "Realtors preparing homes for sale in Hillsborough & Pinellas"
  }, {
    icon: <Wrench className="h-6 w-6" />,
    text: "Contractors & renovation crews across Tampa Bay"
  }, {
    icon: <Building className="h-6 w-6" />,
    text: "Landlords & property managers handling tenant cleanouts"
  }, {
    icon: <Briefcase className="h-6 w-6" />,
    text: "Businesses & office managers in need of bulk junk removal"
  }, {
    icon: <Church className="h-6 w-6" />,
    text: "Community organizations, churches & nonprofits"
  }];
  const groups = [
    { title: "Situations We Handle in Tampa Bay", items: situations },
    { title: "Who Uses Our Junk Removal Services", items: whoUsesUs },
  ];
  return (
    <Section tone="paper">
      <SectionHeading title="Who We Help in Tampa Bay & When We Can Help">
        <p>
          Whether you live in Tampa, St. Petersburg, Clearwater, or anywhere across Hillsborough and Pinellas County, Junk in the Truck Co. provides fast, reliable junk removal. From one-time cleanouts to ongoing property support, here are the most common people and situations we help every day.
        </p>
      </SectionHeading>

      <div className="grid gap-12 lg:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className={`border-b-2 border-hero-bg pb-4 ${cardTitle}`}>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.text} className="flex items-start gap-4 border-b border-hero-bg/15 py-3.5 text-base leading-relaxed">
                  <span className="shrink-0 text-hero-cta-deep" aria-hidden="true">{item.icon}</span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-10 text-base font-semibold sm:text-lg">
        No matter where you are in Tampa Bay, if you've got junk, we've got the truck.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <BrandButton href="https://book.housecallpro.com/book/JunkintheTruckco/2eef934dbbae44e09e5d7b3ec87330ae" target="_blank" rel="noopener noreferrer" aria-label="Book junk removal online with Junk in the Truck Co (opens in a new tab)">
          Book Junk Removal
        </BrandButton>
        <BrandButton variant="outline" href="tel:844-858-6546" aria-label="Call us: 844-858-6546, Junk in the Truck Co">
          Call Us: 844-858-6546
        </BrandButton>
      </div>
    </Section>
  );
};
export default WhoWeHelp;
