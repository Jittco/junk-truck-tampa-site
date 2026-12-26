import { Camera } from "lucide-react";
import { SMS_PHONE, SMS_BODY, buildSmsHref } from "@/config/hero";

/**
 * "Text a photo, get a price" button.
 *
 * Opens Messages addressed to the business with the body prefilled. The
 * customer attaches the photo there. No sms: link can carry an attachment on
 * iOS or Android, so that one step is unavoidable.
 *
 * This used to open the camera and hand the photo to the share sheet. That
 * attached the photo but could not prefill the recipient, so customers had to
 * enter the number themselves. The owner asked for it to open a text instead.
 *
 * It must stay a real sms: anchor: the listener in index.html reports those to
 * Analytics as click_to_text.
 */

interface TextPhotoButtonProps {
  /** Visual treatment. "solid" for the primary hero action, "outline" elsewhere. */
  variant?: "solid" | "outline";
  className?: string;
}

const TextPhotoButton = ({
  variant = "outline",
  className = "",
}: TextPhotoButtonProps) => {
  if (!SMS_PHONE) return null;

  const base =
    "inline-flex items-center justify-center gap-3 px-8 py-5 font-display text-lg uppercase tracking-wide transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand-50";
  const look =
    variant === "solid"
      ? "bg-brand-orange text-ink-900 hover:bg-brand-orange-deep"
      : "border border-sand-50/35 text-sand-50 hover:border-brand-orange hover:text-brand-orange";

  return (
    <a href={buildSmsHref(SMS_PHONE, SMS_BODY)} className={`${base} ${look} ${className}`}>
      <Camera className="h-5 w-5" aria-hidden="true" />
      Text a photo, get a price
    </a>
  );
};

export default TextPhotoButton;
