import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

/**
 * Email signup for the free toilet fix checklist (site-checklist-enforcer 2026-11-27).
 * Posts to this site's own /api/signup (bot check added 2026-12-14: same-site origin,
 * page-source field, honeypot, one-time ticket, 3 per IP per hour, 25 per day), which forwards the
 * email server-side to the Brevo form for list 22 "FlushingToilets - Toilet Fix Checklist";
 * Brevo automation 6 sends the checklist (/toilet-fix-checklist) and two follow-ups.
 * Honeypot field email_address_check must stay empty. Fires GA4 sign_up on submit.
 * Needs JavaScript: the one-time ticket is only issued after a real click or key press.
 */
const SIGNUP_ACTION = "/api/signup";

export function ChecklistSignup({ className = "" }: { className?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error" | "failed">(
    "idle",
  );
  const ticket = useRef<Promise<{ t: string; at: number }> | null>(null);

  /** Asks for a one-time ticket, only after a real click, tap or key press in the box. */
  function wantTicket(e: React.SyntheticEvent) {
    if (!e.nativeEvent.isTrusted || navigator.webdriver || ticket.current) return;
    const body = new FormData();
    body.set("ticket", "new");
    ticket.current = fetch(SIGNUP_ACTION, { method: "POST", body })
      .then((r) => r.json())
      .then((d: { t?: string }) => ({ t: d.t ?? "", at: Date.now() }))
      .catch(() => ({ t: "", at: 0 }));
  }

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
      const got = await ticket.current;
      ticket.current = null;
      if (!got?.t) throw new Error("signup: no ticket");
      // The server refuses tickets used within 3 seconds (a script, not a person).
      await new Promise((r) => setTimeout(r, Math.max(0, 3500 - (Date.now() - got.at))));
      data.set("tk", got.t);
      data.set("src", window.location.href);
      const res = await fetch(SIGNUP_ACTION, {
        method: "POST",
        headers: { accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(`signup ${res.status}`);
      (
        window as unknown as { gtag?: (...args: unknown[]) => void }
      ).gtag?.("event", "sign_up", {
        method: "toilet_fix_checklist",
        page: window.location.pathname,
      });
      setState("done");
    } catch {
      setState("failed");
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
          action={SIGNUP_ACTION}
          onSubmit={onSubmit}
          onPointerDown={wantTicket}
          onKeyDown={wantTicket}
          onClick={wantTicket}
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
          {state === "failed" && (
            <p role="alert" className="basis-full text-sm text-red-700">
              That did not go through. Please try again.
            </p>
          )}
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
