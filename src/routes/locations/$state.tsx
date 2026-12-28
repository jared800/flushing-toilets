import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { fitMetaDescription, META_FALLBACK } from "@/lib/meta-description";
import { PageHero } from "@/components/shared/page-hero";
import { GeoSearch } from "@/components/search/geo-search";
import { getState } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { FaqSection } from "@/components/shared/faq-section";
import { WhoRunsThis } from "@/components/shared/who-runs-this";
import { pageUpdated } from "@/data/page-dates";
import { redirectForCityHub } from "@/data/out-of-state-redirects";

const UTAH_LEAK_CHECKS = [
  {
    check: "Water meter",
    how: "Read the meter, use no water for two hours, then read it again.",
    meaning: "If the reading changed, you probably have a leak somewhere in the home.",
  },
  {
    check: "Toilet tank dye test",
    how: "Put a few drops of food coloring in the toilet tank and wait 10 minutes. Flush right away afterward so the tank does not stain.",
    meaning: "Color in the bowl means water is leaking from the tank into the bowl.",
  },
  {
    check: "Toilet flushes by itself",
    how: "Look at the flapper, the rubber seal that holds water in the tank until you flush.",
    meaning: "An old or worn flapper can make the toilet flush on its own or leak silently.",
  },
  {
    check: "Pipes and fittings",
    how: "Look at faucet gaskets and pipe fittings for water on the outside.",
    meaning: "Water on the outside points to a surface leak.",
  },
  {
    check: "Winter water bill",
    how: "Check your water use in a colder month, such as January or February.",
    meaning: "EPA says a family of four using more than 12,000 gallons per month could have serious leaks.",
  },
];

const UTAH_FAQS = [
  {
    question: "How can I tell if my toilet is leaking without seeing water?",
    answer:
      "The U.S. EPA suggests putting a few drops of food coloring in the toilet tank. If any color appears in the bowl after 10 minutes, the toilet is leaking. Flush immediately after the test to avoid staining the tank.",
  },
  {
    question: "How often should a toilet flapper be replaced?",
    answer:
      "The U.S. EPA says a toilet flapper should be checked periodically and replaced at least every five years. If you buy a replacement, bring the old flapper or a picture of it to make sure the new one fits.",
  },
];

/** Utah's official license lookup (Division of Professional Licensing). */
const UTAH_LICENSE_LOOKUP = "https://secure.utah.gov/llv/search/index.html";

export const Route = createFileRoute("/locations/$state")({
  loader: ({ params }) => {
    const state = getState(params.state);
    if (!state) throw notFound();
    return { state };
  },
  component: StatePage,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `Toilet plumbers in ${loaderData?.state.name ?? "your state"} — Flushing Toilets`,
      },
      {
        name: "description",
        content: loaderData
          ? fitMetaDescription(
              `Toilet plumbers in ${loaderData.state.name}.`,
              [loaderData.state.blurb],
              [META_FALLBACK],
            )
          : "",
      },
    ],
  }),
});

function StatePage() {
  const { state } = Route.useLoaderData();

  return (
    <SiteShell>
      <PageHero
        kicker={`Locations / ${state.abbr}`}
        title={`Toilet plumbers in ${state.name}`}
        description={state.blurb}
      >
        <GeoSearch className="max-w-2xl" />
      </PageHero>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <section
          aria-label="Short answer"
          className="mb-10 max-w-3xl rounded-xl border border-border bg-surface p-5 shadow-sm"
        >
          <h2 className="font-display text-lg font-semibold text-harbor">
            Short answer
          </h2>
          {state.slug === "utah" ? (
            <p className="mt-2 leading-relaxed text-fg">
              Send a free request from anywhere between Ogden and Utah County.
              A person reads it and passes it to an independent plumber who
              covers your ZIP when one is available. If nobody does, we tell you
              instead of leaving you waiting. We are not a plumbing company.
              Before you hire anyone, check their license with Utah&rsquo;s
              Division of Professional Licensing.
            </p>
          ) : (
            <p className="mt-2 leading-relaxed text-fg">
              You can send a free request from {state.name}. A person reads it
              and passes it on only if an independent plumber covers your ZIP.
              We are starting in Utah and do not have plumbers signed up
              everywhere in {state.name} yet, so if nobody covers your area we
              tell you. For many problems you can start with our free
              diagnostic and repair guides.
            </p>
          )}
          <p className="mt-3 text-sm">
            {state.slug === "utah" ? (
              <a
                href={UTAH_LICENSE_LOOKUP}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-stream hover:underline"
              >
                Utah license lookup (Division of Professional Licensing)
              </a>
            ) : (
              <span className="text-fg-muted">
                Before you hire any plumber, ask for their state license number
                and check it with the state licensing board.
              </span>
            )}
            {" · "}
            <Link to="/diagnostic" className="font-semibold text-stream hover:underline">
              Run the free diagnostic
            </Link>
          </p>
        </section>

        <h2 className="font-display text-2xl font-semibold text-harbor">
          Cities with local pages
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {state.cities
            .filter((city) => !redirectForCityHub(state.slug, city.slug))
            .map((city) => (
            <Link
              key={city.slug}
              to="/locations/$state/$city"
              params={{ state: state.slug, city: city.slug }}
              className="rounded-xl border border-border bg-surface p-4 shadow-sm transition-colors hover:border-stream/40"
            >
              <h3 className="font-display text-lg font-semibold text-harbor">
                {city.name}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-fg-muted">
                {city.blurb}
              </p>
              <p className="mt-3 text-xs font-semibold text-stream">
                View services in {city.name}
              </p>
            </Link>
          ))}
        </div>

        <h2 className="mt-12 font-display text-2xl font-semibold text-harbor">
          Popular services in {state.name}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to="/services/$service"
              params={{ service: s.slug }}
              className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-fg hover:bg-surface-muted"
            >
              {s.name}
            </Link>
          ))}
        </div>

        {state.slug === "utah" && (
          <>
            <section id="utah-toilet-leak-checks" className="mt-12 max-w-4xl">
              <h2 className="font-display text-2xl font-semibold text-harbor">
                Before you call a Utah toilet plumber: find out where the water is going
              </h2>
              <p className="mt-4 leading-relaxed text-fg">
                <strong>Short answer:</strong> Check your water meter before and after two hours
                with no water use, then test each toilet with a few drops of food coloring in the
                tank. These are two of the leak checks recommended by the U.S. Environmental
                Protection Agency (EPA). A worn toilet flapper is one of the most common household
                leaks.
              </p>
              <div className="mt-5 overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface">
                    <tr>
                      <th className="p-3 font-semibold text-harbor">Check</th>
                      <th className="p-3 font-semibold text-harbor">How to do it</th>
                      <th className="p-3 font-semibold text-harbor">What it tells you</th>
                    </tr>
                  </thead>
                  <tbody>
                    {UTAH_LEAK_CHECKS.map((row) => (
                      <tr key={row.check} className="border-t border-border align-top">
                        <th scope="row" className="p-3 font-semibold text-fg">{row.check}</th>
                        <td className="p-3 text-fg">{row.how}</td>
                        <td className="p-3 text-fg">{row.meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 leading-relaxed text-fg">
                If the dye test shows a leak, read{" "}
                <Link to="/guides/$slug" params={{ slug: "why-is-my-toilet-running" }} className="font-semibold text-stream hover:underline">
                  why a toilet keeps running
                </Link>
                . For water on the floor, see{" "}
                <Link to="/guides/$slug" params={{ slug: "toilet-leaking-at-base" }} className="font-semibold text-stream hover:underline">
                  a toilet leaking at the base
                </Link>
                . If the toilet is clogged instead, start with{" "}
                <Link to="/guides/$slug" params={{ slug: "how-to-unclog-a-toilet" }} className="font-semibold text-stream hover:underline">
                  how to unclog a toilet
                </Link>{" "}
                or{" "}
                <Link to="/guides/$slug" params={{ slug: "why-toilet-keeps-clogging" }} className="font-semibold text-stream hover:underline">
                  why a toilet keeps clogging
                </Link>
                .
              </p>
              <p className="mt-4 leading-relaxed text-fg">
                Tell the plumber which tests you ran and what you saw. If you are considering a
                new toilet, see{" "}
                <Link to="/guides/$slug" params={{ slug: "toilet-installation-cost" }} className="font-semibold text-stream hover:underline">
                  toilet installation cost
                </Link>
                .
              </p>
              <p className="mt-4 text-sm text-fg-muted">
                Source:{" "}
                <a href="https://www.epa.gov/watersense/fix-leak-week" target="_blank" rel="noopener noreferrer" className="text-stream hover:underline">
                  U.S. EPA WaterSense: Fix a Leak Week
                </a>{" "}
                (checked December 28, 2026).
              </p>
            </section>
            <div className="mt-10 max-w-4xl">
              <FaqSection title="Utah toilet leak questions" items={UTAH_FAQS} schemaId="locations-utah" />
            </div>
          </>
        )}

        <WhoRunsThis
          className="mt-12"
          updated={pageUpdated(`/locations/${state.slug}`)}
        />
      </div>
    </SiteShell>
  );
}
