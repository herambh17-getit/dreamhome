"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { OWNER_WHATSAPP_TEXT } from "@/components/owner-lead-form";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

function scrollToForm() {
  document.getElementById("owner-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Every CTA on the owner page leads back to the one form in the hero. */
export function ScrollToFormButton({
  children,
  className,
  size = "lg",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "lg" | "xl";
}) {
  return (
    <Button
      size={size}
      onClick={scrollToForm}
      className={cn("rounded-full bg-brand-gold text-brand-indigo-950 hover:bg-brand-gold/90", className)}
    >
      {children}
      <ArrowRight className="size-4" aria-hidden />
    </Button>
  );
}

/**
 * Sticky bottom bar on phones, shown once the hero form has scrolled away:
 * call, WhatsApp, or jump back to the form. Replaces the floating WhatsApp
 * button on this page (see WhatsAppFab).
 */
export function OwnerMobileBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById("owner-form");
    if (!form) return;
    // Show only once the form has scrolled up out of view, not before it.
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur transition-transform duration-300 sm:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!visible}
    >
      <div className="flex items-center gap-2">
        <a
          href={`tel:${siteConfig.contact.phoneHref}`}
          aria-label="Call us"
          tabIndex={visible ? 0 : -1}
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border text-brand-indigo-900"
        >
          <Phone className="size-5" aria-hidden />
        </a>
        <a
          href={whatsappLink(OWNER_WHATSAPP_TEXT.sell)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp us"
          tabIndex={visible ? 0 : -1}
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white"
        >
          <WhatsAppIcon className="size-6" aria-hidden />
        </a>
        <button
          type="button"
          onClick={scrollToForm}
          tabIndex={visible ? 0 : -1}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand-gold font-bold text-brand-indigo-950"
        >
          Get my estimate <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
