import Link from "next/link";
import { Section } from "@/components/section";
import { siteConfig } from "@/lib/site-config";

/**
 * Answer-first summary near the top of the homepage. A short, plain answer to
 * "who are you?" is the passage search engines and AI assistants quote.
 * Everything stated here already appears elsewhere on the site.
 */
export function WhoWeAre() {
  const { contact, founded } = siteConfig;

  return (
    <Section className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-balance text-2xl text-brand-indigo-900 sm:text-3xl">
          Who is {siteConfig.name}?
        </h2>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-foreground/85">
          {siteConfig.name} is a real estate agent in Ashokvan,{" "}
          {contact.address.locality}, Mumbai, working since {founded}. We help
          families and businesses buy, sell, rent and lease flats, shops and
          offices in Borivali East, Shantivan, Magathane, Nensey Colony,
          Kulupwadi, Dahisar East and Kandivali East.
        </p>
        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-semibold uppercase tracking-wider text-muted-foreground">
              Office
            </dt>
            <dd className="mt-1 text-brand-indigo-900">
              Ashokvan, {contact.address.locality}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-muted-foreground">
              Hours
            </dt>
            <dd className="mt-1 text-brand-indigo-900">
              {contact.hours.replace(/^Open all days,\s*/, "Every day, ")}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-muted-foreground">
              Services
            </dt>
            <dd className="mt-1 text-brand-indigo-900">
              Buying, selling, renting and advice
            </dd>
          </div>
        </dl>

        <h3 className="mt-10 text-balance text-xl text-brand-indigo-900 sm:text-2xl">
          Resale and rental flats in Borivali East
        </h3>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-foreground/85">
          <li>Resale flats: 1, 2 and 3 BHK in Borivali East.</li>
          <li>
            Flats and houses on rent, with leave and licence agreements handled.
          </li>
          <li>Shops and offices on rent, lease and sale.</li>
          <li>
            Selling your flat: price guidance from recent nearby deals and buyer
            shortlisting.
          </li>
          <li>Every document checked before you pay a token.</li>
        </ul>
        <p className="mt-4 text-foreground/85">
          Neighbourhood guides:{" "}
          <Link
            href="/locations/borivali/ashokvan"
            className="underline underline-offset-4"
          >
            Ashokvan
          </Link>
          ,{" "}
          <Link
            href="/locations/borivali/shantivan"
            className="underline underline-offset-4"
          >
            Shantivan
          </Link>
          .
        </p>
      </div>
    </Section>
  );
}
