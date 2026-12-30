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
  /** One sentence from Carlos on why he recommends them. */
  why: string;
  phone?: string;
  url?: string;
  /** Imported image. */
  logo?: string;
}

export const LOCAL_PARTNERS: LocalPartner[] = [];
