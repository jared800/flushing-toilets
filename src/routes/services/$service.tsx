import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/shared/page-hero";
import { GeoSearch } from "@/components/search/geo-search";
import { LeadForm } from "@/components/leads/lead-form";
import { StickyMobileCta } from "@/components/shared/sticky-mobile-cta";
import { FaqSection } from "@/components/shared/faq-section";
import { getService } from "@/data/services";
import { STATES } from "@/data/locations";
import { serviceFaqs } from "@/data/faqs";
import { guidesForService } from "@/data/guides";
import { METRO_CONTENT } from "@/data/metro-content";

export const Route = createFileRoute("/services/$service")({
  loader: ({ params }) => {
    const service = getService(params.service);
    if (!service) throw notFound();
    return { service };
  },
  component: ServicePage,
  head: ({ loaderData }) => ({
    meta: [
      {
        title:
          loaderData?.service.metaTitle ??
          `${loaderData?.service.name ?? "Service"} — Flushing Toilets`,
      },
      {
        name: "description",
        content: loaderData?.service.seoBlurb ?? "",
      },
    ],
  }),
});

const INSTALL_MEASURE_ROWS = [
  [
    "Rough-in",
    "From the floor flange bolts to the wall behind the toilet",
    "Portland Water Bureau says the average rough-in is 12 inches in most homes"
  ],
  [
    "Footprint",
    "The area covered by the bottom of the toilet on the floor",
    "If the new toilet covers a smaller area, you may need to patch the floor or replace tiles"
  ],
  [
    "Bowl height",
    "From the floor to the top rim of the bowl, without the seat",
    "Typical American toilets are about 15 inches high; comfort models are about 18 inches"
  ],
  [
    "Water use",
    "The gallons per flush listed for the model",
    "Federal law limits toilets sold today to 1.6 gallons per flush or less; 1.28-gallon models are widely available"
  ],
  [
    "Existing tank parts",
    "Whether the old toilet leaks within the tank or around the overflow tube",
    "A silent leak may come from the flapper or a water level that is too high, and may be repairable"
  ]
];

const INSTALL_MEASURE_FAQS = [
  {
    "question": "How do I measure my toilet's rough-in?",
    "answer": "Measure from the bolts that anchor the toilet to the floor to the wall behind the toilet. Portland Water Bureau says the average rough-in is 12 inches in most homes. Compare your measurement with the new toilet's specifications before buying."
  },
  {
    "question": "Will a new toilet cover the same area of the floor?",
    "answer": "Not always. Portland Water Bureau notes that if the replacement toilet has a smaller footprint, you might need to patch the floor or replace some tiles."
  },
  {
    "question": "How tall is a standard toilet compared with a comfort toilet?",
    "answer": "Portland Water Bureau says a typical American toilet bowl is about 15 inches from the floor to the rim, not including the seat. Comfort models are about 18 inches to the rim."
  }
];

const LEAK_TEST_ROWS = [
  [
    "Food coloring test",
    "Put a few drops of food coloring in the toilet tank. If color shows up in the bowl after 10 minutes, the toilet is leaking. Flush right after the test so the dye does not stain the tank."
  ],
  [
    "Water meter test",
    "Read your water meter before and after a two-hour period when no water is being used. If the reading changes at all, you probably have a leak somewhere."
  ],
  [
    "Winter water use",
    "In a colder month such as January or February, a family of four using more than 12,000 gallons a month could have serious leaks."
  ],
  [
    "Worn flapper",
    "The rubber flapper that holds water in the tank wears out. EPA says to check it periodically and replace it at least every five years; a worn flapper can make a toilet flush on its own or silently leak thousands of gallons a year."
  ],
  [
    "Buying a new flapper",
    "Bring the old flapper, or a photo of it, to the store. Note its width and whether it has a foam float that may also need replacing."
  ]
];

const LEAK_TEST_FAQS = [
  {
    "question": "How do I test my toilet for a leak with food coloring?",
    "answer": "EPA WaterSense says to put a few drops of food coloring in the toilet tank and wait 10 minutes. If any color shows up in the bowl, the toilet is leaking. Flush right after the test to avoid staining the tank."
  },
  {
    "question": "How often should a toilet flapper be replaced?",
    "answer": "EPA WaterSense says the rubber flapper should be checked periodically and replaced at least every five years to keep a good seal."
  },
  {
    "question": "Can a leaking toilet flush on its own?",
    "answer": "Yes. EPA WaterSense says an old or worn flapper can cause a toilet to flush on its own or silently leak thousands of gallons of water a year."
  }
];

const REPLACEMENT_ROWS = [
  [
    "Rough-in",
    "Most toilets bolt to the floor 12 inches from the wall, not counting the baseboard. Other rough-in sizes exist, so check yours before buying."
  ],
  [
    "Round-front bowl",
    "A more compact bowl that fits smaller bathrooms and powder rooms."
  ],
  [
    "Elongated bowl",
    "Extends farther out, with extra room in front for added comfort. Compact elongated models have this shape but fit in the same space as a round-front toilet."
  ],
  [
    "One-piece",
    "The tank and bowl are joined in a single unit, with no crevice between them to collect dirt."
  ],
  [
    "Two-piece",
    "A separate tank and bowl are bolted together during installation."
  ],
  [
    "Height",
    "American Standard describes a traditional rim height of about 15 inches, plus ½ to 1 inch for the seat. Its chair-height toilets have a 16½-inch rim."
  ],
  [
    "Water use and flushing",
    "EPA WaterSense toilets use 1.28 gallons per flush or less, at least 20% less than the 1.6-gallon federal standard, and are independently certified for performance."
  ]
];

const REPLACEMENT_FAQS = [
  {
    "question": "Is a round or elongated toilet better for a small bathroom?",
    "answer": "American Standard says round-front toilets are more compact and suit smaller bathrooms and powder rooms. Elongated toilets offer more room in front, and compact elongated models fit in the same space as a round-front toilet."
  },
  {
    "question": "What is the difference between standard and chair-height toilets?",
    "answer": "American Standard says a traditional toilet bowl rim is about 15 inches from the floor, with the seat adding another ½ to 1 inch. Its Right Height or Chair Height toilets have a rim 16½ inches from the floor."
  },
  {
    "question": "Do water-saving toilets flush worse than older toilets?",
    "answer": "EPA says some earlier low-flow toilets from the 1990s had performance problems. WaterSense labeled tank toilets are independently certified to meet the same performance requirements as standard toilets, including tests for clearing waste, cleaning the bowl and transporting waste through the drain line."
  }
];

function ServicePage() {
  const { service } = Route.useLoaderData();
  const faqs = [...(service.faqs ?? serviceFaqs(service)), ...(service.slug === "toilet-install" ? INSTALL_MEASURE_FAQS : []), ...(service.slug === "toilet-leak" ? LEAK_TEST_FAQS : []), ...(service.slug === "toilet-replacement" ? REPLACEMENT_FAQS : [])];
  const guides = guidesForService(service.slug);
  const localPages = METRO_CONTENT.filter(
    (m) => m.stateSlug === "utah" && m.services[service.slug],
  ).map(
    (m) => {
      const state = STATES.find((st) => st.slug === m.stateSlug);
      const city = state?.cities.find((c) => c.slug === m.citySlug);
      return {
        stateSlug: m.stateSlug,
        citySlug: m.citySlug,
        label: `${city?.name ?? m.citySlug}, ${state?.abbr ?? ""}`,
      };
    },
  );
  const isEmergency =
    service.urgency === "critical" || service.slug === "emergency-plumber";

  return (
    <SiteShell>
      <PageHero
        kicker="Service"
        title={service.name}
        description={service.summary}
      >
        <GeoSearch defaultService={service.slug} className="max-w-2xl" />
      </PageHero>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          {service.answer && (
            <section
              aria-label="Short answer"
              className="rounded-xl border border-border bg-surface p-5 shadow-sm"
            >
              <h2 className="font-display text-lg font-semibold text-harbor">
                Short answer
              </h2>
              <p className="mt-2 leading-relaxed text-fg">{service.answer}</p>
            </section>
          )}
          {service.sections?.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-harbor">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="text-base leading-relaxed text-fg-muted"
                >
                  {p}
                </p>
              ))}
              {section.steps && (
                <ol className="list-decimal space-y-2 pl-5 text-base leading-relaxed text-fg-muted">
                  {section.steps.map((st) => (
                    <li key={st.slice(0, 30)}>{st}</li>
                  ))}
                </ol>
              )}
            </section>
          ))}
          {service.slug === "toilet-leak" && (
            <section id="toilet-leak-dye-test" className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-harbor">
                Is your toilet leaking silently? EPA's 10-minute dye test and other checks
              </h2>
              <p className="text-base leading-relaxed text-fg">
                <strong>Short answer:</strong> Put a few drops of food coloring in the tank and wait
                10 minutes. If color shows up in the bowl, water is leaking past the flapper. EPA
                WaterSense says household leaks can waste more than 9,300 gallons a year in an
                average home, and worn toilet flappers are one of the most common causes.
              </p>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface">
                    <tr>
                      <th className="p-3 font-semibold text-harbor">Check</th>
                      <th className="p-3 font-semibold text-harbor">What EPA WaterSense says</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LEAK_TEST_ROWS.map((row) => (
                      <tr key={row[0]} className="border-t border-border align-top">
                        <th scope="row" className="p-3 font-semibold text-fg">{row[0]}</th>
                        <td className="p-3">{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-base leading-relaxed text-fg">
                A silent tank leak wastes water but does not usually damage floors. Water on the floor
                around the base or dripping from the supply line is different: shut off the valve behind
                the toilet and get it looked at soon.
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
                {[
                  { slug: "toilet-leaking-from-tank", label: "Toilet leaking from the tank" },
                  { slug: "toilet-leaking-at-base", label: "Toilet leaking at the base" },
                  { slug: "why-is-my-toilet-running", label: "Why a toilet keeps running" },
                  { slug: "running-toilet-cost", label: "What a running toilet costs" },
                ].map((g) => (
                  <li key={g.slug}>
                    <Link to="/guides/$slug" params={{ slug: g.slug }} className="font-semibold text-stream hover:underline">
                      {g.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/services/$service" params={{ service: "running-toilet" }} className="font-semibold text-stream hover:underline">
                    Get help with a running toilet
                  </Link>
                </li>
              </ul>
              <p className="text-sm text-fg-muted">
                Source:{" "}
                <a href="https://www.epa.gov/watersense/fix-leak-week" target="_blank" rel="noopener noreferrer" className="text-stream hover:underline">
                  EPA WaterSense: Fix a Leak Week
                </a>{" "}
                (checked January 1, 2027).
              </p>
            </section>
          )}
          {service.slug === "toilet-replacement" && (
            <section id="choosing-replacement-toilet" className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-harbor">
                How do you choose a replacement toilet that fits your bathroom?
              </h2>
              <p className="text-base leading-relaxed text-fg">
                <strong>Short answer:</strong> Check the rough-in, the distance from the wall to the
                bolts that hold the toilet to the floor, before you buy. American Standard says most
                toilets use a 12-inch rough-in. Then choose the bowl shape, height and water use that
                suit your bathroom and the people who use it.
              </p>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface">
                    <tr>
                      <th className="p-3 font-semibold text-harbor">Feature</th>
                      <th className="p-3 font-semibold text-harbor">What to compare</th>
                    </tr>
                  </thead>
                  <tbody>
                    {REPLACEMENT_ROWS.map((row) => (
                      <tr key={row[0]} className="border-t border-border align-top">
                        <th scope="row" className="p-3 font-semibold text-fg">{row[0]}</th>
                        <td className="p-3">{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-base leading-relaxed text-fg">
                EPA notes that some utilities offer rebates or vouchers for WaterSense labeled toilets,
                so check with your water provider before buying. A leaking toilet does not always need
                to be replaced; EPA says most toilet leaks come from old or worn flappers.
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
                {[
                  { slug: "when-to-replace-vs-repair", label: "Repair or replace your toilet?" },
                  { slug: "toilet-installation-cost", label: "Toilet installation cost" },
                  { slug: "toilet-leaking-at-base", label: "Toilet leaking at the base" },
                  { slug: "why-toilet-keeps-clogging", label: "Why a toilet keeps clogging" },
                ].map((g) => (
                  <li key={g.slug}>
                    <Link to="/guides/$slug" params={{ slug: g.slug }} className="font-semibold text-stream hover:underline">
                      {g.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/services/$service" params={{ service: "toilet-install" }} className="font-semibold text-stream hover:underline">
                    Get help with toilet installation
                  </Link>
                </li>
              </ul>
              <p className="text-sm text-fg-muted">
                Sources:{" "}
                <a href="https://www.americanstandard-us.com/blogs/how-to/how-to-choose-a-toilet" target="_blank" rel="noopener noreferrer" className="text-stream hover:underline">
                  American Standard: How To Choose A Toilet
                </a>
                {"; "}
                <a href="https://www.epa.gov/watersense/residential-toilets" target="_blank" rel="noopener noreferrer" className="text-stream hover:underline">
                  EPA WaterSense: Residential Toilets
                </a>{" "}
                (checked January 2, 2027).
              </p>
            </section>
          )}
          {service.slug === "toilet-install" && (
            <section id="toilet-install-measurements" className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-harbor">
                What should you measure before installing a new toilet?
              </h2>
              <p className="text-base leading-relaxed text-fg">
                <strong>Short answer:</strong> Measure the rough-in, check the footprint and decide
                on a bowl height before you buy a replacement toilet. Portland Water Bureau says
                the average rough-in is 12 inches in most homes, but you should measure your own
                and compare it with the toilet you plan to buy.
              </p>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface">
                    <tr>
                      <th className="p-3 font-semibold text-harbor">What to check</th>
                      <th className="p-3 font-semibold text-harbor">How to check it</th>
                      <th className="p-3 font-semibold text-harbor">What to know</th>
                    </tr>
                  </thead>
                  <tbody>
                    {INSTALL_MEASURE_ROWS.map((row) => (
                      <tr key={row[0]} className="border-t border-border align-top">
                        <th scope="row" className="p-3 font-semibold text-fg">{row[0]}</th>
                        <td className="p-3">{row[1]}</td>
                        <td className="p-3">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
                {[
                  { slug: "toilet-installation-cost", label: "Toilet installation costs" },
                  { slug: "when-to-replace-vs-repair", label: "When to replace or repair a toilet" },
                  { slug: "toilet-leaking-at-base", label: "Why a toilet leaks at the base" },
                  { slug: "running-toilet-cost", label: "What a running toilet costs" },
                ].map((g) => (
                  <li key={g.slug}>
                    <Link to="/guides/$slug" params={{ slug: g.slug }} className="font-semibold text-stream hover:underline">
                      {g.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/services/$service" params={{ service: "toilet-replacement" }} className="font-semibold text-stream hover:underline">
                    Get help replacing a toilet
                  </Link>
                </li>
              </ul>
              <p className="text-sm text-fg-muted">
                Source:{" "}
                <a href="https://www.portland.gov/water/water-efficiency-programs/fixatoiletleak" target="_blank" rel="noopener noreferrer" className="text-stream hover:underline">
                  Portland Water Bureau: How to find and fix a toilet leak
                </a>{" "}
                (checked December 30, 2026).
              </p>
            </section>
          )}
          <section>
            <h2 className="font-display text-2xl font-semibold text-harbor">
              Common signs
            </h2>
            <ul className="mt-3 space-y-2">
              {service.symptoms.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-fg-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold text-harbor">
              What a plumber typically does
            </h2>
            <ul className="mt-3 space-y-2">
              {service.whatWeDo.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-fg-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <FaqSection
            title={`FAQ · ${service.name}`}
            items={faqs}
            schemaId={`service-${service.slug}`}
          />
          {guides.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold text-harbor">
                Guides for this problem
              </h2>
              <ul className="mt-3 space-y-2">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      to="/guides/$slug"
                      params={{ slug: g.slug }}
                      className="text-sm font-medium text-stream hover:underline"
                    >
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {localPages.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold text-harbor">
                {service.name} by city
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {localPages.map((lp) => (
                  <Link
                    key={`${lp.stateSlug}/${lp.citySlug}`}
                    to="/locations/$state/$city/$service"
                    params={{
                      state: lp.stateSlug,
                      city: lp.citySlug,
                      service: service.slug,
                    }}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-harbor hover:bg-surface-muted"
                  >
                    {lp.label}
                  </Link>
                ))}
              </div>
            </section>
          )}
          {service.sources?.length ? (
            <section aria-label="Sources">
              <h2 className="font-display text-lg font-semibold text-harbor">
                Sources
              </h2>
              <ul className="mt-2 space-y-1 text-sm">
                {service.sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stream hover:underline"
                    >
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-fg-subtle">
                National ranges. Prices in your area may differ; ask for the
                rate and call-out fee before anyone drives out.
              </p>
            </section>
          ) : null}
          <section>
            <h2 className="font-display text-2xl font-semibold text-harbor">
              Find this service by state
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {STATES.map((state) => (
                <Link
                  key={state.slug}
                  to="/locations/$state"
                  params={{ state: state.slug }}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-harbor hover:bg-surface-muted"
                >
                  {state.name}
                </Link>
              ))}
            </div>
          </section>
        </div>
        <div>
          <LeadForm
            variant={isEmergency ? "emergency" : "full"}
            defaults={{
              serviceSlug: service.slug,
              sourcePath: `/services/${service.slug}`,
              urgency: isEmergency ? "emergency" : "today",
            }}
            title={`Get help: ${service.name.toLowerCase()}`}
          />
        </div>
      </div>
      <StickyMobileCta />
      <div className="h-16 sm:hidden" />
    </SiteShell>
  );
}
