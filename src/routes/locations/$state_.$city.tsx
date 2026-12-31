import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { fitMetaDescription, META_FALLBACK, nearbyMetaLine } from "@/lib/meta-description";
import { PageHero } from "@/components/shared/page-hero";
import { LeadForm } from "@/components/leads/lead-form";
import { PartnerCard } from "@/components/partners/partner-card";
import { StickyMobileCta } from "@/components/shared/sticky-mobile-cta";
import { CityTrustBlock } from "@/components/shared/city-trust";
import { FaqSection } from "@/components/shared/faq-section";
import { getCity, nearbyCities } from "@/data/locations";
import { partnersForCity } from "@/data/partners";
import { SERVICES } from "@/data/services";
import { cityFaqs } from "@/data/faqs";
import { getMetroContent, hasUniqueLocalContent } from "@/data/metro-content";
import { WhoRunsThis } from "@/components/shared/who-runs-this";
import { pageUpdated } from "@/data/page-dates";
import {
  redirectForCityHub,
  redirectForCityService,
} from "@/data/out-of-state-redirects";

const UTAH_LICENSE_LOOKUP = "https://secure.utah.gov/llv/search/index.html";

export const Route = createFileRoute("/locations/$state_/$city")({
  loader: ({ params }) => {
    const dest = redirectForCityHub(params.state, params.city);
    if (dest) {
      throw redirect({ to: dest, statusCode: 301 });
    }
    const match = getCity(params.state, params.city);
    if (!match) throw notFound();
    const partners = partnersForCity(match.state.slug, match.city.slug);
    const metro = getMetroContent(match.state.slug, match.city.slug);
    return { ...match, partners, metro };
  },
  component: CityPage,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `Toilet plumbers in ${loaderData?.city.name ?? "your city"}, ${loaderData?.state.abbr ?? ""} — Flushing Toilets`,
      },
      {
        name: "description",
        content: loaderData
          ? fitMetaDescription(
              `Toilet plumbers in ${loaderData.city.name}, ${loaderData.state.abbr}.`,
              [loaderData.metro?.heroExtra, loaderData.city.blurb],
              [nearbyMetaLine(loaderData.metro?.neighborhoods), META_FALLBACK],
            )
          : "",
      },
      // Template-filled cities measured ~69% identical to each other
      // (2026-10-09 audit). Keep them usable for visitors but out of the
      // index until they get real local copy in METRO_CONTENT.
      ...(loaderData &&
      !hasUniqueLocalContent(loaderData.state.slug, loaderData.city.slug)
        ? [{ name: "robots", content: "noindex, follow" }]
        : []),
    ],
  }),
});

const SLC_WEAK_FLUSH_ROWS = [
  [
    "Mineral buildup",
    "Calcium, lime, rust and other debris can block the holes under the bowl rim and the jet hole",
    "Tell the plumber whether the flush became weaker over time"
  ],
  [
    "Low tank water",
    "Fluidmaster says a level more than 1 inch below the top of the overflow pipe may not give a good flush",
    "Check the water level in the tank and note how low it is"
  ],
  [
    "Flapper closes too soon",
    "If the flapper closes too quickly, not enough water leaves the tank to finish the flush",
    "Lift the tank lid before a flush and watch whether the flapper drops right away"
  ],
  [
    "Flapper chain",
    "Fluidmaster says most toilets need only about half an inch of slack in the chain",
    "Note whether the chain looks very loose or tight"
  ],
  [
    "Adjustable flapper setting",
    "On adjustable models, the setting controls how long the flapper stays open",
    "Look for numbers on top of the rubber flapper and record the current setting"
  ]
];

const SLC_WEAK_FLUSH_FAQS = [
  {
    "question": "Why does my toilet flush weakly even when it is not clogged?",
    "answer": "Fluidmaster lists mineral buildup in the rim and jet holes, low water in the tank, and a flapper that closes too soon as causes of a weak or incomplete flush."
  },
  {
    "question": "How much slack should a toilet flapper chain have?",
    "answer": "Fluidmaster says most toilet flapper chains need only about half an inch of slack."
  },
  {
    "question": "Should I put bleach tablets in my toilet tank?",
    "answer": "Fluidmaster says not to use drop-in tank cleaners containing bleach or chlorine. It warns that they can damage tank components, may cause flooding, and will void the warranty on Fluidmaster products."
  }
];

function CityPage() {
  const { state, city, partners, metro } = Route.useLoaderData();
  const description = metro
    ? `${city.blurb} ${metro.heroExtra}`
    : city.blurb;
  const faqs = [...cityFaqs(city.name, state.abbr), ...(metro?.localFaqs ?? []), ...(state.slug === "utah" && city.slug === "salt-lake-city" ? SLC_WEAK_FLUSH_FAQS : [])];
  // Only link to cities whose pages are indexable (have unique local copy).
  const nearby = nearbyCities(state.slug, city.slug).filter((c) =>
    hasUniqueLocalContent(state.slug, c.slug),
  );

  return (
    <SiteShell>
      <PageHero
        kicker={`${state.name} / ${city.name}`}
        title={`Toilet plumbers in ${city.name}, ${state.abbr}`}
        description={description}
      >
        {metro && (
          <p className="max-w-2xl text-sm font-medium text-stream">
            {metro.trustLine}
          </p>
        )}
      </PageHero>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          {state.slug === "utah" && metro && (
            <section
              aria-label="Short answer"
              className="rounded-xl border border-border bg-surface p-5 shadow-sm"
            >
              <h2 className="font-display text-lg font-semibold text-harbor">
                Short answer
              </h2>
              <p className="mt-2 leading-relaxed text-fg">
                Need a plumber for a toilet in {city.name}? Send a free request
                with your ZIP. A person reads it and passes it to an independent
                plumber who covers your area when one is available. If nobody
                does, we tell you. We are a referral service, not a plumbing
                company. Many toilet problems are a cheap part you can fix
                yourself, so the free diagnostic is a good first step.
              </p>
              <p className="mt-3 text-sm">
                <Link to="/diagnostic" className="font-semibold text-stream hover:underline">
                  Run the free diagnostic
                </Link>
                {" · "}
                <a
                  href={UTAH_LICENSE_LOOKUP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-stream hover:underline"
                >
                  Check a Utah plumbing license
                </a>
              </p>
            </section>
          )}
          {metro && (
            <section className="rounded-xl border border-stream/25 bg-stream-soft/40 p-5">
              <h2 className="font-display text-xl font-semibold text-harbor">
                Local factors in {city.name}
              </h2>
              <ul className="mt-3 space-y-2">
                {metro.localFactors.map((f) => (
                  <li key={f} className="text-sm text-fg-muted">
                    · {f}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-fg-subtle">
                Neighborhoods include
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {metro.neighborhoods.map((n) => (
                  <span
                    key={n}
                    className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </section>
          )}

          {metro?.localGuide && (
            <section
              id={metro.localGuide.id}
              className="rounded-xl border border-border bg-surface p-5 shadow-sm"
            >
              <h2 className="font-display text-xl font-semibold text-harbor">
                {metro.localGuide.heading}
              </h2>
              {metro.localGuide.paragraphs.map((para) => (
                <p key={para.slice(0, 40)} className="mt-3 leading-relaxed text-fg">
                  {para}
                </p>
              ))}
              {metro.localGuide.table && (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr>
                        {metro.localGuide.table.head.map((h) => (
                          <th key={h} className="border-b border-border py-2 pr-3 font-semibold text-harbor">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {metro.localGuide.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i} className="border-b border-border py-2 pr-3 align-top text-fg-muted">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {metro.localGuide.links && metro.localGuide.links.length > 0 && (
                <p className="mt-4 text-sm">
                  {metro.localGuide.links.map((l, i) => (
                    <span key={l.guideSlug}>
                      {i > 0 && " · "}
                      <Link
                        to="/guides/$slug"
                        params={{ slug: l.guideSlug }}
                        className="font-semibold text-stream hover:underline"
                      >
                        {l.label}
                      </Link>
                    </span>
                  ))}
                </p>
              )}
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-fg-subtle">
                Sources
              </p>
              <ul className="mt-2 space-y-1">
                {metro.localGuide.sources.map((s) => (
                  <li key={s.url} className="text-xs text-fg-muted">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {metro?.localGuide2 && (
            <section
              id={metro.localGuide2.id}
              className="rounded-xl border border-border bg-surface p-5 shadow-sm"
            >
              <h2 className="font-display text-xl font-semibold text-harbor">
                {metro.localGuide2.heading}
              </h2>
              {metro.localGuide2.paragraphs.map((para) => (
                <p key={para.slice(0, 40)} className="mt-3 leading-relaxed text-fg">
                  {para}
                </p>
              ))}
              {metro.localGuide2.table && (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr>
                        {metro.localGuide2.table.head.map((h) => (
                          <th key={h} className="border-b border-border py-2 pr-3 font-semibold text-harbor">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {metro.localGuide2.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i} className="border-b border-border py-2 pr-3 align-top text-fg-muted">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {metro.localGuide2.links && metro.localGuide2.links.length > 0 && (
                <p className="mt-4 text-sm">
                  {metro.localGuide2.links.map((l, i) => (
                    <span key={l.guideSlug}>
                      {i > 0 && " · "}
                      <Link
                        to="/guides/$slug"
                        params={{ slug: l.guideSlug }}
                        className="font-semibold text-stream hover:underline"
                      >
                        {l.label}
                      </Link>
                    </span>
                  ))}
                </p>
              )}
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-fg-subtle">
                Sources
              </p>
              <ul className="mt-2 space-y-1">
                {metro.localGuide2.sources.map((s) => (
                  <li key={s.url} className="text-xs text-fg-muted">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {state.slug === "utah" && city.slug === "salt-lake-city" && (
            <section
              id="salt-lake-city-weak-flush"
              className="rounded-xl border border-border bg-surface p-5 shadow-sm"
            >
              <h2 className="font-display text-xl font-semibold text-harbor">
                Toilet flushing weakly? What to check before calling a Salt Lake City plumber
              </h2>
              <p className="mt-3 leading-relaxed text-fg">
                <strong>Short answer:</strong> A weak flush is not always a clog. Fluidmaster says
                mineral buildup, a low tank water level or a flapper that closes too soon can all
                cause an incomplete flush. Checking these points first helps you describe the
                problem to the plumber.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr>
                      <th className="border-b border-border py-2 pr-3 font-semibold text-harbor">Possible cause</th>
                      <th className="border-b border-border py-2 pr-3 font-semibold text-harbor">What Fluidmaster explains</th>
                      <th className="border-b border-border py-2 pr-3 font-semibold text-harbor">What to check or note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SLC_WEAK_FLUSH_ROWS.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i} className="border-b border-border py-2 pr-3 align-top text-fg-muted">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 leading-relaxed text-fg">
                Fluidmaster also warns against putting bleach or chlorine cleaners directly in the
                tank, because they can damage tank parts. If the toilet still flushes poorly, or if
                other drains back up too, stop and get professional help.
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {[
                  { href: "/guides/toilet-wont-flush", label: "Toilet won't flush" },
                  { href: "/guides/toilet-tank-not-filling", label: "Toilet tank not filling" },
                  { href: "/guides/how-to-unclog-a-toilet", label: "How to unclog a toilet" },
                  { href: "/guides/when-to-replace-vs-repair", label: "When to replace or repair a toilet" },
                  { href: "/locations/utah/salt-lake-city/clogged-toilet", label: "Clogged toilet help in Salt Lake City" },
                ].map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="font-semibold text-stream hover:underline">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-fg-muted">
                Source:{" "}
                <a
                  href="https://fluidmaster.com/toilet-problems/weak-toilet-flush/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Fluidmaster: How to Fix a Weak or Incomplete Toilet Flush
                </a>{" "}
                (checked December 31, 2026). The right-hand column lists our suggested checks.
              </p>
            </section>
          )}

          {/* City pages are the only pages earning impressions, and until
              2026-08-11 none of them linked to the diagnostic. */}
          <Link
            to="/diagnostic"
            className="block rounded-xl border border-stream/30 bg-stream-soft/30 p-4 transition hover:border-stream/60"
          >
            <span className="block font-display text-lg font-semibold text-harbor">
              Not sure what&rsquo;s wrong yet?
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-fg-muted">
              Answer two or three questions and we&rsquo;ll tell you what&rsquo;s
              causing it, whether it&rsquo;s a fix you can do yourself, and when
              it&rsquo;s worth calling someone in {city.name}. Free, no email.
            </span>
          </Link>

          <section>
            <h2 className="font-display text-2xl font-semibold text-harbor">
              Services in {city.name}
            </h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {SERVICES.map((s) => {
                const metroSvc = metro?.services[s.slug];
                const chipClass =
                  "rounded-lg border border-border bg-surface px-3 py-3 text-sm font-semibold text-harbor shadow-sm hover:border-stream/40";
                const chipBody = (
                  <>
                    {s.name}
                    <span className="mt-1 block text-xs font-normal text-fg-muted">
                      {metroSvc?.headline ?? s.seoBlurb}
                    </span>
                  </>
                );
                // Out-of-state city x service pages 301 to /services/{slug}
                // (out-of-state-redirects.ts). Link straight to the target
                // so this page never links to a redirect.
                if (redirectForCityService(state.slug, city.slug, s.slug)) {
                  return (
                    <Link
                      key={s.slug}
                      to="/services/$service"
                      params={{ service: s.slug }}
                      className={chipClass}
                    >
                      {chipBody}
                    </Link>
                  );
                }
                return (
                  <Link
                    key={s.slug}
                    to="/locations/$state/$city/$service"
                    params={{
                      state: state.slug,
                      city: city.slug,
                      service: s.slug,
                    }}
                    className={chipClass}
                  >
                    {chipBody}
                  </Link>
                );
              })}
            </div>
          </section>

          <CityTrustBlock
            stateSlug={state.slug}
            citySlug={city.slug}
            cityName={city.name}
          />

          {/* Empty "Partner plumbers" block removed 2026-10-22: no plumber has
              signed. It renders again only for real entries in partners.ts. */}
          {partners.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold text-harbor">
                Plumbers who take requests here
              </h2>
              <p className="mt-1 text-sm text-fg-muted">
                Independent plumbers who have agreed to take requests here.
              </p>
              <div className="mt-4 space-y-3">
                {partners.map((p) => (
                  <PartnerCard key={p.id} partner={p} />
                ))}
              </div>
            </section>
          )}

          <FaqSection
            title={`FAQ · ${city.name}`}
            items={faqs}
            schemaId={`city-${state.slug}-${city.slug}`}
          />

          <WhoRunsThis
            updated={pageUpdated(`/locations/${state.slug}/${city.slug}`)}
          />

          {nearby.length > 0 && (
            <section className="rounded-xl border border-border bg-bg-elevated p-5">
              <h2 className="font-display text-lg font-semibold text-harbor">
                Nearby cities
              </h2>
              <p className="mt-1 text-sm text-fg-muted">
                Toilet plumber requests near {city.name}:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {nearby.map((c) => (
                  <Link
                    key={c.slug}
                    to="/locations/$state/$city"
                    params={{ state: state.slug, city: c.slug }}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 text-sm font-semibold text-stream hover:underline"
                  >
                    Toilet plumbers in {c.name}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-xl border border-border bg-bg-elevated p-5">
            <h2 className="font-display text-lg font-semibold text-harbor">
              Nearby ZIPs
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {city.zips.map((z) => (
                <span
                  key={z}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-fg-muted"
                >
                  {z}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <LeadForm
            variant="emergency"
            defaults={{
              stateSlug: state.slug,
              citySlug: city.slug,
              cityLabel: `${city.name}, ${state.abbr}`,
              zip: city.zips[0],
              sourcePath: `/locations/${state.slug}/${city.slug}`,
              urgency: "emergency",
            }}
            title={`Get help in ${city.name}`}
            subtitle="Emergency starts with ZIP + phone. Expand for full details."
          />
        </div>
      </div>
      <StickyMobileCta />
      <div className="h-16 sm:hidden" />
    </SiteShell>
  );
}
