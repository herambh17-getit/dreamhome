import { Suspense } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  CheckCircle2,
  FileSignature,
  Phone,
  ShieldCheck,
  Star,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { OwnerFunnel, OwnerFunnelFromUrl } from "@/components/owner-lead-form";
import { OwnerMobileBar, ScrollToFormButton } from "@/components/owner-page-cta";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Landing page for owners in Oberoi Sky City who want to sell or rent out.
 * Serves both paid ads and organic search for owner-intent queries ("sell
 * flat in Oberoi Sky City", "Oberoi Sky City rent"). The buyer-side
 * neighbourhood page (/locations/borivali/oberoi-sky-city) covers buyers.
 * Ads can link to ?intent=sell or ?intent=rent to open the form at step 2.
 *
 * Every claim here is a fact about the business (rating, years, MahaRERA,
 * services). No past deals in Oberoi Sky City are claimed. Photos are the
 * owner's own, taken at the project.
 */
export const metadata = pageMetadata({
  title: "Real Estate Agent in Oberoi Sky City | Sell or Rent Flat",
  description:
    "Own a 3 or 4 BHK in Oberoi Sky City, Borivali East? Get a free, no-obligation resale price or rent estimate from a local broker. Paperwork handled.",
  path: "/oberoi-sky-city-owners",
  image: "/images/oberoi-sky-city/og.jpg",
  imageAlt: "Oberoi Sky City towers, Borivali East",
});

const IMG = "/images/oberoi-sky-city";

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
    title: "Answer 3 quick questions",
    body: "Sell or rent, flat size and timeline. About 30 seconds.",
  },
  {
    title: "We call you back",
    body: "We talk through your flat and give you a price or rent estimate.",
  },
  {
    title: "You decide",
    body: "No obligation. If you go ahead, brokerage is agreed in writing first.",
  },
  {
    title: "We find the right buyer or tenant",
    body: "Marketing, screened enquiries, viewings and paperwork, through to completion.",
  },
];

/** Real Google reviews of the business, quoted word for word. */
const GOOGLE_REVIEWS = [
  {
    id: "g-sunita",
    name: "Sunita Krishnan",
    rating: 5,
    quote:
      "He is a good person , cooperative n gives good guidance. We can recommend to others too",
    context: "Google review · 14 Apr 2025",
  },
  {
    id: "g-rajesh",
    name: "Rajesh Narkar",
    rating: 5,
    quote:
      "Very cooperative, understanding, refer to genuine and known family, clears the terms and conditions to both the parties. Nice experience. Keep it up.",
    context: "Google review · 12 Dec 2024",
  },
];

/** What moves the price or rent of a flat within the same project. */
const PRICE_FACTORS = [
  {
    title: "Tower and floor",
    body: "Higher floors usually command more than lower ones in the same tower, and towers differ in position within the complex.",
  },
  {
    title: "View and direction",
    body: "An open, unobstructed view and good light are among the biggest differences between two flats of the same size.",
  },
  {
    title: "Size and layout",
    body: "3 BHK or 4 BHK, carpet area and how usable the layout is. Buyers compare carpet area, not super built-up.",
  },
  {
    title: "Condition and furnishing",
    body: "Bare, semi-furnished or fully furnished, and how well it has been kept. This matters even more for rentals.",
  },
  {
    title: "Parking",
    body: "The number and type of car parks allotted to the flat.",
  },
  {
    title: "Paperwork",
    body: "Clean, ready documents and a society NOC without delays make a flat easier to sell or rent, and at a better price.",
  },
];

const SELL_DOCS = [
  "Registered agreement for sale and its registration receipt",
  "Share certificate, or allotment letter if the society is not yet formed",
  "Occupation certificate (OC) for your building",
  "Latest property tax and maintenance receipts, with no dues",
  "Home loan statement and lender's letter, if the flat is mortgaged",
  "Society NOC for the sale",
];

const RENT_DOCS = [
  "Proof of ownership (agreement or share certificate)",
  "Society NOC or intimation for letting out the flat",
  "Registered leave and licence agreement",
  "Police verification of the tenant",
  "Handover inventory of fittings and furniture",
];

const FAQS = [
  {
    q: "How do I sell my flat in Oberoi Sky City?",
    a: "Start with a realistic price estimate based on comparable flats, not portal asking prices. We then list the flat with proper photographs, screen buyers for financing and intent before they visit, negotiate offers, and coordinate the society NOC, agreement and registration through to completion.",
  },
  {
    q: "How much rent can I get for my Oberoi Sky City flat?",
    a: "It depends on the tower, floor, view, size (3 or 4 BHK) and furnishing. Fill in the form and we will call you with a rent estimate for your specific flat, based on comparable flats in and around Oberoi Sky City.",
  },
  {
    q: "Is there any obligation if I ask for an estimate?",
    a: "None. You get the number and our view of the market. Whether you sell, rent or do nothing is entirely your decision.",
  },
  {
    q: "How do you work out the price?",
    a: "From comparable flats and registered sale transactions, not from asking prices on property portals, which are often higher than what flats actually sell for.",
  },
  {
    q: "What is your brokerage?",
    a: "The standard rate on a sale, and one month's rent on a rental. It is agreed in writing before any token is paid, so there are no surprises.",
  },
  {
    q: "Do I have to share my tower and flat number?",
    a: "No, both are optional. They simply help us give you a more accurate estimate on the first call.",
  },
  {
    q: "Are you connected to Oberoi Realty?",
    a: "No. We are an independent real estate agent registered with MahaRERA. We are not affiliated with, or acting for, Oberoi Realty.",
  },
  {
    q: "Can you handle the rental paperwork?",
    a: "Yes: a registered leave and licence agreement with onsite registration, police verification, society NOC and a handover inventory.",
  },
];

export default function OberoiSkyCityOwnersPage() {
  const { google, rera, contact, founded } = siteConfig;
  const quotes = GOOGLE_REVIEWS;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Locations", href: "/locations" },
          { name: "Borivali", href: "/locations/borivali" },
          { name: "Sell or rent in Oberoi Sky City", href: "/oberoi-sky-city-owners" },
        ]}
      />
      <FaqJsonLd
        faqs={FAQS.map((f, i) => ({
          id: `oberoi-owner-${i}`,
          question: f.q,
          answer: f.a,
          category: "Oberoi Sky City owners",
        }))}
      />
      {/* ---------- Hero ---------- */}
      <header className="relative isolate overflow-hidden bg-brand-indigo-950 pb-14 pt-28 text-white sm:pb-20 sm:pt-36">
        <Image
          src={`${IMG}/towers-driveway.jpg`}
          alt="Oberoi Sky City towers, Borivali East"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[center_35%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-indigo-950/85 via-brand-indigo-950/70 to-brand-indigo-950/95 lg:bg-gradient-to-r lg:from-brand-indigo-950/95 lg:via-brand-indigo-950/75 lg:to-brand-indigo-950/40"
        />

        {/* Mobile order: headline, form, then proof. Desktop: copy left, form right. */}
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-x-14 lg:gap-y-0 lg:px-8">
          <div className="lg:self-end">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-gold backdrop-blur">
              For Oberoi Sky City owners · Borivali East
            </p>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Oberoi Sky City real estate agent: know what your flat is{" "}
              <span className="text-brand-gold">really worth</span> before you sell or rent.
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
              Get a no-obligation price or rent estimate from {siteConfig.name}, a real estate
              agent in Borivali East who knows Oberoi Sky City and the market around it.
            </p>
          </div>

          <div
            id="owner-form"
            className="scroll-mt-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
            <Suspense fallback={<OwnerFunnel initialIntent={null} />}>
              <OwnerFunnelFromUrl />
            </Suspense>
          </div>

          <div className="lg:self-start">
            <ul className="space-y-2.5 lg:mt-6 text-[0.95rem] font-medium text-white/90">
              {[
                "Based on comparable flats, not portal asking prices",
                "Screened buyers and tenants only",
                "Brokerage agreed in writing before any token",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 shrink-0 text-brand-gold" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/85">
              <span className="flex items-center gap-1.5">
                <span className="flex text-brand-gold" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </span>
                <strong className="text-white">{google.rating}</strong> from {google.reviewCount}{" "}
                Google reviews
              </span>
              <span className="flex items-center gap-1.5">
                <BadgeCheck className="size-4 text-brand-gold" aria-hidden />
                In Borivali East since {founded}
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-brand-gold" aria-hidden />
                Trusted real estate broker / consultant
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- Asking price vs sold price ---------- */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl lg:order-2">
            <Image
              src={`${IMG}/garden-view.jpg`}
              alt="View over the Oberoi Sky City gardens and the metro line"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-600">
              Before you put a price on it
            </p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold text-brand-indigo-900 sm:text-4xl">
              Portal asking prices are wishes. Registered sale prices are facts.
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              Most owners price their flat by looking at what others are asking. But the price a
              flat is listed at and the price it actually sells or rents for are often
              different. Getting it wrong costs you either way.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-red-100 bg-red-50/60 p-5">
                <TrendingUp className="size-6 text-red-500" aria-hidden />
                <h3 className="mt-3 font-bold text-brand-indigo-900">Priced too high</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  The flat sits for months, enquiries dry up, and you end up cutting the price
                  anyway.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-5">
                <TrendingDown className="size-6 text-amber-600" aria-hidden />
                <h3 className="mt-3 font-bold text-brand-indigo-900">Priced too low</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  It goes quickly, and you never find out how much you left on the table.
                </p>
              </div>
            </div>
            <ScrollToFormButton className="mt-8">Get my estimate</ScrollToFormButton>
          </div>
        </div>
      </section>

      {/* ---------- Sell / Rent ---------- */}
      <section className="bg-brand-light py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-600">
              What we do for you
            </p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold text-brand-indigo-900 sm:text-4xl">
              Selling or renting, we handle it end to end
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <ServiceCard
              img={`${IMG}/towers-trees.jpg`}
              alt="Oberoi Sky City towers framed by trees and blue sky"
              imgClassName="object-[center_35%]"
              label="If you are selling"
              points={SELL_POINTS}
              cta="Get my price estimate"
            />
            <ServiceCard
              img={`${IMG}/plaza-lights.jpg`}
              alt="Lit plaza between the Oberoi Sky City towers"
              imgClassName="object-[center_75%]"
              label="If you are renting out"
              points={RENT_POINTS}
              cta="Get my rent estimate"
            />
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-brand-indigo-900 sm:text-4xl">
            How it works
          </h2>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            <span aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-border md:block" />
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="relative flex size-12 items-center justify-center rounded-full bg-brand-indigo-900 text-lg font-extrabold text-brand-gold ring-8 ring-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-indigo-900">{step.title}</h3>
                <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Owner guide (useful content for search and for owners) ---------- */}
      <section className="bg-brand-light py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-600">
              Owner&apos;s guide
            </p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold text-brand-indigo-900 sm:text-4xl">
              What decides the price of an Oberoi Sky City flat
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Two flats of the same size in Oberoi Sky City can sell or rent for very different
              amounts. These are the things that make the difference.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRICE_FACTORS.map((f) => (
              <div key={f.title} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-border">
                <h3 className="text-lg font-bold text-brand-indigo-900">{f.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <DocList
              title="Documents to keep ready to sell your flat"
              items={SELL_DOCS}
            />
            <DocList
              title="Documents to rent out your flat"
              items={RENT_DOCS}
            />
          </div>
          <div className="mt-10 text-center">
            <ScrollToFormButton size="xl">Get my free estimate</ScrollToFormButton>
          </div>
        </div>
      </section>

      {/* ---------- Trust ---------- */}
      <section className="bg-brand-indigo-950 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                Who you&apos;ll be dealing with
              </p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold sm:text-4xl">
                A local agent in Borivali East since {founded}
              </h2>
              <div className="mt-6 flex items-end gap-3">
                <span className="text-6xl font-extrabold text-brand-gold">{google.rating}</span>
                <span className="pb-2 text-white/80">
                  <span className="flex text-brand-gold" aria-hidden>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </span>
                  from {google.reviewCount} Google reviews
                </span>
              </div>
              <ul className="mt-6 space-y-2 text-sm text-white/80">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-brand-gold" aria-hidden />
                  Trusted real estate broker / consultant
                </li>
                <li className="flex items-center gap-2">
                  <FileSignature className="size-4 text-brand-gold" aria-hidden />
                  Brokerage agreed in writing before any token
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="size-4 text-brand-gold" aria-hidden />
                  {contact.phone} · {contact.secondaryPhone}
                </li>
              </ul>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {quotes.map((t) => (
                <figure key={t.id} className="flex flex-col rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                  <span role="img" className="flex text-brand-gold" aria-label={`${t.rating} out of 5`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" aria-hidden />
                    ))}
                  </span>
                  <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-white/90">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold text-white">{t.name}</span>
                    <span className="block text-white/60">{t.context}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-brand-indigo-900 sm:text-4xl">
            Questions owners ask
          </h2>
          <Accordion className="mt-10 space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`faq-${i}`}
                className="rounded-2xl border border-border bg-card px-5 data-[panel-open]:border-brand-indigo-200"
              >
                <AccordionTrigger className="text-left text-base font-semibold text-brand-indigo-900 hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent keepMounted className="text-pretty leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="relative isolate overflow-hidden py-20 text-white sm:py-28">
        <Image
          src={`${IMG}/towers-trees.jpg`}
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover object-[center_40%]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-brand-indigo-950/85" />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-balance text-3xl font-extrabold sm:text-5xl">
            Find out what your flat is worth. <span className="text-brand-gold">It takes 30 seconds.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            No obligation. Just the number, and an honest view of the market.
          </p>
          <ScrollToFormButton className="mt-8" size="xl">
            Get my estimate
          </ScrollToFormButton>
        </div>
      </section>

      {/* ---------- Legal ---------- */}
      <section className="pb-28 pt-12 sm:pb-16">
        <div className="mx-auto max-w-3xl px-4 text-center text-sm leading-relaxed text-muted-foreground sm:px-6">
          <p className="flex items-center justify-center gap-2 font-semibold text-brand-indigo-900">
            <ShieldCheck className="size-4 text-brand-gold-600" aria-hidden />
            MahaRERA Agent Registration No. {rera.agentNumber}
          </p>
          <p className="mt-2">
            {siteConfig.name}{" "}is an independent real estate agent. We are not affiliated with, or
            acting for, Oberoi Realty. &quot;Oberoi Sky City&quot; is used only to describe where
            your flat is. Office: {contact.address.full}.
          </p>
        </div>
      </section>

      <OwnerMobileBar />
    </>
  );
}

function DocList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-border sm:p-8">
      <h3 className="text-xl font-bold text-brand-indigo-900">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((d) => (
          <li key={d} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-foreground/85">
            <FileSignature className="mt-0.5 size-5 shrink-0 text-brand-gold-600" aria-hidden />
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceCard({
  img,
  alt,
  label,
  points,
  cta,
  imgClassName = "object-center",
}: {
  img: string;
  alt: string;
  label: string;
  points: string[];
  cta: string;
  imgClassName?: string;
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-border">
      <div className="relative aspect-[16/9]">
        <Image
          src={img}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={cn("object-cover", imgClassName)}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-indigo-950/80 to-transparent" />
        <h3 className="absolute bottom-4 left-6 text-2xl font-extrabold text-white">{label}</h3>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <ul className="flex-1 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-foreground/85">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-gold-600" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        <ScrollToFormButton className="mt-6 self-start">{cta}</ScrollToFormButton>
      </div>
    </div>
  );
}

