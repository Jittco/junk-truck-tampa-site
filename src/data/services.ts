import shedBeforeImage from "@/assets/shed-before-new.jpg";
import pergolaImage from "@/assets/pergola-removal.jpg";
import drivewayImage from "@/assets/driveway-demolition.jpg";

// CMS Data Structure for Junk in the Truck Co
export interface SubService {
  name: string;
  slug: string;
  shortDescription: string;
  /** Page heading, when it should not be "<name> in Tampa Bay". */
  heading?: string;
  longDescription: string;
  heroImage: string;
  icon?: string;
  metaTitle: string;
  metaDescription: string;
  faq: { question: string; answer: string; }[];
  order: number;
  appliancesWeRemove?: {
    intro: string;
    items: string[];
    closing: string;
  };
}

export interface ServiceCategory {
  name: string;
  slug: string;
  intro: string;
  heroImage: string;
  order: number;
  services: SubService[];
}

// Service Categories Data
export const serviceCategories: ServiceCategory[] = [
  {
    name: "Junk Removal",
    slug: "junk-removal",
    intro: "Professional residential and commercial junk removal services across Tampa Bay. Same-day pickup available with upfront pricing and eco-friendly disposal.",
    heroImage: "/lovable-uploads/e1659d55-3e7c-4e9e-91b7-01af90f4ed00.png",
    order: 1,
    services: [
      {
        name: "Residential Junk Removal",
        slug: "residential",
        shortDescription: "Complete home cleanouts and junk removal for Tampa Bay residents. From single items to whole house cleanouts.",
        longDescription: "Our residential junk removal service handles everything from single item pickups to complete estate cleanouts. We'll remove furniture, appliances, electronics, and any unwanted items from your home quickly and responsibly.",
        heroImage: "/lovable-uploads/e1659d55-3e7c-4e9e-91b7-01af90f4ed00.png",
        metaTitle: "Residential Junk Removal Tampa Bay | Same-Day Pickup Available",
        metaDescription: "Get rid of unwanted junk fast! Same-day residential junk removal in Tampa Bay. Upfront pricing, eco-friendly disposal. Book online in 60 seconds or call 844-858-6546.",
        faq: [
          {
            question: "What items can you remove from my home?",
            answer: "We remove almost everything including furniture, appliances, electronics, clothing, books, and general household items. We cannot remove hazardous materials like paint, chemicals, or asbestos."
          },
          {
            question: "Do you offer same-day service?",
            answer: "Yes! We offer same-day and next-day service throughout Tampa Bay. Call us early in the day for same-day availability."
          },
          {
            question: "How do you price your services?",
            answer: "We provide upfront pricing based on volume. Our team will assess your items and give you a no-obligation quote before we start."
          }
        ],
        order: 1
      },
      {
        name: "Commercial Junk Removal",
        slug: "commercial",
        shortDescription: "Professional commercial cleanouts for offices, retail spaces, warehouses, and construction sites in Tampa Bay.",
        longDescription: "Our commercial junk removal service helps businesses clear out unwanted items efficiently. Perfect for office moves, retail renovations, warehouse cleanouts, and construction debris removal.",
        heroImage: "/lovable-uploads/d077d45a-c6fd-4a67-b113-f854669f61dd.png",
        metaTitle: "Commercial Junk Removal Tampa Bay | Fast Business Cleanouts",
        metaDescription: "Professional commercial junk removal for offices, retail, warehouses. Flexible scheduling, same-day service, upfront pricing. Free estimate: 844-858-6546.",
        faq: [
          {
            question: "Do you work with businesses of all sizes?",
            answer: "Yes! We work with small businesses, large corporations, and everything in between. Our team can handle any size commercial cleanout."
          },
          {
            question: "Can you work around our business hours?",
            answer: "Absolutely. We offer flexible scheduling including evenings and weekends to minimize disruption to your business operations."
          }
        ],
        order: 2
      }
    ]
  },
  {
    name: "Demolition",
    slug: "demolition",
    intro: "Professional demolition services for residential and commercial properties in Tampa Bay. From shed removal to interior demolition.",
    heroImage: shedBeforeImage,
    order: 2,
    services: [
      {
        name: "Shed Removal",
        slug: "shed-removal",
        shortDescription: "Complete shed demolition and removal service. We'll tear down and haul away your old shed safely and efficiently.",
        longDescription: "Our shed removal service includes complete demolition and cleanup. We'll safely tear down your old shed, remove all debris, and leave your yard clean and ready for your next project.",
        heroImage: "/assets/shed-demolition-hero.png",
        metaTitle: "Shed Removal Tampa Bay | Complete Demolition & Cleanup $200-$2000",
        metaDescription: "Professional shed removal & demolition in Tampa Bay. We tear down, haul away & clean up. Free estimate, same-day service available. Call 844-858-6546 now.",
        faq: [
          {
            question: "Do you need permits for shed removal?",
            answer: "In most cases, no permits are required for shed removal. However, we'll check local requirements and handle any necessary permits if needed."
          },
          {
            question: "What's included in shed removal service?",
            answer: "Our service includes complete demolition, debris removal, and site cleanup. We'll leave your yard clean and level."
          }
        ],
        order: 1
      },
      {
        name: "Playset Removal",
        slug: "playset-removal",
        shortDescription: "Safe playset and swing set demolition and removal. Complete cleanup included.",
        longDescription: "Our playset removal service safely dismantles and removes old swing sets, playsets, and playground equipment. We handle all the heavy lifting and ensure complete cleanup.",
        heroImage: "/lovable-uploads/c5282b46-4fdb-4be2-8afc-a87f9c36f464.png",
        metaTitle: "Playset Removal Tampa Bay | Junk in the Truck Co",
        metaDescription: "Professional playset and swing set removal in Tampa Bay. Safe demolition with complete cleanup included.",
        faq: [
          {
            question: "Can you remove concrete footings?",
            answer: "Yes, we can remove concrete footings and level the ground as part of our playset removal service."
          }
        ],
        order: 2
      },
      {
        name: "Deck Removal",
        slug: "deck-removal",
        shortDescription: "Professional deck demolition and removal service. From small decks to large multi-level structures.",
        longDescription: "Our deck removal service handles complete demolition of wooden, composite, and metal decks. We'll safely remove your old deck and clean up all debris.",
        heroImage: "/assets/deck-removal-hero.png",
        metaTitle: "Deck Removal Tampa Bay | Junk in the Truck Co",
        metaDescription: "Professional deck demolition and removal in Tampa Bay. Safe removal with complete debris cleanup.",
        faq: [
          {
            question: "Do you remove deck footings and foundations?",
            answer: "Yes, we can remove concrete footings and foundations as part of our deck removal service."
          }
        ],
        order: 3
      },
      {
        name: "Pergola Removal",
        slug: "pergola-removal",
        shortDescription: "Complete pergola demolition and removal. Professional dismantling with full cleanup.",
        longDescription: "Our pergola removal service includes safe demolition and complete debris removal. We'll carefully dismantle your pergola and ensure your yard is left clean.",
        heroImage: pergolaImage,
        metaTitle: "Pergola Removal Tampa Bay | Junk in the Truck Co",
        metaDescription: "Professional pergola demolition and removal in Tampa Bay. Safe dismantling with complete cleanup.",
        faq: [],
        order: 4
      },
      {
        name: "Driveway Demolition",
        slug: "driveway-demolition",
        shortDescription: "Concrete and asphalt driveway demolition and removal. Complete site preparation included.",
        longDescription: "Our driveway demolition service handles concrete and asphalt removal. We'll break up and haul away your old driveway and prepare the area for your new installation.",
        heroImage: drivewayImage,
        metaTitle: "Driveway Demolition Tampa Bay | Junk in the Truck Co",
        metaDescription: "Professional driveway demolition and removal in Tampa Bay. Concrete and asphalt removal with site preparation.",
        faq: [
          {
            question: "Do you handle both concrete and asphalt driveways?",
            answer: "Yes, we handle demolition of both concrete and asphalt driveways of any size."
          }
        ],
        order: 5
      },
      {
        name: "Interior Demolition",
        slug: "interior-demolition",
        shortDescription: "Professional interior demolition for renovations. Walls, flooring, cabinets, and more.",
        longDescription: "Our interior demolition service helps with home and commercial renovations. We can remove walls, flooring, cabinets, fixtures, and prepare your space for remodeling.",
        heroImage: "/lovable-uploads/d27a78b7-3af2-41cc-9a86-cd4c76bfa10d.png",
        metaTitle: "Interior Demolition Tampa Bay | Junk in the Truck Co",
        metaDescription: "Professional interior demolition in Tampa Bay. Walls, flooring, cabinets removed with complete cleanup.",
        faq: [
          {
            question: "Do you handle load-bearing walls?",
            answer: "We can discuss load-bearing wall removal, but this requires proper permits and engineering consultation which we can help coordinate."
          }
        ],
        order: 6
      }
    ]
  },
  {
    name: "Dumpster Rental",
    slug: "dumpster-rental",
    intro: "Roll-off dumpster rental across Tampa Bay in 15-yard and 20-yard sizes. For homes and businesses. Flat-rate for 3, 7 or 14 days, from $400 with 1 ton of disposal included.",
    heroImage: "/lovable-uploads/d27a78b7-3af2-41cc-9a86-cd4c76bfa10d.png",
    order: 3,
    /**
     * Deliberately empty.
     *
     * This category used to hold a single "20-Yard Dumpster" sub-service, which
     * made /services render a link and a schema ItemList entry pointing at
     * /services/dumpster-rental/20-yard/ — a URL that does not exist and landed
     * on the Page Not Found screen.
     *
     * Its copy was also wrong in ways that could not simply be patched: it
     * published unverified dimensions, described a 7-day standard period with a
     * per-day surcharge that contradicts the flat 3/7/14-day pricing, and
     * listed tires and appliances as refused when both are accepted (with a call
     * first). Removing the sub-service deletes all of that and leaves
     * /services/dumpster-rental/ as the single real dumpster page.
     *
     * Do not add sub-services here unless the URLs actually exist.
     */
    services: []
  }
];

// Individual Services for Residential and Commercial Junk Removal
export const residentialServices: SubService[] = [
  {
    name: "Residential Junk Removal",
    slug: "residential-junk-removal",
    shortDescription: "Complete home cleanouts and junk removal for Tampa Bay residents. From single items to whole house cleanouts.",
    longDescription: "Our residential junk removal service handles everything from single item pickups to complete estate cleanouts. We'll remove furniture, appliances, electronics, and any unwanted items from your home quickly and responsibly. Serving Tampa, Brandon, Carrollwood, Riverview, Apollo Beach, St. Pete, Seffner, and Temple Terrace with same-day and next-day service.",
    heroImage: "/lovable-uploads/6a335dcb-180c-4c15-b5dd-a1ba512c588d.png",
    metaTitle: "Residential Junk Removal Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional residential junk removal in Tampa Bay. Same-day & next-day service with upfront pricing and eco-friendly disposal.",
    faq: [
      {
        question: "How much does residential junk removal cost in Tampa Bay?",
        answer: "Our residential junk removal costs are based on volume and are provided upfront with no hidden fees. We offer competitive pricing throughout Tampa Bay with free estimates on-site before we start any work."
      },
      {
        question: "Can you remove large or heavy items like furniture and appliances?",
        answer: "Yes! We specialize in removing large and heavy items including furniture, appliances, mattresses, and exercise equipment. Our professional team has the equipment and experience to safely remove items from any floor of your home."
      },
      {
        question: "Do you offer same-day residential junk removal?",
        answer: "Absolutely! We offer same-day and next-day residential junk removal service throughout Tampa Bay. Call us early in the day for same-day availability, or book online to secure your preferred time slot."
      }
    ],
    order: 0
  },
  {
    name: "Appliance Removal",
    slug: "appliance-removal",
    shortDescription: "Professional appliance removal service. We'll haul away old refrigerators, washers, dryers, and all major appliances.",
    longDescription: "Our appliance removal service handles all major appliances including refrigerators, washers, dryers, dishwashers, stoves, and more. We ensure eco-friendly disposal and recycling whenever possible. Serving all of Tampa Bay with same-day service available.",
    heroImage: "/lovable-uploads/b5924327-a32f-49e2-af94-fe75d37ef1cc.png",
    metaTitle: "Appliance Removal Tampa Bay | Free Refrigerator & Washer Pickup",
    metaDescription: "Need old appliances removed? We haul refrigerators, washers, dryers & more with eco-friendly recycling. Same-day service. Free estimate: 844-858-6546.",
    appliancesWeRemove: {
      intro: "We haul away nearly all types of household and commercial appliances, including:",
      items: [
        "Refrigerators & Freezers",
        "Washers & Dryers", 
        "Ovens, Stoves & Microwaves",
        "Dishwashers & Trash Compactors",
        "Air Conditioners & Water Heaters",
        "Commercial Kitchen Equipment"
      ],
      closing: "💡 If it's non-hazardous and fits in our truck, we'll take it. We donate and recycle whenever possible."
    },
    faq: [
      {
        question: "Do you recycle old appliances?",
        answer: "Yes! We prioritize recycling and ensure all appliances are disposed of in an environmentally responsible manner. Working appliances are donated when possible, and non-working units are properly recycled."
      },
      {
        question: "Can you remove heavy appliances from upstairs or tight spaces?",
        answer: "Absolutely! Our experienced team has the proper equipment and techniques to safely remove heavy appliances from any location in your home, including upstairs, basements, and tight spaces."
      },
      {
        question: "What types of appliances do you remove?",
        answer: "We remove all types of appliances including refrigerators, washers, dryers, dishwashers, stoves, ovens, microwaves, water heaters, and both built-in and freestanding units."
      }
    ],
    order: 1
  },
  {
    name: "Furniture Removal",
    slug: "furniture-removal",
    heading: "Furniture & Couch Removal in Tampa",
    shortDescription: "Complete furniture removal service. From single pieces to entire room sets, we'll haul away any unwanted furniture.",
    longDescription: "Our furniture removal service handles everything from single pieces to complete room sets. We'll remove sofas, chairs, tables, beds, dressers, and any other furniture items from your home. We prioritize donation and recycling to keep furniture out of landfills.",
    heroImage: "/lovable-uploads/683f36db-cf67-4418-a899-c0ee94ca3ce8.png",
    metaTitle: "Furniture & Couch Removal Tampa, FL | Junk in the Truck Co",
    metaDescription: "Furniture and couch removal in Tampa. Single items from $99, hauled out of the room for you. Same-day and next-day service. Call 844-858-6546.",
    faq: [
      {
        question: "How much does couch removal cost in Tampa?",
        answer: "Single items like a couch start at $99. The price depends on your location and where the couch is, such as upstairs. You get the price before we start."
      },
      {
        question: "Do you take all types of furniture?",
        answer: "Yes! We remove all types of furniture including sofas, chairs, tables, beds, dressers, entertainment centers, office furniture, and outdoor furniture. No piece is too big or too small."
      },
      {
        question: "Can you remove furniture from upstairs?",
        answer: "Absolutely! Our experienced team safely removes furniture from any floor of your home, including upstairs bedrooms, attics, and basements. We have the proper equipment and techniques for safe removal."
      },
      {
        question: "Do you recycle or donate furniture?",
        answer: "Yes! We prioritize donating furniture in good condition to local charities and recycling materials whenever possible. We're committed to keeping furniture out of landfills."
      }
    ],
    order: 2
  },
  {
    name: "Hot Tub Removal",
    slug: "hot-tub-removal",
    shortDescription: "Professional hot tub and spa removal service. We'll safely disconnect and haul away your old hot tub.",
    longDescription: "Our hot tub removal service includes safe disconnection, demolition if necessary, and complete removal. We handle all types of hot tubs and spas, both above-ground and built-in units. Complete cleanup and debris removal included.",
    heroImage: "/lovable-uploads/c766f531-e1bc-4150-baef-3c7d0dd966bf.png",
    metaTitle: "Hot Tub Removal Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional hot tub and spa removal in Tampa Bay. Safe disconnection and removal with complete cleanup.",
    faq: [
      {
        question: "Do you fully dismantle hot tubs before hauling?",
        answer: "Yes! We completely dismantle hot tubs into manageable pieces for safe and efficient removal. This includes draining, disconnecting utilities, and breaking down the structure as needed."
      },
      {
        question: "Can you remove a hot tub from a backyard or deck?",
        answer: "Absolutely! We can remove hot tubs from any location including backyards, decks, patios, and indoor installations. Our team has the equipment and expertise to handle any access challenges."
      },
      {
        question: "Do you recycle hot tub parts?",
        answer: "Yes! We recycle as many hot tub components as possible including the metal frame, pumps, and other recyclable materials. We're committed to environmentally responsible disposal."
      }
    ],
    order: 3
  },
  {
    name: "Yard Waste Removal",
    slug: "yard-waste-removal",
    shortDescription: "Complete yard waste and debris removal. Tree limbs, leaves, grass clippings, and all organic yard waste.",
    longDescription: "Our yard waste removal service handles all types of organic debris including tree limbs, leaves, grass clippings, brush, and storm debris. We ensure eco-friendly disposal through composting and recycling. Perfect for storm cleanup and seasonal yard maintenance.",
    heroImage: "/lovable-uploads/a51270f5-70c7-4db2-91e1-b9c43e2f1fd7.png",
    metaTitle: "Yard Waste Removal Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional yard waste and debris removal in Tampa Bay. Eco-friendly disposal with same-day service available.",
    faq: [
      {
        question: "What types of yard waste do you remove?",
        answer: "We remove all types of organic yard waste including tree limbs, branches, leaves, grass clippings, brush, shrubs, palm fronds, and garden debris. We handle both regular yard maintenance waste and storm cleanup."
      },
      {
        question: "Do you handle storm cleanup?",
        answer: "Yes! We provide emergency storm cleanup services throughout Tampa Bay, removing fallen trees, branches, and storm debris quickly and safely to help restore your property."
      },
      {
        question: "Do you recycle yard waste?",
        answer: "Absolutely! All organic yard waste is recycled through composting and mulching programs. We're committed to environmentally responsible disposal that benefits the community."
      }
    ],
    order: 4
  },
  {
    name: "Garage Clean Out",
    slug: "garage-clean-out",
    shortDescription: "Complete garage cleanout service. We'll sort, haul away unwanted items, and leave your garage organized and clean.",
    longDescription: "Our garage cleanout service helps you reclaim your space. We'll sort through items, remove unwanted clutter, and can help organize what stays. Perfect for moving preparation or general decluttering. Serving all of Tampa Bay with same-day service available.",
    heroImage: "/lovable-uploads/7afb2643-fc81-4333-ade4-387bd9bc0141.png",
    metaTitle: "Garage Cleanout Tampa Bay | Reclaim Your Space Today",
    metaDescription: "Transform your cluttered garage into organized space. Full-service garage cleanout with sorting, hauling & disposal. Same-day service. Book now: 844-858-6546.",
    faq: [
      {
        question: "How much does it cost to declutter a garage?",
        answer: "The cost depends on the size of the garage, the amount of junk, and whether heavy or bulky items are involved. For most homes it can be a few hundred dollars, while extreme cases packed wall-to-wall may cost into the thousands."
      },
      {
        question: "How to clean out a garage full of junk?",
        answer: "Start by sorting items into keep, donate, recycle, and dispose piles. For large volumes or heavy lifting, hire a professional garage cleanout service to handle the work safely and efficiently."
      },
      {
        question: "How much to clear out a garage?",
        answer: "The price depends on how cluttered the garage is and the types of items being removed. Standard cleanouts may only take a few hours and cost a few hundred dollars, while more complex cleanouts can be higher."
      },
      {
        question: "How much is junk removal for a garage?",
        answer: "Junk removal is usually priced by the truck space used plus labor. A few bulky items might be a simple job, while a full garage cleanout with appliances or heavy equipment can run higher. Quotes are always provided upfront."
      },
      {
        question: "What should I do before the crew arrives?",
        answer: "Unlock access, clear the driveway, separate valuables and paperwork, unplug appliances, and secure pets. Label donate vs. keep piles to speed the process."
      },
      {
        question: "Do you donate or recycle garage items?",
        answer: "Yes. Usable items are donated when possible. Metals, e-waste, and cardboard are recycled, and hazardous materials are handled per local regulations."
      }
    ],
    order: 5
  },
  {
    name: "Apartment Clean Out",
    slug: "apartment-clean-out",
    shortDescription: "Full apartment cleanout service. Perfect for move-outs, downsizing, or tenant turnovers.",
    longDescription: "Our apartment cleanout service handles complete clearing of rental units and apartments. Ideal for landlords dealing with tenant turnovers or individuals moving to smaller spaces.",
    heroImage: "/lovable-uploads/74e95ef8-072b-429a-a10f-f573ae6084d2.png",
    metaTitle: "Apartment Clean Out Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional apartment cleanout service in Tampa Bay. Complete clearing for move-outs and tenant turnovers.",
    faq: [],
    order: 6
  },
  {
    name: "Clean Out",
    slug: "clean-out", 
    shortDescription: "Professional property cleanout service. Complete clearing of homes, apartments, offices, and commercial spaces.",
    longDescription: "Our comprehensive cleanout service handles complete clearing of any property type. Perfect for estate cleanouts, tenant turnovers, foreclosure cleanouts, and business relocations. We sort, donate, recycle, and responsibly dispose of all items.",
    heroImage: "/lovable-uploads/23e7eb98-5f94-4d6c-88c9-c9bfee6ae405.png",
    metaTitle: "Property Clean Out Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional property cleanout service in Tampa Bay. Complete clearing for estates, rentals, and commercial spaces.",
    faq: [
      {
        question: "What types of properties do you clean out?",
        answer: "We clean out all types of properties including residential homes, apartments, condos, offices, retail spaces, warehouses, and storage units. No job is too big or too small for our experienced team."
      },
      {
        question: "Do you donate usable items?",
        answer: "Yes! We prioritize donating items in good condition to local charities and non-profits. We also recycle materials whenever possible to minimize environmental impact."
      },
      {
        question: "How quickly can you complete a property clean out?",
        answer: "Most residential cleanouts are completed in 1-2 days, while larger commercial properties may take longer. We provide timeline estimates upfront and work efficiently to meet your deadlines."
      }
    ],
    order: 6
  },
  {
    name: "Estate Clean Out",
    slug: "estate-clean-out",
    shortDescription: "Comprehensive estate and property cleanouts. Sensitive handling of personal belongings with donation and recycling options.",
    longDescription: "Our estate cleanout service provides compassionate and thorough clearing of entire properties. We handle personal belongings with care and work with families to donate, recycle, or dispose of items appropriately. Serving all of Tampa Bay with discretion and respect during difficult times.",
    heroImage: "/lovable-uploads/e1659d55-3e7c-4e9e-91b7-01af90f4ed00.png",
    metaTitle: "Estate Clean Out Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional estate and property cleanout service in Tampa Bay. Compassionate handling with donation and recycling options.",
    faq: [
      {
        question: "How do you handle sensitive estate cleanouts?",
        answer: "We approach estate cleanouts with compassion and respect. Our team understands the emotional difficulty of these situations and works sensitively with families to preserve important items while clearing the property efficiently."
      },
      {
        question: "Can you work with realtors or property managers?",
        answer: "Absolutely! We regularly work with realtors, property managers, and estate administrators. We can coordinate timing, provide documentation for insurance purposes, and work within your specific requirements."
      },
      {
        question: "How much does an estate cleanout cost?",
        answer: "It depends on the job. A full truckload is $700–$950, and most estates take more than one. The price comes down to how many truckloads there are, whether items need bagging, and whether protective gear (PPE) is required. You get the price before we start."
      },
      {
        question: "Do you provide estimates before starting?",
        answer: "Yes! We provide detailed, upfront estimates for all estate cleanouts. Our team will assess the property and provide a clear quote with no hidden fees before beginning any work."
      }
    ],
    order: 7
  },
  {
    name: "Clean Out Services",
    slug: "clean-out",
    shortDescription: "Comprehensive cleanout services for homes, offices, and properties of all sizes.",
    longDescription: "Our cleanout services handle complete clearing of any space. Whether it's a home, office, storage unit, or entire property, we provide thorough and efficient cleanout services with responsible disposal.",
    heroImage: "/lovable-uploads/e1659d55-3e7c-4e9e-91b7-01af90f4ed00.png",
    metaTitle: "Clean Out Services Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional cleanout services in Tampa Bay. Complete clearing for homes, offices, and properties with eco-friendly disposal.",
    faq: [
      {
        question: "What types of properties do you clean out?",
        answer: "We handle cleanouts for residential homes, commercial properties, storage units, estates, and any other space that needs clearing."
      }
    ],
    order: 8
  },
  {
    name: "Couch Disposal",
    slug: "couch-disposal",
    shortDescription: "Professional couch and sofa removal service. We'll haul away old couches, sectionals, and upholstered furniture.",
    longDescription: "Our couch disposal service handles removal of all types of seating furniture including couches, sofas, sectionals, recliners, and chairs. We prioritize donation and recycling to keep furniture out of landfills. Serving all of Tampa Bay with same-day service available.",
    heroImage: "/lovable-uploads/afbaf09f-b268-4683-afe1-25fcb5904f31.png",
    metaTitle: "Couch Disposal Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional couch and sofa removal in Tampa Bay. Same-day service with donation and recycling options.",
    faq: [
      {
        question: "Can you remove sectional or oversized couches?",
        answer: "Yes! We handle all types of couches including large sectionals, oversized sofas, and modular seating. We can disassemble them if needed for easier removal through doorways and tight spaces."
      },
      {
        question: "Do you dispose of couches responsibly?",
        answer: "Absolutely! We prioritize donating couches in good condition to local charities. For couches that can't be donated, we recycle materials whenever possible to keep them out of landfills."
      },
      {
        question: "How soon can you pick up my couch?",
        answer: "We offer same-day and next-day couch removal service throughout Tampa Bay. Call us early for same-day availability, or book online to secure your preferred time slot."
      }
    ],
    order: 9
  },
  {
    name: "Mattress Removal",
    slug: "mattress-removal",
    shortDescription: "Professional mattress and box spring removal. Eco-friendly disposal with recycling when possible.",
    longDescription: "Our mattress removal service handles old mattresses and box springs. We ensure responsible disposal and recycling of materials whenever possible, keeping these bulky items out of landfills.",
    heroImage: "/lovable-uploads/4e68d133-0244-4ab7-a700-f262f4f72a63.png",
    metaTitle: "Mattress Removal Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional mattress and box spring removal in Tampa Bay. Eco-friendly disposal with recycling options.",
    faq: [],
    order: 8
  },
  {
    name: "Electronics (E-Waste) Removal",
    slug: "electronics-removal",
    shortDescription: "Responsible electronics and e-waste removal. TVs, computers, phones, and all electronic devices properly recycled.",
    longDescription: "Our electronics removal service handles all types of electronic waste including TVs, computers, phones, printers, and other devices. We ensure proper recycling and data destruction when needed.",
    heroImage: "/lovable-uploads/d077d45a-c6fd-4a67-b113-f854669f61dd.png",
    metaTitle: "Electronics Removal Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional electronics and e-waste removal in Tampa Bay. Responsible recycling and data destruction services.",
    faq: [
      {
        question: "Do you offer data destruction services?",
        answer: "Yes, we can arrange secure data destruction for computers and devices containing sensitive information."
      }
    ],
    order: 9
  },
  {
    name: "Hoarder Cleanup",
    slug: "hoarder-cleanup",
    shortDescription: "Respectful, private hoarder cleanup from a crew with real experience helping families clear the clutter.",
    longDescription: "We have experience working with hoarders and their families, clearing out the clutter and helping decide what should go and what should stay. We work respectfully, privately, and without judgment.",
    heroImage: "/lovable-uploads/8b5f4ced-15c4-433d-99b4-17d901e8fb67.png",
    metaTitle: "Hoarder Cleanup Tampa Bay | Junk in the Truck Co",
    metaDescription: "Respectful, private hoarder cleanup in Tampa Bay. Our crew has experience helping families clear the clutter and decide what goes and what stays.",
    faq: [
      {
        question: "How do you handle sensitive hoarder cleanup situations?",
        answer: "We have experience working with hoarders and their families. We work at your pace, help you decide what should go and what should stay, and then clear out the clutter. We keep it private, and we don't judge."
      },
      {
        question: "Do you work with families or property managers?",
        answer: "Yes. We have experience working with families through these cleanups, and we can coordinate with property managers too."
      },
      {
        question: "Do you handle biohazards in a hoarder home?",
        answer: "No. We do not remove human waste, needles, or bodily fluids, and we do not sanitize. If the home has them, a biohazard cleanup company needs to clear those first. Then we can haul away the rest."
      },
      {
        question: "Can you provide same-day hoarder cleanup?",
        answer: "While we prioritize urgent situations, hoarder cleanups typically require careful planning and may take multiple days. We can often begin within 24-48 hours and work systematically to restore the property safely."
      }
    ],
    order: 10
  },
  {
    name: "Homeless Encampment Cleanup",
    slug: "homeless-encampment-cleanup", 
    shortDescription: "Respectful cleanup of abandoned homeless camps.",
    longDescription: `We understand that homeless encampment cleanups are about more than removing trash. They require compassion and professionalism. At Junk in the Truck Co., we provide homeless encampment cleanup services in Tampa Bay, helping property owners and businesses restore spaces respectfully.

As a faith-based, locally owned company, we approach every cleanup with a servant's heart. Our promise is simple: handle every site with dignity, and recycle or donate whenever possible to care for our community.

## Why Homeless Encampment Cleanup Matters

Abandoned camps leave behind tents, furniture, and bulky debris that make a property hard to use. Our mission is to lift burdens, restore spaces, and serve Tampa Bay with integrity.

## What Our Encampment Cleanup Includes

- Walk-through of the site before we start
- Removal of tents, furniture, and large debris
- Loading, hauling, and responsible disposal
- Recycling and donation whenever possible
- Discreet, respectful service

## What We Do Not Handle

We do not remove biohazards such as needles, human waste, or bodily fluids, and we do not sanitize the area. If a site has them, a biohazard cleanup company needs to clear them first. Then we can haul away the rest.

## Who We Serve

- Commercial property owners
- Apartment & HOA managers
- Business owners
- Churches & nonprofits

## Our Respectful Process

1. **Free Estimate**: Book online or call for a site visit.
2. **Walk-Through**: We look over the site and tell you what we can take.
3. **Cleanup & Removal**: We load up and haul away tents, furniture, and debris.

## Why Choose Junk in the Truck Co.

- Locally owned & fully insured in Tampa Bay
- Faith-based values: servant's heart, integrity, compassion
- Eco-friendly: recycle & donate whenever possible
- Fast response: same-day or next-day service

If you need homeless encampment cleanup in Tampa, Brandon, Riverview, Apollo Beach, or St. Petersburg, Junk in the Truck Co. is here to help. Book online in 60 seconds or call 844-858-6546 for respectful, professional service.`,
    heroImage: "/lovable-uploads/8b5f4ced-15c4-433d-99b4-17d901e8fb67.png",
    metaTitle: "Homeless Encampment Cleanup Tampa Bay | Junk in the Truck Co",
    metaDescription: "Respectful homeless encampment cleanup in Tampa Bay. We haul away tents, furniture, and debris with compassion and discretion. Book now.",
    faq: [
      {
        question: "Do you handle biohazards like needles or human waste?",
        answer: "No. We do not remove biohazards such as needles, human waste, or bodily fluids. A biohazard cleanup company needs to clear those first. Then we can haul away the tents, furniture, and debris."
      },
      {
        question: "Can you work with property managers?",
        answer: "Yes. We work with property managers, HOAs, and businesses throughout Tampa Bay."
      },
      {
        question: "How quickly can you respond?",
        answer: "We offer same-day or next-day cleanup in most cases. We understand the urgency of these situations and work to respond as quickly as possible while maintaining safety and quality standards."
      },
      {
        question: "Is the cleanup service discreet?",
        answer: "Yes. We handle every job with professionalism and confidentiality. Our team works respectfully and maintains discretion throughout the entire cleanup process."
      }
    ],
    order: 11
  }
];

export const commercialServices: SubService[] = [
  {
    name: "Commercial Junk Removal",
    slug: "commercial-junk-removal", 
    shortDescription: "Professional commercial cleanouts for offices, retail spaces, warehouses, and construction sites in Tampa Bay.",
    longDescription: "Our commercial junk removal service helps businesses clear out unwanted items efficiently. Perfect for office moves, retail renovations, warehouse cleanouts, and construction debris removal. Serving Tampa Bay businesses with flexible scheduling and competitive pricing.",
    heroImage: "/lovable-uploads/d077d45a-c6fd-4a67-b113-f854669f61dd.png",
    metaTitle: "Commercial Junk Removal Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional commercial junk removal in Tampa Bay. Same-day & next-day service with upfront pricing and eco-friendly disposal.",
    faq: [
      {
        question: "Do you work with offices and retail businesses in Tampa?",
        answer: "Yes! We work with all types of Tampa Bay businesses including offices, retail stores, warehouses, restaurants, and medical facilities. We understand the unique needs of commercial clients."
      },
      {
        question: "Can you handle large commercial cleanouts?",
        answer: "Absolutely! Our team is equipped to handle cleanouts of any size, from small office spaces to large warehouses and retail centers. We have the equipment and manpower for projects of any scale."
      },
      {
        question: "Do you provide invoices for business records?",
        answer: "Yes! We provide detailed invoices and documentation for all commercial services to help with your business accounting and record-keeping requirements."
      }
    ],
    order: 0
  },
  {
    name: "Office Clean Out",
    slug: "office-clean-out",
    shortDescription: "Complete office cleanouts for businesses moving, downsizing, or renovating. Secure document destruction available.",
    longDescription: "Our office cleanout service helps businesses clear out unwanted furniture, equipment, and documents. We offer secure document destruction and can work around your business hours to minimize disruption.",
    heroImage: "/lovable-uploads/d077d45a-c6fd-4a67-b113-f854669f61dd.png",
    metaTitle: "Office Clean Out Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional office cleanout service in Tampa Bay. Secure document destruction with flexible scheduling available.",
    faq: [
      {
        question: "Do you offer secure document destruction?",
        answer: "Yes, we provide secure document shredding and destruction services for sensitive business documents."
      }
    ],
    order: 1
  },
  {
    name: "Warehouse Clean Out",
    slug: "warehouse-clean-out",
    shortDescription: "Large-scale warehouse and industrial cleanouts. Equipment removal, debris clearing, and space reclamation.",
    longDescription: "Our warehouse cleanout service handles large-scale commercial clearing including equipment removal, inventory clearing, and debris removal. Perfect for facility relocations or space reconfiguration.",
    heroImage: "/lovable-uploads/d27a78b7-3af2-41cc-9a86-cd4c76bfa10d.png",
    metaTitle: "Warehouse Clean Out Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional warehouse cleanout service in Tampa Bay. Large-scale equipment and debris removal for commercial facilities.",
    faq: [],
    order: 2
  },
  {
    name: "Retail Clean Out",
    slug: "retail-clean-out",
    shortDescription: "Retail space cleanouts for store closures, renovations, or tenant changes. Fixture and inventory removal.",
    longDescription: "Our retail cleanout service helps with store closures, renovations, and tenant turnovers. We remove fixtures, displays, inventory, and prepare retail spaces for their next use.",
    heroImage: "/lovable-uploads/8b5f4ced-15c4-433d-99b4-17d901e8fb67.png",
    metaTitle: "Retail Clean Out Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional retail space cleanout service in Tampa Bay. Store closure and renovation cleanouts with fixture removal.",
    faq: [],
    order: 3
  },
  {
    name: "Construction Debris Removal",
    slug: "construction-debris",
    shortDescription: "Construction and renovation debris removal. Drywall, flooring, fixtures, and all construction waste properly disposed.",
    longDescription: "Our construction debris removal service handles all types of renovation and construction waste including drywall, flooring, fixtures, lumber, and other building materials. We ensure proper disposal and recycling.",
    heroImage: "/assets/interior-demolition-hero.png",
    metaTitle: "Construction Debris Removal Tampa Bay | Junk in the Truck Co",
    metaDescription: "Professional construction debris removal in Tampa Bay. Renovation waste disposal with proper recycling and disposal.",
    faq: [
      {
        question: "Do you handle hazardous construction materials?",
        answer: "We cannot remove hazardous materials like asbestos or lead-based materials. These require specialized handling by certified professionals."
      }
    ],
    order: 4
  }
];

// Helper function to get service by category and slug
export function getServiceBySlug(categorySlug: string, serviceSlug: string): SubService | null {
  const category = serviceCategories.find(cat => cat.slug === categorySlug);
  if (!category) return null;
  
  const service = category.services.find(svc => svc.slug === serviceSlug);
  if (service) return service;
  
  // Also check residential and commercial services
  if (categorySlug === 'junk-removal') {
    const residentialService = residentialServices.find(svc => svc.slug === serviceSlug);
    if (residentialService) return residentialService;
    
    const commercialService = commercialServices.find(svc => svc.slug === serviceSlug);
    if (commercialService) return commercialService;
  }
  
  return null;
}

// Helper function to get category by slug
export function getCategoryBySlug(slug: string): ServiceCategory | null {
  return serviceCategories.find(cat => cat.slug === slug) || null;
}

// Helper function to get all services for sitemap
export function getAllServices(): { category: string; services: SubService[] }[] {
  const result = serviceCategories.map(cat => ({
    category: cat.slug,
    services: cat.services
  }));
  
  // Add individual residential and commercial services
  result.push({
    category: 'junk-removal',
    services: [...residentialServices, ...commercialServices]
  });
  
  return result;
}

/** Slugs that differ from the page's real address. */
const LIVE_SLUGS: Record<string, string> = {
  "residential-junk-removal": "residential",
  "commercial-junk-removal": "commercial",
  "garage-clean-out": "garage-cleanout",
  "estate-clean-out": "estate-cleanout",
};

/** Address of a service page, without passing through a redirect. */
export const servicePath = (categorySlug: string, slug: string) =>
  `/services/${categorySlug}/${LIVE_SLUGS[slug] ?? slug}/`;
