/**
 * Measurement and ad tags: Google Analytics 4, the Meta Pixel and Google Ads.
 * Each is off unless its ID is set, and nothing loads until the visitor
 * accepts cookies.
 */
function id(value: string | undefined, pattern: RegExp, fallback = "") {
  const v = value?.trim() || fallback;
  return pattern.test(v) ? v : null;
}

export const GA_ID = id(process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]{4,}$/);
export const META_PIXEL_ID = id(
  process.env.NEXT_PUBLIC_META_PIXEL_ID,
  /^\d{10,20}$/,
  "1290961918556194",
);
/** Google Ads tag ID (AW-…) and the label of the "lead" conversion action. */
export const GOOGLE_ADS_ID = id(
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  /^AW-\d{6,}$/,
  "AW-18613086787",
);
export const GOOGLE_ADS_LEAD_LABEL = id(
  process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL,
  /^[A-Za-z0-9_-]{4,}$/,
  "MYJICOTUgsUdEMPUtKtF",
);

/** Whether any tag is configured, so the cookie choice is worth asking. */
export const TRACKING_ENABLED = Boolean(GA_ID || META_PIXEL_ID || GOOGLE_ADS_ID);
/** Whether advertising tags (not only analytics) are configured. */
export const AD_TAGS_ENABLED = Boolean(META_PIXEL_ID || GOOGLE_ADS_ID);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const CONTACT_EVENTS = new Set(["call_click", "whatsapp_click", "email_click"]);

/**
 * No-op until the tags have loaded. Never pass names, phones or messages.
 * Leads and contact taps are also reported to Meta and Google Ads.
 */
export function track(event: string, params?: Record<string, string>) {
  window.gtag?.("event", event, params);

  if (event === "generate_lead") {
    window.fbq?.("track", "Lead");
    if (GOOGLE_ADS_ID && GOOGLE_ADS_LEAD_LABEL) {
      window.gtag?.("event", "conversion", {
        send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LEAD_LABEL}`,
      });
    }
  } else if (CONTACT_EVENTS.has(event)) {
    window.fbq?.("track", "Contact");
  }
}
