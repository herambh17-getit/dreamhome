import { Suspense } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { OwnerFunnel, OwnerFunnelFromUrl } from "@/components/owner-lead-form";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

/**
 * Landing page for paid ads aimed at owners in Oberoi Sky City. Kept out of
 * search (noindex), the sitemap and the menu: it exists for ad traffic, and
 * the neighbourhood page is the one meant for organic search.
 * Ads can link to ?intent=sell or ?intent=rent to open with a choice made.
 */
export const metadata = pageMetadata({
  title: "Oberoi Sky City Owners: Sell or Rent Your Flat",
  description:
    "Own a flat in Oberoi Sky City, Borivali East? Get a no-obligation price or rent estimate from a local real estate agent who knows Oberoi Sky City and Borivali East.",
  path: "/oberoi-sky-city-owners",
  noindex: true,
});

const SELL_POINTS = [
  "A price estimate based on registered transactions and comparable flats, not asking prices",
  "An accurate listing with professional photographs",
  "Buyers screened for financing and intent before they visit",
  "Offers, negotiation, society NOC, agreement and registration coordinated",
];

const RENT_POINTS = [
  "A rent estimate for your flat",
  "Tenants screened before you commit",
  "Rent, deposit, lock-in and notice agreed in writing",
  "A registered leave and licence agreement, with onsite registration",
  "Police verification, society NOC and a handover inventory",
];

const STEPS = [
  {
    title: "Tell us about your flat",
    body: "Use the form or WhatsApp: whether you want to sell or rent, the size and your timeline.",
  },
  {
    title: "We call you back",
    body: "We talk through your flat and give you a price or rent estimate.",
  },
  {
    title: "You decide",
    body: "There is no obligation. If you want to go ahead, we agree the terms in writing first.",
  },
  {
    title: "We find the right buyer or tenant",
    body: "Marketing, screened enquiries, viewings and paperwork, coordinated through to completion.",
  },
];

export default function OberoiSkyCityOwnersPage() {
  const { google, rera, contact, founded } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="Oberoi Sky City · Borivali East"
        title="Oberoi Sky City owners: thinking of selling or renting?"
        description={`Get a no-obligation price or rent estimate from ${siteConfig.name}, a real estate agent in Borivali East who knows Oberoi Sky City and the market around it.`}
      >
        <div className="mt-8 max-w-2xl">
          <Suspense fallback={<OwnerFunnel initialIntent={null} />}>
            <OwnerFunnelFromUrl />
          </Suspense>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <PointList title="If you are selling" points={SELL_POINTS} />
          <PointList title="If you are renting out" points={RENT_POINTS} />
        </div>
      </Section>

      <Section tone="muted">
        <h2 className="text-2xl text-brand-indigo-900 sm:text-3xl">How does it work?</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-border bg-card p-5">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-3 text-base text-brand-indigo-900">{step.title}</h3>
              <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl text-brand-indigo-900">Who are we?</h2>
            <p className="mt-4 text-pretty leading-relaxed text-foreground/85">
              As real estate professionals, we help clients with buying, selling
              and renting property. We know Oberoi Sky City and the Borivali East
              market around it, and we can help you sell or rent your flat there.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-foreground/85">
              {siteConfig.name} has worked in Borivali East since {founded}. Our office
              is at {contact.address.full}, and we are open every day.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-foreground/80">
              <li>
                Rated {google.rating} out of 5 from {google.reviewCount} Google reviews
              </li>
              <li>
                Brokerage: the standard rate on a sale, and one month&apos;s rent on a
                rental, agreed in writing before any token is paid
              </li>
              <li>
                Call {contact.phone} or {contact.secondaryPhone}
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-brand-light p-6">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-indigo-900">
              <ShieldCheck className="size-4 text-brand-gold-600" aria-hidden />
              MahaRERA Agent Registration No. {rera.agentNumber}
            </p>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
              {siteConfig.name} is an independent real estate agent. We are not
              affiliated with, or acting for, Oberoi Realty. &quot;Oberoi Sky City&quot; is
              used only to describe where your flat is.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}

function PointList({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h2 className="text-xl text-brand-indigo-900">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/80">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-gold-600" aria-hidden />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
