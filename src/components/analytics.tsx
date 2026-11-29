"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { GA_ID, track } from "@/lib/analytics";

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

export function Analytics() {
  const consent = useSyncExternalStore(
    subscribe,
    readChoice,
    () => "server" as const,
  );
  const granted = consent === "granted";

  useEffect(() => {
    if (!GA_ID || !granted) return;

    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) {
      // gtag.js expects the `arguments` object itself, not an array.
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", GA_ID, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
    }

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
  }, [granted]);

  if (!GA_ID) return null;

  return (
    <>
      {granted && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
      )}

      {consent === "unset" && (
        <div
          role="region"
          aria-label="Cookie choice"
          className="fixed bottom-24 left-4 right-4 z-50 rounded-2xl border border-border bg-card p-5 shadow-xl sm:bottom-4 sm:right-auto sm:max-w-sm"
        >
          <p className="text-sm leading-relaxed text-foreground/85">
            May we use Google Analytics cookies to see which pages help and how
            people contact us? No advertising tracking.{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              Privacy policy
            </Link>
          </p>
          <div className="mt-4 flex gap-3">
            <Button onClick={() => choose("granted")}>Accept</Button>
            <Button variant="outline" onClick={() => choose("denied")}>
              Decline
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
