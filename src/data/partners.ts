import saviorShineLogo from "@/assets/savior-shine-logo.webp";

/**
 * Companies Carlos recommends on the Partners page, besides DND Demolition.
 *
 * Only add a real company Carlos named, with its permission. Say it is
 * Christian-based only if it agreed to that. If anyone pays for referrals, the
 * page has to say so and the link needs rel="sponsored".
 */
export interface LocalPartner {
  name: string;
  /** What they do. Companies are grouped under this, e.g. "Movers". */
  category: string;
  /** City or area they cover. */
  area: string;
  /** What they do, plus why Carlos recommends them once he has told us. */
  about: string;
  phone?: string;
  url?: string;
  /** Imported image. */
  logo?: string;
  /** The logo has white lettering and needs a dark background. */
  logoOnDark?: boolean;
}

export const LOCAL_PARTNERS: LocalPartner[] = [
  {
    name: "Savior Shine Mobile Detailing",
    category: "Mobile car detailing",
    area: "Tampa and nearby",
    about: "Led by owner Joseph Haubrich and guided by faith. They come to you for exterior and interior detailing, paint correction and ceramic coatings.",
    phone: "813-360-3280",
    url: "https://saviorshine.com/",
    logo: saviorShineLogo,
    logoOnDark: true,
  },
];
