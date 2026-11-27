import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/shared/page-hero";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy — Flushing Toilets" },
      {
        name: "description",
        content:
          "How Flushing Toilets collects, uses, and deletes the details you send with a plumber referral request. Your information is never sold.",
      },
    ],
  }),
});

function PrivacyPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Legal"
        title="Privacy policy"
        description="How Flushing Toilets handles the details you send us."
      />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-10 text-sm leading-relaxed text-fg-muted sm:px-6">
        <p>
          When you submit a request we collect your name, phone number, ZIP
          code, a description of the problem, and any photo you choose to
          attach. We use it for one purpose: passing your request to an
          independent plumber who covers your area, if one is available.
        </p>
        <p>
          That information is stored in our database and is sent by email to
          Flushing Toilets and to the plumber or plumbers we match you with, so
          they can call you back. It is not sold, and it is not shared with
          anyone outside that matching process.
        </p>
        <p>
          You can ask us to delete your request at any time through{" "}
          <Link className="underline" to="/get-help">
            our request form
          </Link>
          : enter the phone number you used, tap “Add more details,” and write
          DELETE in the notes box. We will remove it. Requests we have not
          acted on are deleted after 12 months.
        </p>
        <p>
          To see which pages help people and where they get stuck, this site
          uses Google Analytics and Microsoft Clarity. They record pages
          visited, clicks, scrolling, and general device and location
          information, using cookies. They do not receive the details you type
          into the request form. You can block them with your browser&apos;s
          privacy settings or an ad blocker, and the site still works.
        </p>
        <p>
          If you ask for our free toilet fix checklist, we keep your email
          address in Brevo, our email service, and send you the checklist, two
          follow-up emails and occasional updates. Every email has a one-click
          unsubscribe link. We do not sell or share your address.
        </p>
        <p>
          If you are a resident of California, Colorado, Connecticut, Utah, or
          Virginia, you have the right to know what personal information we
          hold about you, to request its deletion, and to opt out of its sale —
          we do not sell it. Use the same request form to exercise any of
          those rights.
        </p>
      </div>
    </SiteShell>
  );
}
