"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { FORMSPREE_ENDPOINT } from "@/components/enquiry-form";
import { track } from "@/lib/analytics";
import { whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Intent = "sell" | "rent" | "value";

const INTENTS: { value: Intent; label: string }[] = [
  { value: "sell", label: "Sell" },
  { value: "rent", label: "Rent out" },
  { value: "value", label: "Just checking the value" },
];
const CONFIGS = ["2 BHK", "3 BHK", "4 BHK", "Other"];
const TIMELINES = ["Immediately", "1–3 months", "3–6 months", "Just exploring"];

/** URL parameters kept with each lead, to see which ad or link it came from. */
const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
];

const WHATSAPP_TEXT: Record<"sell" | "rent", string> = {
  sell: "Hi, I own a flat in Oberoi Sky City and would like to know its current selling price.",
  rent: "Hi, I own a flat in Oberoi Sky City and would like to rent it out. Can you give me a rent estimate?",
};

function parseIntent(value: string | null): Intent | null {
  return value === "sell" || value === "rent" || value === "value"
    ? value
    : null;
}

/** Reads ?intent=sell|rent so an ad can open the page with a choice made. */
export function OwnerFunnelFromUrl() {
  const params = useSearchParams();
  return <OwnerFunnel initialIntent={parseIntent(params.get("intent"))} />;
}

export function OwnerFunnel({ initialIntent }: { initialIntent: Intent | null }) {
  const [intent, setIntent] = useState<Intent | null>(initialIntent);
  const formRef = useRef<HTMLDivElement>(null);

  function choose(next: "sell" | "rent") {
    setIntent(next);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <div className="flex flex-wrap gap-3">
        <Button size="lg" onClick={() => choose("sell")}>
          Sell my flat
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white"
          onClick={() => choose("rent")}
        >
          Rent out my flat
        </Button>
      </div>

      <div ref={formRef} id="owner-form" className="scroll-mt-28" />
      <OwnerLeadForm intent={intent} onIntentChange={setIntent} />
    </>
  );
}

function OwnerLeadForm({
  intent,
  onIntentChange,
}: {
  intent: Intent | null;
  onIntentChange: (intent: Intent) => void;
}) {
  const [pending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const whatsappIntent = intent === "rent" ? "rent" : "sell";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    if (String(fd.get("company") ?? "").trim()) {
      setDone(true);
      return;
    }

    const next: Record<string, string> = {};
    if (!intent) next.intent = "Please choose sell, rent or checking the value.";
    if (!fd.get("configuration")) next.configuration = "Please choose the flat size.";
    if (!fd.get("timeline")) next.timeline = "Please choose a timeline.";
    if (!String(fd.get("name") ?? "").trim()) next.name = "Please enter your name.";
    if (!String(fd.get("phone") ?? "").trim()) next.phone = "Please enter your mobile number.";
    if (!fd.get("consent")) next.consent = "Please agree so we can contact you.";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please check the highlighted fields and try again.");
      return;
    }

    const intentLabel = INTENTS.find((i) => i.value === intent)!.label;
    fd.delete("company");
    fd.set("owner_intent", intentLabel);
    fd.set("project", "Oberoi Sky City");
    fd.set("source", "oberoi-sky-city-owners");
    fd.set("page", window.location.pathname);
    const params = new URLSearchParams(window.location.search);
    for (const key of TRACKING_PARAMS) {
      const value = params.get(key);
      if (value) fd.set(key, value);
    }
    fd.set(
      "_subject",
      `Oberoi Sky City owner lead (${intentLabel}) — dreamhomeproperties.co`,
    );

    startTransition(async () => {
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: fd,
        });
        if (res.ok) {
          track("generate_lead", {
            form_source: "oberoi-sky-city-owners",
            owner_intent: intent!,
          });
          setDone(true);
          toast.success("Thank you — we'll call you back shortly.");
        } else {
          toast.error("Something went wrong. Please WhatsApp or call us instead.");
        }
      } catch {
        toast.error("Network error. Please WhatsApp or call us instead.");
      }
    });
  }

  if (done) {
    return (
      <div
        role="status"
        className="mt-10 rounded-3xl border border-border bg-card p-8 text-center text-foreground shadow-sm"
      >
        <h2 className="text-2xl text-brand-indigo-900">Thank you, we have your details</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          We&apos;ll call you back to talk through your flat. If it&apos;s urgent,
          WhatsApp is the fastest way to reach us.
        </p>
        <a
          href={whatsappLink(WHATSAPP_TEXT[whatsappIntent])}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1da851]"
        >
          <WhatsAppIcon className="size-4" aria-hidden />
          WhatsApp us
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mt-10 space-y-6 rounded-3xl border border-border bg-card p-6 text-foreground shadow-sm sm:p-8"
    >
      <div>
        <h2 className="text-2xl text-brand-indigo-900">
          Get a no-obligation estimate for your flat
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Four quick questions. We&apos;ll call you back to talk it through.
        </p>
      </div>

      <div aria-hidden className="absolute left-[-9999px] size-px overflow-hidden">
        <label htmlFor="owner-company">Company (leave blank)</label>
        <input id="owner-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Choice
        legend="What would you like to do with your Oberoi Sky City flat?"
        name="intent_choice"
        options={INTENTS}
        value={intent}
        onChange={(v) => onIntentChange(v as Intent)}
        error={errors.intent}
      />
      <Choice
        legend="Flat size"
        name="configuration"
        options={CONFIGS.map((c) => ({ value: c, label: c }))}
        error={errors.configuration}
      />
      <Choice
        legend="When are you planning to do this?"
        name="timeline"
        options={TIMELINES.map((t) => ({ value: t, label: t }))}
        error={errors.timeline}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField id="owner-tower" name="tower" label="Tower" hint="Optional" placeholder="e.g. Tower A" />
        <TextField id="owner-flat" name="flat_number" label="Flat number" hint="Optional" placeholder="e.g. 1203" />
        <TextField id="owner-name" name="name" label="Your name" autoComplete="name" placeholder="Your full name" error={errors.name} />
        <TextField
          id="owner-phone"
          name="phone"
          label="Mobile number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          error={errors.phone}
        />
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            className="mt-1 size-4 shrink-0 accent-[var(--color-primary)]"
            aria-invalid={Boolean(errors.consent)}
          />
          <span>
            I agree to Dream Home Properties contacting me by call or WhatsApp
            about my flat, as described in the{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && <FieldError message={errors.consent} />}
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Sending…" : "Get my estimate"}
        {!pending && <Send className="size-4" aria-hidden />}
      </Button>

      <a
        href={whatsappLink(WHATSAPP_TEXT[whatsappIntent])}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        <WhatsAppIcon className="size-4" aria-hidden />
        Prefer WhatsApp? Message us instead
      </a>
    </form>
  );
}

function Choice({
  legend,
  name,
  options,
  value,
  onChange,
  error,
}: {
  legend: string;
  name: string;
  options: { value: string; label: string }[];
  value?: string | null;
  onChange?: (value: string) => void;
  error?: string;
}) {
  return (
    <fieldset aria-invalid={Boolean(error)}>
      <legend className="text-sm font-medium text-foreground">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.value}
              className="peer sr-only"
              {...(onChange
                ? { checked: value === o.value, onChange: () => onChange(o.value) }
                : {})}
            />
            <span
              className={cn(
                "inline-block rounded-full border border-border px-4 py-2 text-sm transition-colors",
                "peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground",
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
              )}
            >
              {o.label}
            </span>
          </label>
        ))}
      </div>
      {error && <FieldError message={error} />}
    </fieldset>
  );
}

function TextField({
  id,
  label,
  hint,
  error,
  ...props
}: { id: string; label: string; hint?: string; error?: string } & React.ComponentProps<typeof Input>) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>
        {label}
        {hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}
      </Label>
      <Input id={id} aria-invalid={Boolean(error)} {...props} />
      {error && <FieldError message={error} />}
    </div>
  );
}

function FieldError({ message }: { message: string }) {
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
      {message}
    </p>
  );
}
