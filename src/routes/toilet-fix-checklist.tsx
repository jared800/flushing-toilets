import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/shared/page-hero";

/**
 * Lead magnet for the checklist email signup (Brevo list 22, automation 6).
 * Noindex: it is delivered by email, and every line comes from the site's own guides.
 * site-checklist-enforcer 2026-11-27.
 */
export const Route = createFileRoute("/toilet-fix-checklist")({
  component: ChecklistPage,
  head: () => ({
    meta: [
      { title: "Toilet Fix Checklist — Flushing Toilets" },
      {
        name: "description",
        content:
          "A one-page toilet fix checklist: the shut-off valve check, the dye test for a running toilet, how to plunge properly, and when to stop and call a plumber.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
});

const SECTIONS: { heading: string; items: string[] }[] = [
  {
    heading: "1. Before you touch anything",
    items: [
      "Find the shut-off valve behind the toilet and check that it turns. Everything else depends on it closing.",
      "If it won't turn, or starts dripping once you move it, stop there. A forced valve can snap or keep weeping. That is the time to call a plumber.",
      "Take the tank lid off and set it somewhere safe. Lids crack easily.",
    ],
  },
  {
    heading: "2. Toilet keeps running: the 15-minute dye test",
    items: [
      "Put a few drops of food coloring in the tank and don't flush for 15 minutes.",
      "Color in the bowl: water is leaking past the flapper. Replace the flapper, and take the old one to the store; two-inch and three-inch flappers look almost the same.",
      "No color, but still hissing or refilling: the fill valve is not shutting off.",
      "Water running into the open tube in the middle of the tank: the level is set too high. Lower the shut-off until the water stops about an inch below the top of that tube.",
      "After any fix, run the dye test again to confirm.",
    ],
  },
  {
    heading: "3. Toilet won't go down",
    items: [
      "Don't flush again. A second flush sends more water into a bowl that has nowhere to put it.",
      "Use a flange plunger, not a flat cup plunger. There should be enough water to cover the cup.",
      "Push down slowly the first time to push the air out, then pump firmly 10 to 15 times without breaking the seal. Repeat the cycle two or three times.",
      "Don't use chemical drain cleaner in a toilet.",
      "If plunging fails twice, a closet auger is the right next tool. A bare drain snake can scratch or crack the bowl.",
    ],
  },
  {
    heading: "4. Water around the base",
    items: [
      "Dry everything and lay paper towel around the base. See where it gets wet first before you fix anything.",
      "The usual sources: a failed wax ring, loose closet bolts, a leaking supply line or tank bolts dripping down the outside, or condensation.",
    ],
  },
  {
    heading: "5. Stop and call a plumber when",
    items: [
      "The shut-off valve won't close or starts leaking.",
      "The tub or shower fills when you flush, floor drains gurgle, or more than one drain backs up. That points at the main sewer line: stop using water.",
      "Plunging and a closet auger haven't cleared it.",
    ],
  },
];

function ChecklistPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Free checklist"
        title="Toilet fix checklist"
        description="The quick tests that tell you which part is failing, and when to stop and call a plumber. Every line comes from our guides."
      />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
        {SECTIONS.map((s) => (
          <section key={s.heading} className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-harbor">
              {s.heading}
            </h2>
            <ul className="space-y-2">
              {s.items.map((item) => (
                <li
                  key={item.slice(0, 30)}
                  className="flex gap-3 text-base leading-relaxed text-fg-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 rounded border border-harbor"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-fg-muted">
          <p>
            Want the full walk-through?{" "}
            <Link
              to="/guides/$slug"
              params={{ slug: "why-is-my-toilet-running" }}
              className="font-semibold text-stream hover:underline"
            >
              Why your toilet keeps running
            </Link>{" "}
            ·{" "}
            <Link
              to="/guides/$slug"
              params={{ slug: "how-to-unclog-a-toilet" }}
              className="font-semibold text-stream hover:underline"
            >
              How to unclog a toilet
            </Link>
          </p>
          <p className="mt-2">
            Need someone to fix it?{" "}
            <Link to="/get-help" className="font-semibold text-stream hover:underline">
              Ask for a free plumber referral
            </Link>
            .
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
