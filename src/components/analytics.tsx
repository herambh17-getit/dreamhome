"use client";

import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  GA_ID,
  GOOGLE_ADS_ID,
  META_PIXEL_ID,
  TRACKING_ENABLED,
  track,
} from "@/lib/analytics";

const KEY = "dhp-analytics-consent";
type Choice = "granted" | "denied";

// Remembers the choice for this visit when browser storage is blocked.
let sessionChoice: Choice | null = null;

function readChoice(): Choice | "unset" {
  if (sessionChoice) return sessionChoice;
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "granted" || saved === "denied" ? saved : "unset";
  } catch {
    return "unset";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(KEY, onChange);
  return () => window.removeEventListener(KEY, onChange);
}

function choose(choice: Choice) {
  sessionChoice = choice;
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Storage blocked: the in-memory choice still applies.
  }
  window.dispatchEvent(new Event(KEY));
}

/** Which contact action a link performs, if any. */
function contactEvent(href: string) {
  if (href.startsWith("tel:")) return "call_click";
  if (href.includes("wa.me/")) return "whatsapp_click";
  if (href.startsWith("mailto:")) return "email_click";
  return null;
}

/** Meta's standard loader, run only after consent. */
function loadMetaPixel(pixelId: string) {
  if (window.fbq) return;
  const queue: unknown[] = [];
  const fbq = function (...args: unknown[]) {
    const self = fbq as unknown as { callMethod?: (...a: unknown[]) => void };
    if (self.callMethod) self.callMethod(...args);
    else queue.push(args);
  } as ((...args: unknown[]) => void) & Record<string, unknown>;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = queue;
  window.fbq = fbq;
  (window as unknown as { _fbq?: unknown })._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  fbq("init", pixelId);
  fbq("track", "PageView");
}

export function Analytics() {
  const consent = useSyncExternalStore(
    subscribe,
    readChoice,
    () => "server" as const,
  );
  const granted = consent === "granted";
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);
  const gtagId = GA_ID ?? GOOGLE_ADS_ID;

  useEffect(() => {
    if (!TRACKING_ENABLED || !granted) return;

    if (gtagId) {
      window.dataLayer = window.dataLayer || [];
      if (!window.gtag) {
        // gtag.js expects the `arguments` object itself, not an array.
        window.gtag = function gtag() {
          // eslint-disable-next-line prefer-rest-params
          window.dataLayer!.push(arguments);
        };
        window.gtag("js", new Date());
        if (GA_ID) {
          window.gtag("config", GA_ID, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
          });
        }
        if (GOOGLE_ADS_ID) window.gtag("config", GOOGLE_ADS_ID);
      }
    }
    if (META_PIXEL_ID) loadMetaPixel(META_PIXEL_ID);

    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const name = contactEvent(href);
      if (name) {
        // The query string carries the pre-filled WhatsApp text; drop it.
        track(name, {
          link_url: href.split("?")[0],
          page_path: window.location.pathname,
        });
      }
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [granted, gtagId]);

  // Meta needs a PageView on each in-app navigation; the first is sent on load.
  useEffect(() => {
    if (!granted || !window.fbq) {
      lastPath.current = pathname;
      return;
    }
    if (lastPath.current !== null && lastPath.current !== pathname) {
      window.fbq("track", "PageView");
    }
    lastPath.current = pathname;
  }, [pathname, granted]);

  if (!TRACKING_ENABLED) return null;

  return (
    <>
      {granted && gtagId && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`}
          strategy="afterInteractive"
        />
      )}

      {consent === "unset" && (
        // Slim bar along the bottom edge: still a real choice (nothing loads
        // until Accept), but it doesn't cover the page on phones.
        <div
          role="region"
          aria-label="Cookie choice"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 px-3 py-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            <p className="flex-1 text-[0.72rem] leading-snug text-foreground/75 sm:text-xs">
              Google and Meta cookies help us measure enquiries and show our ads.{" "}
              <Link href="/privacy" className="underline underline-offset-2">
                Privacy
              </Link>
            </p>
            <button
              type="button"
              onClick={() => choose("denied")}
              className="shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold text-foreground/70 hover:text-foreground"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => choose("granted")}
              className="shrink-0 rounded-full bg-brand-indigo-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-indigo-950"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
