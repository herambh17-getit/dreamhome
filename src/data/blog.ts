import type { BlogPost } from "@/lib/types";

/**
 * Blog seed content.
 *
 * These posts are written to be genuinely useful and factually conservative:
 * they explain process and trade-offs rather than quoting statutory rates or
 * market figures that go stale. Anything numeric and regulatory is described
 * qualitatively on purpose.
 *
 * Attributed to the founder per the client data sheet. Have him review before
 * publishing — his name is on them.
 */
export const blogPosts: BlogPost[] = [
  {
    id: "post-001",
    slug: "how-to-verify-a-property-before-you-buy-in-mumbai",
    title: "How to verify a property before you buy it in Mumbai",
    excerpt:
      "Most bad property purchases are not bad luck. They are checks somebody skipped. Here is the list we work through on every deal.",
    category: "Buying",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-06-24",
    updatedAt: "2026-11-23",
    readingMinutes: 7,
    image: "/images/insights/verify-property.jpg",
    tags: ["Due Diligence", "Legal", "Buying"],
    featured: true,
    content: `Most people spend more time comparing phones than verifying a property that costs a hundred times as much. That is not a criticism — the process is opaque, and nobody explains it. So here it is.

## How do you check a property's title?

The title is the chain of ownership. A title search traces it back over a period of years and confirms two things: that the person selling can legally sell, and that the property carries no undisclosed mortgage, litigation or encumbrance.

Do not accept a photocopy and a reassurance. A solicitor should run this and give you a written opinion. If a seller resists a title search, that resistance is your answer.

## Which approvals should you check?

For any project still under construction, the developer needs the commencement certificate, and for a completed one, the occupation certificate. The OC matters more than people realise — without it, the building is not legally fit for occupation, and you can face difficulty with everything from a home loan to a water connection.

## How do you check a project's RERA registration?

MahaRERA publishes registered projects on a public portal: approvals, plans, committed possession dates. Ask for the registration number, then look it up yourself. Do not let anyone — including us — look it up on your behalf and tell you what it says.

If a project that should be registered is not, stop.

## What else should you check for a society flat?

- The **share certificate**, confirming the seller's membership
- A **no-objection certificate** from the society for the transfer
- Confirmation that **maintenance dues are clear** — arrears follow the flat, not the seller
- The society's stance on **redevelopment**, if that is on the table

## How do we help with verification?

We coordinate the title search with an independent property solicitor, help you collect the approvals and society paperwork, and give you the project's RERA number so you can check it yourself — all before you commit. Not as an upsell. Because the alternative is you finding out later.

If something does not check out, we will tell you, even when it costs us the deal. That is the whole point of hiring a consultant rather than a salesperson.`,
  },
  {
    id: "post-002",
    slug: "under-construction-vs-ready-to-move-the-honest-comparison",
    title: "Under construction vs ready to move: the honest comparison",
    excerpt:
      "Lower entry price against completion risk and GST. Neither is universally right — but for you, one of them probably is.",
    category: "Buying",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-06-10",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/insights/under-construction.jpg",
    tags: ["Buying", "Investment"],
    featured: true,
    content: `This question comes up in almost every first meeting, and it usually gets answered with a slogan. It deserves better.

## Why might you choose an under-construction home?

The entry price is lower. Payment is staged across construction rather than due at once, which helps if your money is arriving over time rather than sitting in an account. You get first pick of floor, view and layout. And if the area appreciates during construction, that gain accrues to you.

## What are the risks of buying under construction?

You are buying a plan, not a flat. Completion risk is real — RERA improved accountability considerably, but it did not abolish delay. Under-construction property attracts GST that ready property does not. And if you are renting while you wait, you are paying twice for years.

## Why might you choose a ready-to-move home?

What you see is what you get. You can inspect the actual construction quality, meet actual neighbours, and check whether the promised amenities exist rather than trusting a render. No GST. No waiting. Rent stops the day you move in.

## What are the downsides of a ready-to-move home?

You pay for that certainty. Ready inventory in a good building is priced accordingly, and you may find less choice of unit.

## How do you decide between the two?

Ask three questions:

1. **When do you need to move in?** If the answer is "this year", the decision is made.
2. **Can you carry rent and EMI at the same time?** Be honest about the number, not the best case.
3. **How good is the developer's delivery record?** Not their marketing. Their record. Look at what they promised on their last three projects and when they actually handed over.

If you are buying to live in and you need a home now, ready usually wins. If you are investing, have time, and the developer's record genuinely stands up, under construction can be the better trade.

There is no universal answer. There is an answer for you, and we will give you ours straight — including when it is "neither of these".`,
  },
  {
    id: "post-003",
    slug: "society-redevelopment-what-members-should-ask-before-signing",
    title: "Society redevelopment: what members should ask before signing",
    excerpt:
      "Most redevelopment disputes trace back to terms nobody read closely. Here are the questions worth asking while you still have leverage.",
    category: "Redevelopment",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-05-20",
    updatedAt: "2026-11-23",
    readingMinutes: 8,
    image: "/images/insights/society-redevelopment.jpg",
    tags: ["Redevelopment", "Legal"],
    featured: true,
    content: `Redevelopment can be genuinely transformative for an ageing society — a new building, a larger flat, a corpus. It can also go badly, and when it does, the damage lands on families who cannot easily absorb it.

The difference is almost always decided before anyone signs.

## How do you judge a redevelopment developer?

Not their brochure. Their record. Specifically:

- How many redevelopment projects have they **completed**, not started?
- Did members get possession on the date in the agreement?
- Was the rent paid on time, every month, for the full period?
- Can you speak to members of a society they have already delivered?

That last one is the most useful question in this article. Go and ask them.

## What are members actually being promised?

Three numbers matter:

**The area.** Get clarity on carpet area, stated unambiguously, in writing. Understand exactly what "additional area" means and whether it is guaranteed or subject to approvals that may not come.

**The corpus.** When is it paid — on vacating, on possession, or in tranches? What happens to it if the project is delayed?

**The rent.** How much, for how long, paid on what date, and — critically — what is the remedy if it stops? A rent promise with no security behind it is a sentence in a document.

## What should you check in the development agreement?

This is the document that governs everything. Engage a solicitor who works on redevelopment specifically, and have them explain the delay clauses, the termination rights, and what security exists behind the rent and corpus commitments.

The developer's lawyer drafted it to protect the developer. That is their job. You need someone doing the same job for you.

## How do you build genuine member consensus?

The single biggest cause of stalled redevelopment is a society that was not actually aligned. A narrow majority pushed through over sustained objection tends to produce litigation, and litigation stops the project — often for years, with everyone already out of their homes.

Do the slow work of bringing members along. It is faster than the alternative.

## How can we help a society?

We help societies evaluate developers, understand terms in plain language, and reach a decision members can actually live with. We are not incentivised to push you toward any particular developer, and we will tell you if we think a proposal is bad for you.

If your society is considering redevelopment, talk to us early — while you still have leverage. Once the agreement is signed, most of the useful advice is already too late.`,
  },
  {
    id: "post-004",
    slug: "nri-guide-to-buying-property-in-mumbai",
    title: "An NRI's guide to buying property in Mumbai",
    excerpt:
      "You can buy from abroad. The rules are workable — but the funding route, the paperwork and having someone on the ground all matter.",
    category: "NRI Services",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-04-28",
    updatedAt: "2026-11-23",
    readingMinutes: 7,
    image: "/images/properties/mumbai-sealink.jpg",
    tags: ["NRI", "Buying", "Legal"],
    featured: false,
    content: `Buying property in Mumbai from abroad is entirely doable. It is also where small process mistakes get expensive, because you are not there to catch them.

## What can an NRI buy in India, and what is off limits?

NRIs and OCI cardholders can buy residential and commercial property in India without special permission. The exceptions are agricultural land, plantation property and farmhouses — those require specific approval that is rarely granted.

## How must an NRI fund the purchase?

Payment must come through proper banking channels — NRE, NRO or FCNR accounts. Cash is not an option, and neither is routing money through a relative's resident account to "keep it simple". That creates a problem you will meet later, usually when you try to sell.

Home loans are available to NRIs from most Indian lenders, with repayment through the same account types.

## How does repatriation affect your purchase?

There are rules on how much you can take back out and when, and they differ depending on whether you bought with repatriable funds. Sale proceeds also attract capital gains tax, with TDS deducted at source at a rate that surprises most people.

Talk to a CA who does NRI work **before** you purchase. Structuring this correctly at the start is straightforward. Fixing it afterwards is not.

## Can you buy through a power of attorney?

You do not need to fly in. A properly drafted power of attorney lets someone you trust complete registration on your behalf. Two cautions: draft it narrowly, for the specific transaction, and execute it correctly — for a PoA made abroad, that usually means notarisation and, depending on the country, apostille or consular attestation, followed by adjudication in India.

A vague, wide PoA handed to the wrong person is a genuine risk. Keep it specific.

## Why does having someone on the ground matter?

Everything above is procedural and manageable. What you cannot do from another time zone is stand in the flat, notice that the "park-facing" bedroom faces a wall, or sense that a society's paperwork is not what it should be.

That is the actual job we do for NRI clients: be there, look properly, and tell you what we would tell a friend. Including when the answer is that this one is not worth it.`,
  },
  {
    id: "post-005",
    slug: "how-we-price-your-property-when-you-sell",
    title: "How we price your property when you sell",
    excerpt:
      "Overpricing does not test the market. It burns the first three weeks, when your best buyers are looking.",
    category: "Selling",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-04-05",
    updatedAt: "2026-11-23",
    readingMinutes: 5,
    image: "/images/properties/mumbai-towers.jpg",
    tags: ["Selling", "Valuation"],
    featured: false,
    content: `Every seller has a number in their head. It usually comes from what a neighbour claims they got, and it is usually high.

Here is how we arrive at a real one.

## How do we start valuing your flat?

Not asking prices. Not what someone told you at a society meeting. Actual registered transactions in your building, or in genuinely comparable neighbouring societies, over recent months.

Asking prices tell you what sellers hope for. Registered prices tell you what buyers paid.

## How do we adjust for your specific flat?

Two flats in the same building can differ meaningfully in value:

- **Floor and view** — often the largest single factor
- **Condition** — a refurbished flat sells faster and higher
- **Layout efficiency** — usable carpet area, not just the number
- **Direction and light**
- **Parking** — allotted or not
- **Society health** — dues, disputes, redevelopment prospects

## How does your timeline affect the price?

If you need to sell in six weeks, that is a different price from a sale you can wait a year for. Neither is wrong. But they are not the same number, and pretending otherwise wastes your time.

## Why does overpricing cost you money?

There is an intuition that you may as well start high and come down. It does not work, for a specific reason.

Your listing gets the most attention in its first two to three weeks. That is when the buyers who have been searching your area for months — the serious ones, the ones with financing arranged — see it. Price it wrong then, and they filter past. By the time you correct, they have bought something else, and your listing carries the quiet stigma of having sat.

Priced right, you sell to a buyer who was ready. Priced high, you sell later, to a worse buyer, for less.

## What will we tell you about your price?

We will tell you what the market will actually pay. Sometimes that is more than you expected. Often it is less. We would rather have the awkward conversation at the start than watch your flat sit for eight months.

You decide the price. That is genuinely your call. But you should decide it with a real number in front of you.

Own a flat in Oberoi Sky City? See our [guide to selling or renting there](/blog/how-to-sell-or-rent-your-flat-in-oberoi-sky-city), or [get a free estimate](/oberoi-sky-city-owners).`,
  },
  {
    id: "post-006",
    slug: "reading-a-carpet-area-number-properly",
    title: "Carpet area vs built-up vs super built-up, explained",
    excerpt:
      "Three numbers describe the same flat and only one of them is the floor you walk on. Here is how to compare listings honestly.",
    category: "Buying",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-03-16",
    updatedAt: "2026-11-23",
    readingMinutes: 5,
    image: "/images/properties/mumbai-city.jpg",
    tags: ["Buying", "Basics"],
    featured: false,
    content: `If you are comparing two flats and one quotes 1,100 and the other quotes 750, you may be looking at the same amount of floor.

## What are carpet, built-up and super built-up area?

**Carpet area** is the usable floor inside your walls — the area you could actually lay carpet on. This is the honest number.

**Built-up area** adds the thickness of your walls and typically the balcony.

**Super built-up area** adds your share of common spaces: lobbies, staircases, lifts, sometimes the clubhouse. It is the largest number, and historically it was the one splashed across advertising, because it makes the flat sound bigger and the per-square-foot rate sound lower.

The gap between carpet and super built-up — the "loading" — has often run around 25–40%, and it is not standardised. Two developers can quote super built-up on entirely different bases.

## How did RERA change how area is measured?

Under RERA, developers must disclose **carpet area**, defined consistently. That was a genuine improvement, and it is why you should insist on carpet area for every comparison you make.

Some resale listings and older marketing still lead with super built-up. That is not necessarily dishonest — but it is not comparable.

## What is the practical rule for comparing flats?

Compare carpet to carpet. Always. If a listing will not give you a carpet number, that reluctance is information.

Then look past the number entirely and at the layout. An efficiently planned 750 sq. ft. carpet flat — minimal passage waste, properly proportioned rooms — lives considerably larger than a badly planned 850. Floor plans matter more than totals.

We quote carpet area on every listing on this site, for exactly this reason.`,
  },
  {
    id: "post-007",
    slug: "borivali-vs-kandivali-which-is-better-for-families",
    title: "Borivali vs Kandivali: which suits your family better?",
    excerpt:
      "Neighbours on the Western Line, but they suit different households. An honest comparison of space, connectivity, neighbourhoods and value.",
    category: "Locations",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/locations/kandivali.jpg",
    tags: ["Borivali", "Kandivali", "Buying", "Locations"],
    featured: false,
    content: `Borivali and Kandivali sit next to each other on the Western Line, and families looking in one almost always end up looking at the other. They are closer than most comparisons suggest — but they are not the same, and the difference matters more for some households than others.

## Which is better for families, Borivali or Kandivali?

Choose **Borivali** if green space, an established neighbourhood and mature schools and hospitals matter most, and you can live with a slightly longer commute south. Choose **Kandivali** if you want more flat for your budget and good Metro access towards Malad, Goregaon and Andheri, and you are happy to pick your pocket carefully.

## Which has better space and surroundings?

Borivali's defining feature is [Sanjay Gandhi National Park](/locations/borivali) on its eastern edge. For a family that values a morning walk under trees, that is hard to replicate anywhere else inside Mumbai. Borivali is also well established: schools, hospitals and retail have been there for years rather than being promised in a brochure.

Kandivali's character depends heavily on the pocket. **Thakur Village** and **Lokhandwala Township** in Kandivali East are planned areas with wide internal roads and everyday shopping nearby. **Charkop** and **Mahavir Nagar** in Kandivali West are busier, older and very well served. Visit more than one before deciding — they feel like different suburbs.

## Which is better for getting to work?

Both have their own Western Line station and sit on the Western Express Highway. The Metro changed the picture for both:

- **Metro Line 7** runs along the Western Express Highway through Borivali East (Rashtriya Udyan, Devipada, Magathane) and Kandivali East (Poisar, Akurli).
- **Metro Line 2A** runs along Link Road through Borivali West (stations including Eksar and Borivali West) and Kandivali West (Kandivali West, Dahanukarwadi).

Kandivali is one station closer to Malad, Goregaon and Andheri. If both parents commute south every day, that difference adds up over a year. If one works from home or in the northern suburbs, it barely matters.

## Which gives better value for money?

Kandivali generally gives you more carpet area for the same budget than Borivali. That is the main reason families who start in Borivali end up buying in Kandivali. But "cheaper per square foot" is an average across very different buildings; a well-run Borivali society can be better value than a poorly maintained Kandivali one at a lower rate. Compare specific flats, not suburbs.

Indicative rates for each area are on our [Borivali](/locations/borivali) and [Kandivali](/locations/kandivali) guides — treat them as orientation, not a quote.

## What about older buildings and redevelopment?

Both suburbs mix older society buildings with newer redeveloped towers. That matters for families in two ways:

- **In an older building**, check the society's finances, the state of the structure, and whether redevelopment is being discussed — it could mean moving out for a few years.
- **In a redeveloped tower**, check that the occupation certificate has been issued and the project's MahaRERA registration is in order. Our guide to [OC, CC and RERA](/blog/oc-cc-and-rera-what-they-mean-when-buying-a-flat-in-mumbai) explains what to look for.

## Our honest take

For most families the deciding questions are the same three: how long can the daily commute realistically be, how much space do you need now and in five years, and how much do green surroundings matter to you? Answer those honestly and the choice between Borivali and Kandivali usually makes itself.

If you want a second opinion on a specific flat in either area, [talk to us](/contact). We are based in Borivali East and work across both every week.`,
  },
  {
    id: "post-008",
    slug: "stamp-duty-and-registration-in-mumbai-explained",
    title: "Stamp duty and registration in Mumbai, explained",
    excerpt:
      "What stamp duty and registration are, how they are calculated, who pays, and where to check the current rates — without the figures that go out of date.",
    category: "Buying",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/properties/mumbai-city.jpg",
    tags: ["Stamp Duty", "Registration", "Legal", "Buying"],
    featured: false,
    content: `Stamp duty and registration are the two largest costs of buying a flat after the price itself, and they surprise first-time buyers more than anything else. Here is how they work. We have deliberately left out percentages: rates and concessions are revised by the state, and a blog post quoting last year's figure is worse than none. The official source is linked below.

## What is stamp duty?

Stamp duty is a tax the state charges on the document that transfers the property — your sale agreement. It has to be paid before the agreement is registered. In Mumbai it is calculated on the **higher of** two values:

- the **agreement value** — the price written in your agreement, and
- the **ready reckoner value** — the government's reference rate for that location and property type.

So writing a lower price into the agreement does not reduce stamp duty. It only creates problems for you later.

## What is registration?

Registration records the agreement at the sub-registrar's office, which makes it the legal record of the sale. There is a separate registration fee. On the day, the buyer and seller (or their power-of-attorney holders) sign in front of the sub-registrar with witnesses, and photographs and thumbprints are taken.

## Who pays stamp duty and registration?

Normally the **buyer** pays both stamp duty and the registration fee. This is negotiable in principle, but it is the standard practice in Mumbai, so budget for it from the start.

## How do you pay stamp duty and registration?

Stamp duty is paid electronically before registration — through the state's online payment system or by e-stamping — and the receipt is attached to the agreement. We calculate the amounts for your specific transaction and coordinate payment and the registration appointment.

## Where can you check the current rates?

The **Department of Registration and Stamps, Maharashtra** publishes the current stamp duty rates, the ready reckoner rates and an online calculator at [igrmaharashtra.gov.in](https://igrmaharashtra.gov.in). Use the official figures, not a number from a forum or an old article — including this one.

## What other costs should you budget for?

Stamp duty and registration are not the only additions to the price. A realistic budget also includes:

- **GST** if you buy an under-construction property (a ready flat with an occupation certificate does not attract GST)
- **legal fees** for the title search and agreement review
- **society transfer charges** and share-certificate formalities on a resale flat
- **home loan costs** — processing fees and the lender's own valuation and legal charges
- **brokerage**, if applicable
- **moving and interiors**, which are always more than planned

## What are the common mistakes?

1. **Under-declaring the price** to save stamp duty. It doesn't work — duty is charged on the ready reckoner value anyway — and it can cause tax and loan problems.
2. **Forgetting stamp duty in the loan plan.** Lenders usually do not finance stamp duty and registration; they come from your own funds.
3. **Leaving registration late.** An unregistered agreement gives you very little protection. Register promptly after signing.

If you want the exact figures for a property you are considering, our [legal and documentation team](/services/legal-documentation) can work them out before you commit.`,
  },
  {
    id: "post-009",
    slug: "first-time-home-buyer-guide-mumbai",
    title: "Buying your first home in Mumbai: a step-by-step guide",
    excerpt:
      "From working out what you can actually afford to collecting the keys — the steps, the paperwork and the mistakes first-time buyers make most often.",
    category: "Buying",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 8,
    image: "/images/locations/borivali.jpg",
    tags: ["First-Time Buyers", "Buying", "Home Loan"],
    featured: false,
    content: `Buying your first home in Mumbai is exciting and, frankly, nerve-wracking. The amounts are large, the paperwork is unfamiliar, and everyone has an opinion. This is the process we take first-time buyers through, in order.

## Step 1: How much can you really afford?

Start with your total budget, not the flat's price. Add stamp duty and registration, legal fees, any GST, society transfer charges, moving and basic interiors — our guide to [stamp duty and registration](/blog/stamp-duty-and-registration-in-mumbai-explained) lists them. Then speak to a lender about how much they will lend and what the monthly EMI would be. Be honest about the EMI you can carry comfortably, not just the maximum the bank approves.

## Step 2: What do you need, not just want?

Write down the non-negotiables: the longest commute you will tolerate, the number of bedrooms you need now and in five years, schools, and whether you want ready-to-move or are willing to wait for an under-construction flat. Our comparison of [under-construction and ready-to-move](/blog/under-construction-vs-ready-to-move-the-honest-comparison) property helps with that choice.

## Step 3: Which area should you choose first?

Shortlist one or two areas that fit your commute and budget, then visit at the times you would actually travel. Our local guides to [Borivali](/locations/borivali), [Kandivali](/locations/kandivali), [Malad](/locations/malad), [Goregaon](/locations/goregaon) and [Andheri](/locations/andheri) cover neighbourhoods, Metro lines and trade-offs.

## Step 4: How do you get a home loan in-principle approval?

An in-principle approval tells you, and sellers, that you are a serious buyer and fixes your realistic budget before you fall in love with a flat you cannot finance.

## Step 5: How should you view a flat?

Visit more than once, at different times of day. Check light, ventilation, noise, water pressure and mobile signal. Ask about the society: maintenance charges, any arrears, how it is run, and whether redevelopment is being discussed. Compare **carpet area**, not "built-up" or "super built-up" — our guide to [reading carpet area](/blog/reading-a-carpet-area-number-properly) explains why.

## Step 6: What should you verify before paying?

This is the step first-time buyers most often rush. Before paying more than a small token amount:

- have a solicitor run a **title search** and give you a written opinion
- for a newer building, confirm the **occupation certificate**; for an under-construction one, the **commencement certificate**
- look up the project's **MahaRERA registration** yourself on the official portal
- for a resale flat, see the **share certificate**, a **society NOC** for the transfer, and proof that **maintenance dues are clear**

Our [step-by-step verification guide](/blog/how-to-verify-a-property-before-you-buy-in-mumbai) goes through each check.

## Step 7: How do you negotiate and agree terms?

Price is only one term. Possession date, what is included, payment schedule and who pays which charges all matter. Get everything in writing before the agreement is drafted.

## Step 8: What happens at agreement, stamp duty and registration?

The sale agreement is drafted and reviewed, stamp duty is paid, and the agreement is registered at the sub-registrar's office. Your lender disburses the loan as per the agreement.

## Step 9: What happens at possession and society transfer?

Collect the keys, check the flat against what was agreed, and complete the society membership transfer so the share certificate is in your name. Keep every document safely — you will need them when you sell.

## What mistakes do first-time buyers make most?

1. Paying a large advance before the title is verified.
2. Budgeting for the price but not for stamp duty and the other costs.
3. Comparing flats by "built-up" area instead of carpet area.
4. Choosing a flat before choosing an area.
5. Trusting someone else's word on RERA registration instead of checking it yourself.

If you would like someone in your corner for your first purchase, our [property buying](/services/property-buying) service covers every step above.`,
  },
  {
    id: "post-010",
    slug: "leave-and-licence-agreement-mumbai-guide",
    title: "Leave and licence agreements in Mumbai, explained",
    excerpt:
      "Why rent agreements in Mumbai must be registered, what they should cover, and the police verification and society steps both sides tend to forget.",
    category: "Renting",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/properties/mumbai-towers.jpg",
    tags: ["Renting", "Leave and Licence", "Legal"],
    featured: false,
    content: `Most rental disputes in Mumbai trace back to the same few gaps: the agreement was never registered, the terms were never written down, or the society and police steps were skipped. Here is how to do it properly, whether you are the landlord or the tenant.

## What is a leave and licence agreement?

In Mumbai, residential rentals are almost always done through a **leave and licence agreement** rather than a lease. It gives the tenant (the licensee) the right to occupy the flat for an agreed period, without creating a tenancy that is hard to end.

## Does a leave and licence agreement have to be registered?

In Maharashtra, a leave and licence agreement must be **registered**. It can be done online through the Department of Registration and Stamps at [igrmaharashtra.gov.in](https://igrmaharashtra.gov.in), with both parties' identity verified. Stamp duty and a registration fee are payable; the official site has the current amounts.

An unregistered agreement gives both sides very little protection. If something goes wrong — unpaid rent, a tenant who won't leave, a deposit that isn't returned — the registered agreement is what you rely on.

## What should the agreement cover?

Settle all of this in writing before anyone moves in:

- **Rent** and the date it is due
- **Security deposit**, and the conditions for returning it
- **Period** of the agreement — 11 months is common, but longer periods are possible
- **Lock-in period**, if any, during which neither side can end it
- **Notice period** for ending the agreement
- **Rent escalation** on renewal
- **Who pays what** — maintenance, property tax, electricity, repairs
- **Use** of the flat and any restrictions from the society

## What about police verification?

Landlords in Mumbai are required to share tenant details with the police. Mumbai Police offers an online tenant-information process. Do it at the start of every tenancy — it protects the landlord, and it is not optional.

## What is the society's role?

Check the society's rules before you agree terms. Many societies require an application and an NOC for a new tenant, and some charge non-occupancy charges. A society that objects after the tenant has moved in is a problem nobody wants.

## What happens at handover?

Do a documented handover: a list of furniture and fittings, meter readings, and photographs of the flat's condition. It turns the deposit conversation at the end from an argument into a checklist.

## What should tenants know?

- See the owner's proof of ownership, or a valid authority if someone else is letting the flat.
- Never pay a deposit before the agreement is drafted.
- Keep receipts for every payment.

## What should landlords know?

- Verify the tenant's identity and employment.
- Don't hand over keys before the agreement is registered and the police information is submitted.
- Diarise the end date so renewal or exit is planned, not rushed.

Our [renting service](/services/renting) handles all of this for both landlords and tenants — from finding the right match to registration, police verification and handover. If you only need the registration, we also offer [onsite leave and licence registration in Borivali East](/services/leave-and-licence-registration).`,
  },
  {
    id: "post-011",
    slug: "oc-cc-and-rera-what-they-mean-when-buying-a-flat-in-mumbai",
    title: "OC, CC and RERA: what they mean when you buy a flat in Mumbai",
    excerpt:
      "Commencement certificate, occupation certificate and MahaRERA registration — what each one proves, when you need it, and how to check it yourself.",
    category: "Buying",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/insights/under-construction.jpg",
    tags: ["RERA", "Occupation Certificate", "Legal", "Due Diligence"],
    featured: false,
    content: `Three sets of initials decide whether the flat you are buying is legally sound: **CC**, **OC** and **RERA**. Sales teams mention them quickly. Here is what each actually means, and how to check it yourself instead of taking anyone's word for it.

## What is a Commencement Certificate (CC)?

The commencement certificate is issued by the planning authority — in most of Mumbai, the municipal corporation — before construction is allowed to begin. It confirms that the building plans have been approved and work can start.

**When it matters:** for any **under-construction** project. If a developer is selling flats in a building without a valid CC for the floors being sold, stop. Ask to see the CC, and check which floors it covers — approvals are sometimes granted in stages.

## What is an Occupation Certificate (OC)?

The occupation certificate is issued after construction, confirming that the building was built according to the approved plans and is fit to be occupied.

**When it matters:** for any **ready-to-move** or **resale** flat in a newer building. Without an OC, a building is not legally fit for occupation, and you can run into trouble with a home loan, water and electricity connections, and eventually resale. A **part OC** covers only some floors or wings — check that it covers the flat you are buying.

## What is MahaRERA registration?

Under the Real Estate (Regulation and Development) Act, most new residential projects in Maharashtra must be registered with **MahaRERA** before they are advertised or sold. Registration generally applies where the land exceeds 500 square metres or the project has more than eight apartments, along with ongoing projects that had not received completion certificates when the Act came in.

The MahaRERA portal publishes, for each registered project:

- the approved plans and the carpet area of each flat type
- the developer's committed completion date
- quarterly progress updates
- the developer's details and any complaints

**How to check it yourself:** ask for the project's MahaRERA registration number, then search for it on the official portal at [maharera.maharashtra.gov.in](https://maharera.maharashtra.gov.in). Check that the name, location and developer match, and read the committed completion date. Don't let anyone — including us — look it up and tell you what it says.

Real estate agents in Maharashtra must also be registered with MahaRERA and quote their registration number.

## Which documents do you need for each type of purchase?

- **Under-construction flat:** a valid **CC** for the relevant floors, and **MahaRERA registration** for the project.
- **New, ready-to-move flat:** an **OC** for your building and wing, and the project's **MahaRERA** record.
- **Resale flat in an older building:** the **OC** where one was issued, plus the society paperwork — share certificate, NOC and clear maintenance dues — and a title search.

## What are the red flags?

1. A developer who "will share the RERA number later".
2. A building that has been occupied for years "without OC — everyone lives there".
3. Plans on the MahaRERA portal that don't match what you are being shown.
4. Pressure to pay a large amount before you have seen any of these documents.

For a full pre-purchase checklist, see [how to verify a property before you buy](/blog/how-to-verify-a-property-before-you-buy-in-mumbai). If you would like these checks done for a specific flat, our [legal documentation coordination](/services/legal-documentation) service arranges them with an independent property solicitor.`,
  },
  {
    id: "post-012",
    slug: "malad-vs-goregaon-for-working-professionals",
    title: "Malad vs Goregaon: where should working professionals live?",
    excerpt:
      "Both put you close to the western suburbs' biggest office clusters. How they differ on commute, neighbourhoods, lifestyle and value.",
    category: "Locations",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/locations/malad.jpg",
    tags: ["Malad", "Goregaon", "Renting", "Locations"],
    featured: false,
    content: `If you work in Mindspace, Nesco, or anywhere along the Western Express Highway between Malad and Andheri, Malad and Goregaon are usually the first two names on your list. They border each other and share a lot — but where exactly your office is should decide between them.

## Which is better for working professionals, Malad or Goregaon?

Live in **Malad West** if you work in or near Mindspace and want to walk or take a short ride to work. Live in **Goregaon** if your office is at Nesco or further south towards Andheri, or if you value being central between the northern suburbs and the Andheri–BKC belt.

## Where are the offices?

- **Malad West** has the [Mindspace business district](/locations/malad), surrounded by Infiniti and Inorbit malls and plenty of places to eat.
- **Goregaon East** has [Nesco and the Bombay Exhibition Centre](/locations/goregaon), the Oberoi Garden City township with its own offices, and Film City further inland.

Living on the same side of the railway line as your office matters more than which suburb you pick. Crossing the line at peak hours is where commutes lose time.

## How easy is it to get around?

Both are well served:

- **Western Line** stations at Malad and Goregaon. Goregaon station is also connected to the Harbour Line.
- **Metro Line 2A** along Link Road on the west side — Malad West, Valnai and Lower Malad in Malad; Goregaon West in Goregaon.
- **Metro Line 7** along the Western Express Highway on the east side — Kurar and Dindoshi in Malad; Aarey and Goregaon East in Goregaon.

## Which neighbourhoods should you look at?

**Malad West:** the Mindspace and Chincholi Bunder area for proximity to work; Orlem and Marve Road for an established residential feel, heading towards the beaches at Aksa and Marve.

**Malad East:** Kurar and Dindoshi, closer to the highway and Metro Line 7.

**Goregaon East:** Oberoi Garden City for township living; the Aarey and Film City side for something greener and quieter.

**Goregaon West:** Bangur Nagar, Motilal Nagar and the area around the station and SV Road — older, established neighbourhoods.

## What is the lifestyle like?

Malad West has the edge on malls, restaurants and the beaches. Goregaon East offers large townships with amenities inside the complex, plus the green belt of Aarey. Goregaon West feels more like a traditional, settled neighbourhood.

## Should you rent first and buy later?

Many professionals rent in one of these areas before buying. That is a sensible way to test the commute and the neighbourhood with real days rather than a weekend visit. When you do rent, make sure the [leave and licence agreement](/blog/leave-and-licence-agreement-mumbai-guide) is registered.

## Our honest take

Draw a line from your front door to your desk and time it at 9 am on a weekday. Whichever suburb gives you the shorter, more predictable trip is usually the right one — everything else is a tie-breaker.

Tell us where you work and your budget, and we will shortlist [rentals](/services/renting) or [homes to buy](/services/property-buying) in both.`,
  },
  {
    id: "post-013",
    slug: "andheri-east-vs-andheri-west-where-to-buy",
    title: "Andheri East vs Andheri West: where should you buy?",
    excerpt:
      "Same suburb, very different places. Lifestyle-led West or work-led East — what each offers, what each costs you, and who each suits.",
    category: "Locations",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 5,
    image: "/images/locations/andheri.jpg",
    tags: ["Andheri", "Buying", "Locations"],
    featured: false,
    content: `Andheri is the most connected suburb in the western suburbs — and the railway line splits it into two quite different places. Choosing between East and West is mostly about how you live and where you work.

## Andheri East or Andheri West: which is better to buy in?

**Andheri West** suits buyers who want a lifestyle neighbourhood: Lokhandwala, Versova and Four Bungalows, with restaurants, retail and the sea nearby. **Andheri East** suits buyers who work at the airport, SEEPZ, MIDC or Chakala and want a short commute. West generally costs more for a comparable flat.

## What is Andheri West like?

- **Lokhandwala** — busy, popular and well served for shopping and eating out.
- **Versova and Seven Bungalows** — towards the sea, at the western end of Metro Line 1.
- **Four Bungalows and DN Nagar** — well connected, with DN Nagar on Metro Lines 1 and 2A.

West is where most people picture "living in Andheri". The trade-off is price and traffic, particularly on the roads towards the station.

## What is Andheri East like?

- **Marol** — a residential and commercial mix close to the airport.
- **Chakala and MIDC** — a major office and industrial belt.
- **SEEPZ** — an export processing zone and large employment hub.

East is more practical than glamorous. If your office is here, living nearby can turn a long cross-city commute into a short one.

## How is the connectivity?

Andheri is a Metro interchange:

- **Metro Line 1** (Versova–Andheri–Ghatkopar) runs east–west through Andheri and links both sides.
- **Metro Line 2A** ends at DN Nagar in Andheri West.
- **Metro Line 7** ends at Gundavali in Andheri East.

Andheri station is on the Western Line and the Harbour Line, and the airport is in Andheri East. Of the areas we cover, Andheri is the closest to BKC.

## Who does each side suit?

- **Andheri West:** families and professionals who want lifestyle and are paying for location.
- **Andheri East:** people who work in the eastern office belt or travel often, and buyers who want Andheri's connectivity at a lower price than West.
- **Commercial buyers:** Andheri East has the deepest office market in the western suburbs.

## What if Andheri stretches your budget?

Goregaon is the next suburb north, with two Metro lines and the Western Express Highway, and often more space for the money. Our [Goregaon guide](/locations/goregaon) and [Andheri guide](/locations/andheri) compare them in more detail.

Thinking of buying in Andheri? [Talk to us](/contact) — we will tell you honestly whether a specific flat is worth the Andheri premium.`,
  },
  {
    id: "post-014",
    slug: "nri-selling-property-in-mumbai",
    title: "Selling property in Mumbai as an NRI: what you need to know",
    excerpt:
      "TDS, power of attorney, capital gains and getting the money out — the process for NRIs selling a Mumbai flat, and the mistakes that delay it.",
    category: "NRI Services",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/properties/mumbai-sealink.jpg",
    tags: ["NRI", "Selling", "Tax", "Legal"],
    featured: false,
    content: `Selling a Mumbai flat from abroad is entirely possible. It just has more moving parts than a sale by a resident, and most delays come from the tax and paperwork side rather than finding a buyer. This is the process, and where it usually goes wrong. Tax rules change — confirm the specifics with a chartered accountant who handles NRI cases before you sell.

## Can an NRI sell property in Mumbai?

You can sell without travelling, using a properly drafted power of attorney. The buyer must deduct tax at source (TDS) from what they pay you. Capital gains tax applies, and getting the proceeds abroad depends on how you originally paid for the property. Speak to a CA **before** you agree a price, not after.

## What is TDS, and why does it surprise sellers?

When the seller is an NRI, the **buyer is required to deduct TDS** from the payment and deposit it with the tax department. For an NRI seller this deduction is generally calculated on the sale price, not just your profit, so it can be much larger than the tax you actually owe.

Two things help:

- You can apply to the income tax department for a **lower or nil deduction certificate**, so the buyer deducts only what is actually due on your gain. It takes time, so apply early.
- Any excess deducted can be claimed back when you file your Indian tax return — but that takes longer.

Make sure the buyer has a **TAN** and deposits the TDS correctly; you will need the TDS certificate.

## How are capital gains handled?

The gain is taxed in India. How it is taxed depends mainly on how long you have held the property, your purchase cost and improvement costs. Your CA will also advise on any exemptions available and how the sale interacts with tax in your country of residence.

## Can you sell through a power of attorney?

You don't need to fly in. A **power of attorney** lets someone you trust sign and register the sale on your behalf. Keep it **specific to this sale**, and execute it correctly where you sign it — usually notarisation and, depending on the country, apostille or consular attestation — and complete the formalities in India before it is used.

## How do you get the money out of India?

Sale proceeds are credited to your NRO account. How much you can send abroad, and under what conditions, depends on how the property was originally bought and is subject to RBI rules and limits; your bank and CA will need the purchase and sale documents and tax certificates. This is why the question "how did you pay for it originally?" matters so much.

## Which documents should you have ready?

- Your purchase agreement and the chain of earlier agreements
- Society share certificate and a society NOC for the transfer
- Proof that maintenance dues and property tax are clear
- PAN and passport, and the power of attorney if someone is signing for you
- Loan closure letter, if the flat had a home loan

## What are the common mistakes?

1. Agreeing a price before understanding the TDS — and being surprised by the net amount.
2. A broad, open-ended power of attorney instead of one for this transaction.
3. Leaving the lower-deduction certificate too late.
4. Missing society paperwork, which holds up the buyer's loan.

Our [NRI services](/services/nri-services) team can manage the sale on the ground — valuation, buyers, paperwork and registration — while coordinating with your CA on the tax side. For buying from abroad, see our [NRI guide to buying in Mumbai](/blog/nri-guide-to-buying-property-in-mumbai).`,
  },
  {
    id: "post-015",
    slug: "possession-delayed-your-rights-under-rera",
    title: "Possession delayed? Your rights under RERA in Maharashtra",
    excerpt:
      "If a developer misses the possession date, RERA gives you options. What they are, how to complain to MahaRERA, and what to do first.",
    category: "Buying",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/properties/mumbai-skyline.jpg",
    tags: ["RERA", "Under Construction", "Legal", "Buying"],
    featured: false,
    content: `Delayed possession is the most common complaint from buyers of under-construction flats. Before RERA, there was little a buyer could do except wait. The Real Estate (Regulation and Development) Act changed that. This is general guidance, not legal advice — for a specific case, speak to a lawyer.

## What are your rights if possession is delayed?

If the developer fails to give possession by the date in your agreement, RERA generally lets you choose: **withdraw from the project** and get your money back with interest, or **stay in the project** and receive interest for every month of delay until possession. You can file a complaint with **MahaRERA** to enforce this.

## Step 1: Check the dates

Find the possession date in your **registered agreement for sale**, then look up the project on the [MahaRERA portal](https://maharera.maharashtra.gov.in) and compare it with the completion date the developer committed to, and the project's quarterly progress updates. Note whether the developer has applied for an extension of the project's registration.

## Step 2: Talk to the developer in writing

Write to the developer asking for the revised possession date and the reason for the delay. Keep everything in writing. Sometimes this resolves things; either way it builds your record.

## Step 3: Decide what you want

- **Stay in the project:** you continue as a buyer and claim interest for the delay until you get possession. This suits buyers who still want the flat and believe the project will complete.
- **Withdraw:** you ask for a refund of what you have paid, with interest. This suits buyers who have lost confidence in the project or whose plans have changed.

Think about your home loan too — if you are paying EMIs on an incomplete flat, the delay is costing you twice.

## Step 4: Complain to MahaRERA

Complaints are filed online through the MahaRERA portal, with your agreement, payment receipts and correspondence. MahaRERA also offers a conciliation route for disputes that both sides are willing to settle. A lawyer who handles RERA matters can tell you which route suits your case.

## What should you check before buying under construction?

Prevention is easier than a complaint:

- Check the developer's **delivery record** on earlier projects, not just this one.
- Read the project's **MahaRERA page** — committed date, progress updates and any complaints.
- Make sure your **agreement for sale** states the possession date clearly and is registered.
- Weigh the risk honestly — our comparison of [under-construction and ready-to-move](/blog/under-construction-vs-ready-to-move-the-honest-comparison) homes covers it.

Our guide to [OC, CC and RERA](/blog/oc-cc-and-rera-what-they-mean-when-buying-a-flat-in-mumbai) explains the documents that matter. If you are weighing an under-construction purchase, a [property consultation](/services/property-consultation) before you commit is the cheapest protection there is.`,
  },
  {
    id: "post-016",
    slug: "resale-flat-society-transfer-process-mumbai",
    title: "Buying a resale flat in Mumbai: the society transfer process",
    excerpt:
      "Registering the sale is only half of it. How membership, the share certificate and the utilities move into your name — and what to check first.",
    category: "Buying",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/properties/mumbai-towers.jpg",
    tags: ["Resale", "Society", "Legal", "Buying"],
    featured: false,
    content: `Most flats in Mumbai sit inside a cooperative housing society. When you buy a resale flat, you are buying two things: the flat itself, and the seller's membership and shares in the society. Registering the sale agreement transfers the first. The second needs its own process — and if it is skipped, you can find yourself owning a flat in a building where you are not a member.

## How does the society transfer work for a resale flat?

Before you buy, see the **share certificate**, a **society NOC** for the sale, and proof that **dues are clear**. After registration, apply to the society for **membership transfer** so the share certificate is endorsed in your name, then move the **electricity, gas and property tax** records across.

## What should you check before you agree to buy?

Ask the seller for:

- the **original share certificate** in their name
- a **no-objection certificate** from the society for the sale
- a letter confirming **maintenance and other society dues** are paid up to date
- the society's **bye-laws** or rules on transfer and any transfer charges
- for a newer building, the **occupation certificate**

Also ask the managing committee — not just the seller — whether **redevelopment** is under discussion, whether there are any **disputes or litigation**, and what the **monthly maintenance** is. Our [verification checklist](/blog/how-to-verify-a-property-before-you-buy-in-mumbai) covers the title side.

## What happens at registration?

The sale agreement is stamped and registered at the sub-registrar's office. After registration you receive the registered document and an **Index II** extract, which records the transaction. Keep both safely — you will need them for the society, the utilities and, one day, your own sale. Our guide to [stamp duty and registration](/blog/stamp-duty-and-registration-in-mumbai-explained) explains that step.

## How do you transfer the society membership?

After registration, the buyer applies to the society to become a member in place of the seller. Typically this involves:

1. A **membership application** from the buyer and a **resignation** or transfer application from the seller, on the society's prescribed forms.
2. A copy of the **registered agreement** and Index II.
3. Payment of any **transfer charges** permitted under the society's bye-laws.
4. Approval at a **managing committee** meeting.
5. The **share certificate endorsed** in the buyer's name, and the society's register updated.

Ask the society secretary for its exact checklist at the start — societies differ, and a missing signature can hold things up for a month.

## How do you move the utilities and taxes?

Once the society transfer is done, change the name on:

- the **electricity** connection, with your supplier
- **piped gas**, if connected
- **property tax** records with the municipal corporation
- the **water** account, where it is billed separately

These all ask for the registered agreement and usually the society's letter, which is another reason to finish the society transfer promptly.

## What changes if you have a home loan?

Your lender will usually want the society NOC and an undertaking from the society to note the bank's interest — sometimes called a **lien letter**. Ask the society early so it doesn't delay disbursement.

## What mistakes do buyers make most?

1. Paying a large advance before seeing the original share certificate.
2. Assuming dues are clear because the seller says so.
3. Registering the sale and never completing the society transfer.
4. Not asking about redevelopment before buying in an older building.

Our [legal and documentation](/services/legal-documentation) service coordinates the whole sequence — title, registration and society transfer — so nothing is left half-done.`,
  },
  {
    id: "post-017",
    slug: "ready-reckoner-rate-mumbai-explained",
    title: "Ready reckoner rate in Mumbai, explained",
    excerpt:
      "What the ready reckoner rate is, why it sets your stamp duty even when you pay less, how it can affect tax, and where to look up the current rate.",
    category: "Buying",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 5,
    image: "/images/properties/mumbai-skyline.jpg",
    tags: ["Ready Reckoner", "Stamp Duty", "Tax", "Buying"],
    featured: false,
    content: `If you are buying or selling property in Mumbai, someone will mention the "ready reckoner rate" — usually when stamp duty comes up. It is a simple idea with consequences for both buyers and sellers. We have left out actual rates: they differ street by street and are revised by the state, so look up the current figure for your property on the official site linked below.

## What is the ready reckoner rate, in short?

The ready reckoner rate is the **government's reference value** for property in a given location. Stamp duty is charged on the **higher of** this value and your agreement price. If you buy below the ready reckoner value, you still pay stamp duty on the ready reckoner value — and both buyer and seller can face income tax consequences.

## How does the ready reckoner rate work?

The Department of Registration and Stamps, Maharashtra publishes ready reckoner rates — officially the **Annual Statement of Rates** — for every zone and sub-zone of the state, by type of property: flats, offices, shops, industrial and open land. They are typically revised once a year.

The rate for a specific flat can also be adjusted for factors such as the floor it is on, the age of the building and the amenities, following the rules published with the rates.

## Why does it matter when you buy?

**Stamp duty** is calculated on the higher of the agreement value and the ready reckoner value. So:

- if you agree a price **above** the ready reckoner value, stamp duty is charged on your price
- if you agree a price **below** it, stamp duty is charged on the ready reckoner value anyway

This is why under-declaring the price in the agreement never saves stamp duty. Our guide to [stamp duty and registration](/blog/stamp-duty-and-registration-in-mumbai-explained) covers the rest of that cost.

## Why does it matter for tax?

Where a property is sold for less than its ready reckoner value beyond a permitted margin, income tax law can treat the ready reckoner value as the sale price for the seller, and the difference as income for the buyer. Older buildings and distressed sales are where this comes up most. If your agreed price is below the ready reckoner value, speak to a chartered accountant before you sign.

## Is the ready reckoner rate the market price?

The ready reckoner value is a reference, not a valuation. In many parts of the western suburbs, actual market prices are different from it — sometimes higher, sometimes lower for older or poorly maintained buildings. Don't use it to decide what a flat is worth. Compare recent registered transactions for similar flats nearby instead.

## Where can you look it up?

Use the **official ready reckoner tool** of the Department of Registration and Stamps at [igrmaharashtra.gov.in](https://igrmaharashtra.gov.in). Select the district, taluka, village or zone and sub-zone, and the property type, to see the current rate. If you are unsure which zone a building falls in, the sub-registrar's office or your lawyer can confirm it.

Want the stamp duty and ready reckoner figures for a specific property before you agree a price? Our [legal and documentation](/services/legal-documentation) team works them out as part of every purchase.`,
  },
  {
    id: "post-018",
    slug: "buying-a-shop-or-office-in-mumbai-checklist",
    title: "Buying a shop or office in Mumbai: what to check first",
    excerpt:
      "Commercial property isn't a bigger flat. Permitted use, approvals, tenancy, GST and society rules — the checks that matter before you buy.",
    category: "Commercial",
    author: "Mr. Nayan Jomraj",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    readingMinutes: 6,
    image: "/images/properties/mumbai-city.jpg",
    tags: ["Commercial", "Office", "Shop", "Investment"],
    featured: false,
    content: `Buying a shop or office is not the same as buying a bigger flat. The checks overlap, but commercial property has its own questions — about what the space may legally be used for, who the tenant is, and how easily you could sell it again.

## What should you check before buying a shop or office in Mumbai?

Confirm the space is **approved for the use you intend**, check the **title and approvals** just as you would for a flat, read any **existing lease** carefully if it is tenanted, and judge the purchase on **realistic rent and resale demand**, not on the asking price.

## 1. What is the permitted use?

The first question is what the space is legally approved for. A unit approved as an office may not be usable as a clinic, restaurant or retail shop without further permissions. Check the approved plans and occupation certificate, and ask your lawyer to confirm that your intended use is allowed. For a shop, trade and business licences depend on this too.

## 2. Are the title and approvals in order?

Everything in our [property verification checklist](/blog/how-to-verify-a-property-before-you-buy-in-mumbai) applies: a title search with a written opinion, the occupation certificate for the building, and MahaRERA registration where the project falls under it — see our guide to [OC, CC and RERA](/blog/oc-cc-and-rera-what-they-mean-when-buying-a-flat-in-mumbai).

## 3. What are the society or building rules?

Commercial units in mixed-use buildings are often subject to society or association rules on signage, operating hours, deliveries and what businesses are allowed. Read them before you commit — a restaurant or clinic can be blocked by rules that would never affect a flat.

## 4. What if the property is already tenanted?

A tenanted shop or office can produce income from day one, but you are also buying the lease:

- read the **lease agreement**: rent, escalation, remaining period, lock-in, notice and renewal terms
- confirm the **tenant pays on time** and the deposit held
- check who is responsible for **maintenance, property tax and repairs**
- understand what happens if the tenant leaves — how quickly could you re-let it?

## 5. What taxes and costs apply?

Budget for **stamp duty and registration**, legal fees, and **GST** if you buy under construction. Rent from commercial property can also attract GST depending on the owner's circumstances. Get a chartered accountant's view before you buy, especially if you are buying as an investment.

## 6. Is the location right for the use, not just the address?

For a **shop**, footfall and frontage matter more than the building: main-road visibility, parking and the businesses around it. For an **office**, it is access — stations, Metro and roads — and the employment base nearby. In the western suburbs, Andheri East's SEEPZ, MIDC and Chakala belt has the deepest office market; our [Andheri guide](/locations/andheri) covers it.

## 7. How easily can you exit?

Ask how easy it would be to sell. Smaller, well-located units in good buildings usually find buyers more easily than large or awkward floor plates. If the answer depends on finding one specific type of buyer, factor that into the price.

## Our honest take

Commercial property can be a good investment, but the margin for error is smaller and vacant months cost more. Run the numbers on realistic rent and realistic vacancy, not the best case. Our [investment advisory](/services/investment-advisory) service does exactly that before you commit.`,
  },
  {
    id: "post-019",
    slug: "how-to-sell-or-rent-your-flat-in-oberoi-sky-city",
    title: "How to sell or rent your flat in Oberoi Sky City, Borivali East",
    excerpt:
      "A practical owner's guide: what decides your price or rent, which documents to keep ready, and the steps from first estimate to handover.",
    category: "Selling",
    author: "Dream Home Properties",
    publishedAt: "2026-12-06",
    readingMinutes: 5,
    image: "/images/oberoi-sky-city/og.jpg",
    tags: ["Selling", "Renting", "Oberoi Sky City", "Borivali East"],
    featured: false,
    content: `If you own a flat in Oberoi Sky City and are thinking of selling or renting it out, the best first step is not a listing. It is a realistic number. This guide covers how to get one, what to prepare, and how the process runs.

## What decides the price of an Oberoi Sky City flat?

Two flats of the same size in the same project can sell or rent for noticeably different amounts. The things that matter most:

- **Tower and floor.** Higher floors usually command more than lower ones, and towers differ in their position within the complex.
- **View and direction.** An open, unobstructed view and good light are among the biggest differences between two flats of the same size.
- **Size and layout.** 3 BHK or 4 BHK, the carpet area, and how usable the layout is. Buyers compare carpet area, not super built-up area.
- **Condition and furnishing.** Bare, semi-furnished or fully furnished, and how well the flat has been kept. This matters even more for rentals.
- **Parking.** The number and type of car parks allotted to the flat.
- **Paperwork.** Clean documents and a society NOC without delays make a flat easier to sell or rent.

## Why asking prices are not the real price

Property portals show what owners are asking. They do not show what flats actually sold for. The reliable reference is registered sale transactions and genuinely comparable flats, which is how we work out an estimate. Our article on [how we price your property when you sell](/blog/how-we-price-your-property-when-you-sell) explains the method, and why overpricing at the start usually costs you money.

## Documents to keep ready if you are selling

- The registered agreement for sale and its registration receipt
- Share certificate, or allotment letter if the society is not yet formed
- The occupation certificate (OC) for your building
- Latest property tax and maintenance receipts, with no dues
- Home loan statement and the lender's letter, if the flat is mortgaged
- Society NOC for the sale

Our guide to the [resale and society transfer process](/blog/resale-flat-society-transfer-process-mumbai) covers the transfer side in more detail.

## Documents to rent out your flat

- Proof of ownership (agreement or share certificate)
- Society NOC or intimation for letting out the flat
- A registered leave and licence agreement
- Police verification of the tenant
- A handover inventory of fittings and furniture

See our [leave and licence agreement guide](/blog/leave-and-licence-agreement-mumbai-guide) for what the agreement should cover.

## How the process runs

1. **Estimate.** You tell us whether you want to sell or rent, the flat size and your timeline. We give you a price or rent estimate based on comparable flats.
2. **Decision.** No obligation. If you go ahead, brokerage is agreed in writing before any token is paid.
3. **Marketing and screening.** Proper photographs, a listing, and screened enquiries, so you meet serious buyers or tenants only.
4. **Paperwork.** Offers, negotiation, society NOC, agreement and registration for a sale; leave and licence agreement, onsite registration, police verification and inventory for a rental.

## Ready for an estimate?

Tell us about your flat and we will call you back with a price or rent estimate. It is free, with no obligation, and your tower and flat number are optional.

[Get a free estimate for your Oberoi Sky City flat](/oberoi-sky-city-owners)

*Dream Home Properties is an independent real estate agent, not affiliated with Oberoi Realty. "Oberoi Sky City" is used only to describe where your flat is.*`,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((p) => p.featured);
}

export const blogCategories = Array.from(
  new Set(blogPosts.map((p) => p.category)),
);
