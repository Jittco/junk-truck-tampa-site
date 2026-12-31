/**
 * Emails a partner application from /partners/ to Carlos through Resend.
 *
 * Set in Vercel (Settings > Environment Variables), never in this repo:
 *   RESEND_API_KEY           secret, "Sending access" is enough
 *   PARTNER_APPLICATIONS_TO  inbox that gets the applications
 *   PARTNER_APPLICATIONS_FROM  optional, once a domain is verified in Resend
 *
 * Without a verified domain Resend only delivers to the address that owns the
 * Resend account, so PARTNER_APPLICATIONS_TO has to be that address.
 */

// [form field, longest answer, required]. The form itself stops the long ones at 2000.
const FIELDS = [
  ["Name", 100, true],
  ["Company", 120, true],
  ["Phone", 30, true],
  ["Email", 150, true],
  ["What they do", 200, true],
  ["Areas served", 200, true],
  ["Website", 300, false],
  ["Google reviews", 500, false],
  ["Time in business", 60, true],
  ["Licensed and insured", 80, true],
  ["Faith in business", 2500, true],
  ["Why a good fit", 2500, true],
  ["Reference", 200, false],
];

const reply = (status, ok) => Response.json({ ok }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request) {
  // Only our own pages post here.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (origin && origin !== `https://${host}`) return reply(403, false);

  let body;
  try {
    const text = await request.text();
    if (text.length > 20000) return reply(413, false);
    body = JSON.parse(text);
  } catch {
    return reply(400, false);
  }
  if (!body || typeof body !== "object") return reply(400, false);

  // Spam trap: a hidden box people never see. Say yes and send nothing.
  if (body.botcheck) return reply(200, true);

  const answers = [];
  for (const [name, max, required] of FIELDS) {
    const value = typeof body[name] === "string" ? body[name].trim() : "";
    if ((required && !value) || value.length > max) return reply(400, false);
    answers.push([name, value]);
  }
  const { Company: company, Email: email } = Object.fromEntries(answers);
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return reply(400, false);

  const key = process.env.RESEND_API_KEY?.trim();
  const to = process.env.PARTNER_APPLICATIONS_TO?.trim();
  if (!key || !to) {
    console.error("Partner application not sent: RESEND_API_KEY or PARTNER_APPLICATIONS_TO is missing");
    return reply(500, false);
  }
  // Caught here because fetch would quote the bad value, key included, in its error.
  if (!/^re_\w+$/.test(key)) {
    console.error("Partner application not sent: RESEND_API_KEY is not a Resend key. It should be one code starting with re_");
    return reply(500, false);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.PARTNER_APPLICATIONS_FROM || "Junk in the Truck Co website <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Partner application: ${company.replace(/\s+/g, " ")}`,
        text: `New partner application from the website. Reply to this email to answer them.\n\n${answers
          .map(([name, value]) => `${name}:\n${value || "(left blank)"}`)
          .join("\n\n")}\n`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("Resend refused a partner application:", response.status, await response.text());
      return reply(502, false);
    }
  } catch (error) {
    console.error("Could not reach Resend:", error instanceof Error ? error.name : "unknown error");
    return reply(502, false);
  }
  return reply(200, true);
}
