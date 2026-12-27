import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Star } from "lucide-react";
import { REVIEW_PROOF } from "@/config/hero";

/**
 * Shared building blocks for the home page.
 *
 * Every section below the hero is made from these, so type, colour, buttons
 * and spacing are decided once here. Change the look here, not per section.
 */

type Tone = "paper" | "sand" | "dark";

const TONES: Record<Tone, string> = {
  paper: "bg-hero-paper text-hero-bg",
  sand: "bg-hero-sand text-hero-bg",
  dark: "bg-hero-bg text-hero-text",
};

export const Section = ({
  tone,
  children,
  labelledBy,
}: {
  tone: Tone;
  children: ReactNode;
  labelledBy?: string;
}) => (
  <section className={`${TONES[tone]} py-16 md:py-24`} aria-labelledby={labelledBy}>
    <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
  </section>
);

/** The three slanted orange bars from the hero. */
export const Slashes = () => (
  <span className="flex gap-1" aria-hidden="true">
    {[0, 1, 2].map((n) => (
      <span key={n} className="h-4 w-1.5 -skew-x-[20deg] bg-hero-orange" />
    ))}
  </span>
);

/** Headline on the left, optional supporting copy on the right. */
export const SectionHeading = ({
  eyebrow,
  title,
  id,
  dark = false,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  id?: string;
  dark?: boolean;
  children?: ReactNode;
}) => (
  <div className="mb-10 grid gap-5 md:mb-14 lg:grid-cols-12 lg:items-end lg:gap-12">
    <div className="lg:col-span-7">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] sm:text-sm">
        <Slashes />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-4 font-hero text-[clamp(1.7rem,7vw,2.25rem)] font-black uppercase italic leading-[1.02] tracking-[-0.02em] lg:text-[clamp(2.25rem,3.3vw,3rem)]"
      >
        {title}
      </h2>
    </div>
    {children && (
      <div
        className={`text-base leading-relaxed sm:text-lg lg:col-span-5 ${dark ? "text-hero-text/85" : "text-hero-muted"}`}
      >
        {children}
      </div>
    )}
  </div>
);

/** Card and column titles. */
export const cardTitle =
  "font-hero text-lg font-black uppercase italic leading-tight tracking-[-0.01em] sm:text-xl";

/** Phone numbers and links inside a sentence. */
export const inlineLink = "font-bold underline decoration-2 underline-offset-4";

const BUTTONS = {
  primary:
    "border-hero-cta bg-hero-cta text-hero-bg hover:border-hero-accent hover:bg-hero-accent focus-visible:outline-hero-cta",
  outline:
    "border-hero-bg text-hero-bg hover:bg-hero-bg hover:text-hero-text focus-visible:outline-hero-bg",
  outlineLight:
    "border-white text-white hover:bg-white hover:text-hero-bg focus-visible:outline-white",
};

export const buttonClass = (variant: keyof typeof BUTTONS = "primary") =>
  `inline-flex items-center justify-center gap-3 rounded-xl border-2 px-6 py-4 text-center font-hero text-[0.95rem] font-black uppercase italic leading-tight transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-base ${BUTTONS[variant]}`;

export const BrandButton = ({
  variant = "primary",
  className = "",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof BUTTONS }) => (
  <a className={`${buttonClass(variant)} ${className}`} {...props} />
);

/** Rating, five gold stars and the review count as one unit. */
export const ReviewRating = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-2 sm:gap-3 ${className}`}>
    <span className="font-hero text-3xl font-black italic leading-none sm:text-4xl">5.0</span>
    <span>
      <span className="flex gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((n) => (
          <Star key={n} className="h-4 w-4 fill-hero-gold min-[375px]:h-5 min-[375px]:w-5 text-hero-gold" />
        ))}
      </span>
      <span className="sr-only">out of 5 stars, </span>
      <span className="mt-1 block whitespace-nowrap text-xs font-semibold leading-none min-[375px]:text-sm min-[375px]:leading-none">
        {REVIEW_PROOF} Google reviews
      </span>
    </span>
  </div>
);
