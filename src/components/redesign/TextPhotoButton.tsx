import { Camera } from "lucide-react";
import { SMS_PHONE, SMS_BODY, buildSmsHref } from "@/config/hero";

/**
 * "Text a photo. Get a price." button.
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
  className?: string;
}

const TextPhotoButton = ({ className = "" }: TextPhotoButtonProps) => {
  if (!SMS_PHONE) return null;

  return (
    <a
      href={buildSmsHref(SMS_PHONE, SMS_BODY)}
      aria-label={`Text a photo. Get a price. Texts Junk in the Truck Co at ${SMS_PHONE}`}
      className={`inline-flex items-center justify-center gap-3 rounded-xl border-2 border-white px-4 py-4 sm:px-6 lg:px-5 xl:px-6 font-hero text-[0.95rem] font-black sm:text-base uppercase italic text-white transition-colors duration-200 hover:bg-white hover:text-hero-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${className}`}
    >
      <Camera className="h-5 w-5 shrink-0" aria-hidden="true" />
      Text a photo. Get a price.
    </a>
  );
};

export default TextPhotoButton;
