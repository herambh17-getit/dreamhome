"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Home, KeyRound, Lock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { FORMSPREE_ENDPOINT } from "@/components/enquiry-form";
import { track } from "@/lib/analytics";
import { whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Intent = "sell" | "rent" | "value";

const INTENTS: { value: Intent; label: string; hint: string; icon: typeof Home }[] = [
  { value: "sell", label: "Sell my flat", hint: "Get a price estimate", icon: Home },
  { value: "rent", label: "Rent it out", hint: "Get a rent estimate", icon: KeyRound },
  { value: "value", label: "Just checking the value", hint: "No plans yet", icon: Search },
];
// Oberoi Sky City starts at 3 BHK.
const CONFIGS = ["3 BHK", "4 BHK", "Other"];
const TIMELINES = ["Immediately", "1–3 months", "3–6 months", "Just exploring"];
const STEPS = ["Your plan", "Your flat", "Your details"];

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

export const OWNER_WHATSAPP_TEXT: Record<"sell" | "rent", string> = {
  sell: "Hi, I own a flat in Oberoi Sky City and would like to know its current selling price.",
  rent: "Hi, I own a flat in Oberoi Sky City and would like to rent it out. Can you give me a rent estimate?",
};

function parseIntent(value: string | null): Intent | null {
  return value === "sell" || value === "rent" || value === "value" ? value : null;
}

/** Reads ?intent=sell|rent so an ad can open the form with a choice made. */
export function OwnerFunnelFromUrl() {
  const params = useSearchParams();
  return <OwnerFunnel initialIntent={parseIntent(params.get("intent"))} />;
}

/**
 * Three short steps instead of one long form: the first tap is effortless,
 * and people who have started tend to finish. Every step stays mounted (just
 * hidden) so the final FormData holds all answers.
 */
export function OwnerFunnel({ initialIntent }: { initialIntent: Intent | null }) {
  const [intent, setIntent] = useState<Intent | null>(initialIntent);
  const [step, setStep] = useState(initialIntent ? 1 : 0);
  const [pending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const whatsappIntent = intent === "rent" ? "rent" : "sell";

  function go(next: number) {
    setErrors({});
    setStep(next);
    track("owner_form_step", { step: String(next + 1) });
  }

  function chooseIntent(value: Intent) {
    setIntent(value);
    go(1);
  }

  function nextFromFlat() {
    const fd = new FormData(formRef.current!);
    const next: Record<string, string> = {};
    if (!fd.get("configuration")) next.configuration = "Please choose the flat size.";
    if (!fd.get("timeline")) next.timeline = "Please choose a timeline.";
    setErrors(next);
    if (!Object.keys(next).length) go(2);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 2) {
      if (step === 1) nextFromFlat();
      return;
    }
    const fd = new FormData(e.currentTarget);

    if (String(fd.get("company") ?? "").trim()) {
      setDone(true);
      return;
    }

    const next: Record<string, string> = {};
    const phoneDigits = String(fd.get("phone") ?? "").replace(/\D/g, "");
    if (!String(fd.get("name") ?? "").trim()) next.name = "Please enter your name.";
    if (phoneDigits.length < 10) next.phone = "Please enter a 10-digit mobile number.";
    if (!fd.get("consent")) next.consent = "Please agree so we can contact you.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const intentLabel = INTENTS.find((i) => i.value === intent)?.label ?? "Not given";
    fd.delete("company");
    fd.set("intent_choice", intent ?? "");
    fd.set("owner_intent", intentLabel);
    fd.set("project", "Oberoi Sky City");
    fd.set("source", "oberoi-sky-city-owners");
    fd.set("page", window.location.pathname);
    const params = new URLSearchParams(window.location.search);
    for (const key of TRACKING_PARAMS) {
      const value = params.get(key);
      if (value) fd.set(key, value);
    }
    fd.set("_subject", `Oberoi Sky City owner lead (${intentLabel}) — dreamhomeproperties.co`);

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
            owner_intent: intent ?? "",
          });
          setDone(true);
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
      <div role="status" className="rounded-3xl bg-white p-8 text-center text-foreground shadow-2xl shadow-black/30">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-2xl">✓</span>
        <h2 className="mt-4 text-2xl text-brand-indigo-900">Thank you, we have your details</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          We&apos;ll call you back to talk through your flat. If it&apos;s urgent,
          WhatsApp is the fastest way to reach us.
        </p>
        <a
          href={whatsappLink(OWNER_WHATSAPP_TEXT[whatsappIntent])}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1da851]"
        >
          <WhatsAppIcon className="size-4" aria-hidden />
          WhatsApp us now
        </a>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-3xl bg-white p-6 text-foreground shadow-2xl shadow-black/30 sm:p-7"
    >
      {/* Progress */}
      <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
        <span>
          Step {step + 1} of 3 · {STEPS[step]}
        </span>
        <span className="flex items-center gap-1">
          <Lock className="size-3" aria-hidden /> Takes 30 seconds
        </span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden>
        {STEPS.map((s, i) => (
          <span
            key={s}
            className={cn("h-1.5 rounded-full transition-colors", i <= step ? "bg-brand-gold" : "bg-muted")}
          />
        ))}
      </div>

      <div aria-hidden className="absolute left-[-9999px] size-px overflow-hidden">
        <label htmlFor="owner-company">Company (leave blank)</label>
        <input id="owner-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Step 1: intent */}
      <div hidden={step !== 0} className="mt-5">
        <h2 className="text-xl font-bold text-brand-indigo-900 sm:text-2xl">
          What would you like to do with your flat?
        </h2>
        <div className="mt-4 grid gap-2.5">
          {INTENTS.map(({ value, label, hint, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => chooseIntent(value)}
              className={cn(
                "group flex items-center gap-4 rounded-2xl border-2 px-4 py-3.5 text-left transition-all",
                "hover:border-brand-gold hover:bg-brand-gold/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                intent === value ? "border-brand-gold bg-brand-gold/10" : "border-border",
              )}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-indigo-900 text-brand-gold">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-brand-indigo-900">{label}</span>
                <span className="block text-sm text-muted-foreground">{hint}</span>
              </span>
              <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden />
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: flat */}
      <div hidden={step !== 1} className="mt-5 space-y-5">
        <h2 className="text-xl font-bold text-brand-indigo-900 sm:text-2xl">Tell us about your flat</h2>
        <Choice legend="Flat size" name="configuration" options={CONFIGS} error={errors.configuration} />
        <Choice legend="When are you planning to do this?" name="timeline" options={TIMELINES} error={errors.timeline} />
        <div className="grid grid-cols-2 gap-3">
          <TextField id="owner-tower" name="tower" label="Tower" hint="Optional" placeholder="e.g. A" />
          <TextField id="owner-flat" name="flat_number" label="Flat no." hint="Optional" placeholder="e.g. 1203" />
        </div>
      </div>

      {/* Step 3: contact */}
      <div hidden={step !== 2} className="mt-5 space-y-4">
        <h2 className="text-xl font-bold text-brand-indigo-900 sm:text-2xl">Where should we call you?</h2>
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
              I agree to Dream Home Properties contacting me by call or WhatsApp about my
              flat, as described in the{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.consent && <FieldError message={errors.consent} />}
        </div>
      </div>

      {/* Navigation */}
      {step > 0 && (
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="inline-flex h-13 items-center gap-1 rounded-full px-3 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden /> Back
          </button>
          <Button
            type={step === 2 ? "submit" : "button"}
            size="xl"
            onClick={step === 1 ? nextFromFlat : undefined}
            disabled={pending}
            className="flex-1 rounded-full bg-brand-gold text-brand-indigo-950 hover:bg-brand-gold/90"
          >
            {step === 1 ? "Next" : pending ? "Sending…" : "Get my estimate"}
            {!pending && <ArrowRight className="size-4" aria-hidden />}
          </Button>
        </div>
      )}

      <p className="mt-5 flex items-center justify-center gap-2 border-t border-border pt-4 text-sm text-muted-foreground">
        Prefer to chat?
        <a
          href={whatsappLink(OWNER_WHATSAPP_TEXT[whatsappIntent])}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#128C7E] hover:underline"
        >
          <WhatsAppIcon className="size-4" aria-hidden /> WhatsApp us
        </a>
      </p>
    </form>
  );
}

function Choice({
  legend,
  name,
  options,
  error,
}: {
  legend: string;
  name: string;
  options: string[];
  error?: string;
}) {
  return (
    <fieldset aria-invalid={Boolean(error)}>
      <legend className="text-sm font-medium text-foreground">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} className="peer sr-only" />
            <span
              className={cn(
                "inline-block rounded-full border-2 border-border px-4 py-2 text-sm font-medium transition-colors",
                "peer-checked:border-brand-indigo-900 peer-checked:bg-brand-indigo-900 peer-checked:text-white",
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
              )}
            >
              {o}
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
      <Input id={id} aria-invalid={Boolean(error)} className="h-11 text-base" {...props} />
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
