import { useState } from "react";
import { Link } from "@tanstack/react-router";

/**
 * Email signup for the free toilet fix checklist (site-checklist-enforcer 2026-11-27).
 * Posts to the Brevo form for list 22 "FlushingToilets - Toilet Fix Checklist";
 * Brevo automation 6 sends the checklist (/toilet-fix-checklist) and two follow-ups.
 * Honeypot field email_address_check must stay empty. Fires GA4 sign_up on submit.
 * Without JavaScript the form posts to Brevo directly.
 */
const BREVO_ACTION =
  "https://b9efc0f0.sibforms.com/serve/MUIFAOFhMHu7-eeHLDk6McCQS9dFYIKiwqXBtQAZrOWM3dIe1YeDFhhj5bAXPOg1L0sBeJUtdsvyBS_dxaszSfMhUXHZPsKrLnJYNCfQ-dOa9fTIW1tf1h191UQ5WvxQG-YeqOVfL-A8SbBu18V4TVuhaMSb7YBE-Tap_PkQqAg_b4r34rqQqpak14Seeo5lVbRGtd38kvb3lg2ZdQ==";

export function ChecklistSignup({ className = "" }: { className?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("email_address_check") ?? "")) {
      setState("done");
      return;
    }
    const email = String(data.get("EMAIL") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      await fetch(BREVO_ACTION, { method: "POST", mode: "no-cors", body: data });
      (
        window as unknown as { gtag?: (...args: unknown[]) => void }
      ).gtag?.("event", "sign_up", {
        method: "toilet_fix_checklist",
        page: window.location.pathname,
      });
      setState("done");
    } catch {
      form.submit();
    }
  }

  return (
    <section
      id="checklist-signup"
      aria-label="Free toilet fix checklist"
      className={`rounded-xl border border-stream/30 bg-surface p-5 shadow-sm ${className}`}
    >
      <h2 className="font-display text-lg font-semibold text-harbor">
        Free toilet fix checklist
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-fg-muted">
        The quick tests that tell you which part is failing, and when to stop
        and call a plumber. One page, plus two short follow-up emails.
      </p>
      {state === "done" ? (
        <p role="status" className="mt-3 text-sm font-semibold text-harbor">
          You&rsquo;re in. The checklist is on its way to your inbox (check spam
          if it isn&rsquo;t there in 5 minutes).
        </p>
      ) : (
        <form
          method="POST"
          action={BREVO_ACTION}
          onSubmit={onSubmit}
          className="mt-3 flex flex-wrap gap-2"
        >
          <label
            aria-hidden="true"
            className="absolute -left-[5000px] h-px w-px overflow-hidden"
          >
            Leave this empty
            <input
              type="text"
              name="email_address_check"
              defaultValue=""
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
          <input
            type="email"
            name="EMAIL"
            required
            autoComplete="email"
            placeholder="you@example.com"
            aria-label="Email address"
            className="min-w-0 flex-1 basis-56 rounded-lg border border-border bg-bg px-3 py-2 text-base text-fg"
          />
          <input type="hidden" name="locale" value="en" />
          <input type="hidden" name="html_type" value="simple" />
          <button
            type="submit"
            disabled={state === "sending"}
            className="rounded-lg bg-harbor px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            Send me the checklist
          </button>
          {state === "error" && (
            <p role="alert" className="basis-full text-sm text-red-700">
              Please enter a valid email address.
            </p>
          )}
        </form>
      )}
      <p className="mt-2 text-xs text-fg-subtle">
        Three emails, then occasional updates. Unsubscribe in one click. See our{" "}
        <Link to="/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>
    </section>
  );
}
