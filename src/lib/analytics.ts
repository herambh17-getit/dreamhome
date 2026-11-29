/**
 * Google Analytics 4. Off unless NEXT_PUBLIC_GA_ID holds a measurement ID
 * (G-XXXXXXXXXX), and even then nothing loads until the visitor accepts.
 */
const raw = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
export const GA_ID = /^G-[A-Z0-9]{4,}$/.test(raw) ? raw : null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** No-op until analytics has loaded. Never pass names, phones or messages. */
export function track(event: string, params?: Record<string, string>) {
  window.gtag?.("event", event, params);
}
