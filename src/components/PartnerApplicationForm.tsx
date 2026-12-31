import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClass, cardTitle } from "@/components/redesign/brand";
import { SMS_PHONE, VOICE_PHONE, buildSmsHref, buildTelHref } from "@/config/hero";

/**
 * Partner applications. Sent by Web3Forms to the inbox the key was made for,
 * and kept out of Housecall Pro so they don't mix with customer jobs.
 *
 * The access key is a public form id, not a secret: it can only send mail to
 * that one inbox. While it is empty the form tells people to text or call
 * instead, so don't publish the page until it is filled in.
 */
const WEB3FORMS_ACCESS_KEY = "";

const field =
  "mt-2 block w-full rounded-lg border border-hero-bg/40 bg-white px-4 py-3 text-base text-hero-bg focus:border-hero-bg focus:outline-none focus:ring-2 focus:ring-hero-accent";
const link = "whitespace-nowrap font-semibold underline underline-offset-4";

const Field = ({ label, hint, optional, wide, children }: {
  label: string;
  hint?: string;
  optional?: boolean;
  wide?: boolean;
  children: ReactNode;
}) => (
  <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
    <span className="text-base font-semibold">
      {label}
      {optional && <span className="font-normal text-hero-muted"> (optional)</span>}
    </span>
    {hint && <span className="mt-1 block text-sm text-hero-muted">{hint}</span>}
    {children}
  </label>
);

const SMS_HREF = buildSmsHref(SMS_PHONE, "Hi! I'd like to apply to be a Junk in the Truck Co partner. My company is:");

/** The page gets much shorter once the form is gone, so bring the thank-you into view. */
const showInView = (el: HTMLDivElement | null) => el?.scrollIntoView({ block: "center" });

const PartnerApplicationForm = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const sending = useRef(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("failed");
      return;
    }
    sending.current = true;
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Partner application: ${data["Company"]}`,
          from_name: "Junk in the Truck Co website",
        }),
      });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      setStatus("sent");
      // Its own event, so partner applications never count as customer leads.
      (window as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "partner_application");
    } catch {
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  };

  if (status === "sent") {
    return (
      <div ref={showInView} role="status" className="rounded-xl bg-white p-6 text-hero-bg sm:p-10">
        <h3 className={cardTitle}>We got your application</h3>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-hero-muted">
          Thank you for applying. We look at every one ourselves, and we'll contact you if it looks like a good fit.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-xl bg-white p-6 text-hero-bg sm:p-10">
      <h3 className={cardTitle}>Apply to be a preferred partner</h3>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-hero-muted">
        We review every application ourselves. Applying doesn't guarantee a spot.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Your name">
          <input className={field} name="name" autoComplete="name" required maxLength={100} />
        </Field>
        <Field label="Company name">
          <input className={field} name="Company" autoComplete="organization" required maxLength={120} />
        </Field>
        <Field label="Phone">
          <input className={field} name="Phone" type="tel" autoComplete="tel" required minLength={7} maxLength={30} />
        </Field>
        <Field label="Email">
          <input className={field} name="email" type="email" autoComplete="email" required maxLength={150} />
        </Field>
        <Field label="What does your company do?">
          <input className={field} name="What they do" required maxLength={200} />
        </Field>
        <Field label="What areas do you serve?">
          <input className={field} name="Areas served" required maxLength={200} />
        </Field>
        <Field label="Website" optional>
          <input className={field} name="Website" inputMode="url" autoComplete="url" maxLength={300} />
        </Field>
        <Field label="Link to your Google reviews" optional>
          <input className={field} name="Google reviews" inputMode="url" maxLength={500} />
        </Field>
        <Field label="How long have you been in business?">
          <select className={field} name="Time in business" required defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Less than 1 year</option>
            <option>1 to 3 years</option>
            <option>4 to 10 years</option>
            <option>More than 10 years</option>
          </select>
        </Field>
        <Field label="Are you licensed and insured?">
          <select className={field} name="Licensed and insured" required defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Yes, both</option>
            <option>Insured, and my trade doesn't need a license</option>
            <option>Not yet</option>
          </select>
        </Field>
        <Field wide label="How does your faith shape the way you do business?">
          <textarea className={field} name="Faith in business" rows={4} required maxLength={2000} />
        </Field>
        <Field wide label="Why would you be a good fit for our customers?">
          <textarea className={field} name="Why a good fit" rows={4} required maxLength={2000} />
        </Field>
        <Field wide label="Someone we can call who has used you" hint="Their name and phone number. Please ask them first." optional>
          <input className={field} name="Reference" maxLength={200} />
        </Field>
      </div>

      {/* Spam trap: people never see it, and Web3Forms drops anything that ticks it. */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} aria-hidden="true" />

      <div aria-live="assertive">
        {status === "failed" && (
          <p className="mt-6 rounded-lg border-l-4 border-hero-accent bg-hero-bg/5 p-4 text-base leading-relaxed">
            Your application didn't go through. Nothing you typed was lost, so you can try again. You can also{" "}
            <a href={SMS_HREF} className={link}>text us at {SMS_PHONE}</a> or{" "}
            <a href={buildTelHref(VOICE_PHONE)} className={link}>call {VOICE_PHONE}</a>.
          </p>
        )}
      </div>

      <div className="mt-8">
        <button type="submit" disabled={status === "sending"} className={`${buttonClass("primary")} disabled:opacity-70`}>
          {status === "sending" ? "Sending..." : "Send my application"}
        </button>
      </div>
    </form>
  );
};

export default PartnerApplicationForm;
