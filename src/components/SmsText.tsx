import { Fragment } from "react";
import { SMS_PHONE, SMS_BODY, buildSmsHref } from "@/config/hero";

/**
 * Renders a plain string, turning the text line's number and any "text us a
 * photo" wording into a link that opens a pre-addressed text. Copy stays a
 * plain string in the data files because the same strings feed the FAQ schema.
 */
const TEXT_PHRASES =
  /(813-531-9858|text us a few photos|text a photo|text or call|text[- ]photos?(?: estimates| quote)?)/gi;

const SmsText = ({ children }: { children: string }) => {
  if (!SMS_PHONE) return <>{children}</>;
  const href = buildSmsHref(SMS_PHONE, SMS_BODY);
  // split() with one capture group puts every match at an odd index.
  return (
    <>
      {children.split(TEXT_PHRASES).map((part, i) =>
        i % 2 ? (
          <a key={i} href={href} className="underline underline-offset-2 font-semibold hover:text-primary">
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
};

export default SmsText;
