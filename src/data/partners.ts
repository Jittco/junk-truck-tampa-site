import dndLogo from "@/assets/dnd-logo.png";
import saviorShineLogo from "@/assets/savior-shine-logo.webp";

/**
 * Companies on the Partners page. Each one gets its own full section, in this
 * order.
 *
 * Only add a real company Carlos named, with its permission. Say it is
 * Christian-based only if it says so itself. If anyone pays for referrals, the
 * page has to say so and the link needs rel="sponsored".
 */
export interface Partner {
  name: string;
  /** For buttons, when the full name is long. */
  shortName: string;
  /** Small line above the name. */
  eyebrow: string;
  intro: string;
  /** Line under the logo. */
  tagline: string;
  logo: { src: string; width: number; height: number; className: string };
  /** Tailwind background for the logo panel. Both logos need a dark one. */
  panel: string;
  lists: { title: string; items: string[] }[];
  url: string;
  phone: string;
  /** Only addresses the company links to itself, or that Carlos sent. */
  facebook?: string;
  instagram?: string;
  /** Google Business Profile, where people can read the reviews. */
  google?: string;
}

export const PARTNERS: Partner[] = [
  {
    name: "DND Demolition",
    shortName: "DND Demolition",
    eyebrow: "Our sister company",
    intro:
      "Same family, same Tampa Bay crews. When a demolition job is bigger than our trucks, we send it to DND instead of learning on your property.",
    tagline: "Large-scale demolition across Tampa Bay",
    logo: { src: dndLogo, width: 560, height: 560, className: "w-40 lg:w-52" },
    // DND's own navy, so it doesn't read as one of our services.
    panel: "bg-[#061638]",
    lists: [
      {
        title: "We handle it",
        items: [
          "Sheds, decks and pergolas",
          "Playsets and swing sets",
          "Fences and gates",
          "Driveways and walkways",
          "Interior demo for remodels",
          "Above-ground pools",
        ],
      },
      {
        title: "DND handles it",
        items: [
          "Mobile home demolition and removal",
          "Full structure teardowns",
          "Commercial build-out demolition",
          "Selective and structural demolition",
          "Concrete and foundation removal",
          "Larger commercial projects",
        ],
      },
    ],
    url: "https://www.dnddemolition.com",
    phone: "813-252-0639",
    facebook: "https://www.facebook.com/p/DND-Demolition-61590458681722/",
    instagram: "https://www.instagram.com/dnddemolition/",
    google: "https://maps.google.com/?cid=5904716250292688703",
  },
  {
    // Services and wording from saviorshine.com, December 2026.
    name: "Savior Shine Mobile Detailing",
    shortName: "Savior Shine",
    eyebrow: "Trusted local partner",
    intro:
      "Led by owner Joseph Haubrich and guided by faith. They bring the detailing to your driveway, so your car gets cleaned while you stay home.",
    tagline: "Mobile car detailing in Tampa",
    logo: { src: saviorShineLogo, width: 640, height: 230, className: "w-64 max-w-full lg:w-72" },
    panel: "bg-hero-bg",
    lists: [
      {
        title: "Detailing",
        items: [
          "Exterior hand wash",
          "Interior vacuum and cleaning",
          "Full inside and out details",
          "Engine bay cleaning",
        ],
      },
      {
        title: "Extra care",
        items: ["Paint correction", "Ceramic coatings", "Headlight restoration", "Pet hair removal"],
      },
    ],
    url: "https://saviorshine.com/",
    phone: "813-360-3280",
    facebook: "https://www.facebook.com/profile.php?id=61565822007431",
    instagram: "https://www.instagram.com/saviorshine_detailing/",
    google: "https://share.google/m2J7du2XxYLi4AIs0",
  },
];
