import { Check, X } from "lucide-react";
import { Section, SectionHeading, cardTitle, inlineLink } from "@/components/redesign/brand";

const WhatWeTake = () => {
  const itemsWeRemove = [
    { text: "Household junk & clutter", bold: "Household junk" },
    { text: "Old Furniture Removal – couches, mattresses & more", bold: "Old Furniture Removal" },
    { text: "Appliance Recycling – fridges, washers & dryers", bold: "Appliance Recycling" },
    { text: "Yard waste & debris removal", bold: "Yard waste" },
    { text: "Construction Debris Hauling – renovation & remodel waste", bold: "Construction Debris Hauling" },
    { text: "Electronics disposal (small quantities)", bold: "Electronics disposal" },
    { text: "Office & commercial junk removal", bold: "commercial junk removal" },
    { text: "Tires (additional disposal fee)", bold: "Tires" },
    { text: "Large auto parts – engines, transmissions, bumpers, doors (fluids drained)", bold: "Large auto parts" }
  ];
  // "Tires & large auto parts" used to sit in this list. Both are in fact taken —
  // tires for an additional disposal fee, large auto parts once oil, fuel and
  // coolant are drained — so they have moved to the accepted list above. The
  // fluids themselves stay prohibited, on the "Oils, fuels & flammable liquids"
  // line, and every other restriction here is unchanged.
  const itemsWeDont = ["Hazardous waste & toxic materials", "Paints, stains & solvents", "Oils, fuels & flammable liquids", "Asbestos or contaminated items", "Batteries & chemicals", "Medical waste & sharps", "Propane tanks & pressurized containers"];
  return (
    <Section tone="dark">
      <SectionHeading dark title="What We Take — and What We Don't">
        <p>At Junk in the Truck Co., we make junk removal simple. From household clutter to heavy debris, we'll haul away almost anything with just a few exceptions for safety and compliance.</p>
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl bg-hero-paper p-6 text-hero-bg sm:p-8 lg:col-span-7">
          <h3 className={cardTitle}>Items We Remove</h3>
          <ul className="mt-5 space-y-3">
            {itemsWeRemove.map((item) => {
              const parts = item.text.split(item.bold);
              return (
                <li key={item.text} className="flex items-start gap-3 text-base leading-relaxed">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-hero-cta-deep" strokeWidth={3} aria-hidden="true" />
                  <span>
                    {parts[0]}<strong>{item.bold}</strong>{parts[1] || ''}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-xl border border-hero-text/25 p-6 sm:p-8 lg:col-span-5">
          <h3 className={cardTitle}>Items We Cannot Take</h3>
          <ul className="mt-5 space-y-3">
            {itemsWeDont.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-relaxed">
                <X className="mt-1 h-5 w-5 shrink-0 text-hero-orange" strokeWidth={3} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 text-base sm:text-lg">
        Not sure if we can take your item?{" "}
        <a href="tel:844-858-6546" className={inlineLink}>
          Call us at 844-858-6546
        </a>
        {" "}and we'll let you know right away.
      </p>
    </Section>
  );
};

export default WhatWeTake;
