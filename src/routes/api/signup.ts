import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { createFileRoute } from "@tanstack/react-router";

/**
 * Checklist signup with a server-side bot check (site-checklist-enforcer 2026-12-14,
 * Tier 0 "bot check on every signup"). The signup box used to post straight to the
 * Brevo hosted form, which no check on this site could see. Now it posts here:
 *   1. Origin must be this site, and the form's page-source field must be present.
 *   2. Honeypot email_address_check must be empty.
 *   3. Max 3 signups per IP per hour, max 25 per day for the whole site.
 *   4. A one-time ticket (2026-12-15): the box asks for it only after a real click or key
 *      press, the server signs it, and it works once, 3 seconds to 3 hours after issue.
 *      Checks 1 to 3 alone were beaten on a sister site by a script that sent our own
 *      address as Origin from many IPs.
 * Only then is the email forwarded server-side to the Brevo form for list 22
 * (Brevo automation 6 sends the checklist). Refused posts get the same fake ok and
 * nothing is stored or sent. Counts live in ft_signup_log (created on first use),
 * with an in-memory fallback if the database is unreachable.
 * Undo: point checklist-signup.tsx back at the Brevo form and delete this file.
 */
const BREVO_FORM =
  "https://b9efc0f0.sibforms.com/serve/MUIFAOFhMHu7-eeHLDk6McCQS9dFYIKiwqXBtQAZrOWM3dIe1YeDFhhj5bAXPOg1L0sBeJUtdsvyBS_dxaszSfMhUXHZPsKrLnJYNCfQ-dOa9fTIW1tf1h191UQ5WvxQG-YeqOVfL-A8SbBu18V4TVuhaMSb7YBE-Tap_PkQqAg_b4r34rqQqpak14Seeo5lVbRGtd38kvb3lg2ZdQ==";
const SITE_HOST = "flushingtoilets.com";
const PER_IP_HOUR = 3;
const PER_DAY = 25;

const memory = globalThis as typeof globalThis & {
  __ftSignupLog__?: { ip: string; ok: boolean; at: number }[];
};

function hostOf(v: string | null): string {
  if (!v) return "";
  try {
    return new URL(v).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
}

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for") ?? "";
  return (
    fwd.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  ).slice(0, 64);
}

const fakeOk = () =>
  new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });

const ticketKey = createHash("sha256")
  .update(`ft-signup-ticket|${process.env.DATABASE_URL || randomBytes(16).toString("hex")}`)
  .digest();
const sign = (ts: string, n: string) =>
  createHmac("sha256", ticketKey).update(`${ts}|${n}`).digest("hex");

function newTicket(): string {
  const ts = String(Date.now());
  const n = randomBytes(12).toString("hex");
  return `${ts}.${n}.${sign(ts, n)}`;
}

/** True once per ticket, and only 3 seconds to 3 hours after it was issued. */
async function useTicket(t: string): Promise<boolean> {
  const [ts = "", n = "", sig = ""] = t.split(".");
  const want = Buffer.from(sign(ts, n));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return false;
  const age = Date.now() - Number(ts);
  if (!(age >= 3_000 && age <= 10_800_000)) return false;
  try {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`create table if not exists ft_signup_ticket (
      n text primary key,
      created_at timestamptz not null default now()
    )`;
    const rows = await sql`insert into ft_signup_ticket (n) values (${n})
      on conflict do nothing returning n`;
    return rows.length === 1;
  } catch (err) {
    console.error("[signup] ticket store failed, signature and age still checked:", err);
    return true;
  }
}

/** Records the attempt and says whether it is within the limits. */
async function withinLimits(ip: string, passed: boolean): Promise<boolean> {
  try {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`create table if not exists ft_signup_log (
      id bigserial primary key,
      ip text not null,
      ok boolean not null,
      created_at timestamptz not null default now()
    )`;
    if (passed) {
      const [ipRow] = await sql<{ n: number }>`
        select count(*) as n from ft_signup_log
        where ok and ip = ${ip} and created_at > now() - interval '1 hour'`;
      const [dayRow] = await sql<{ n: number }>`
        select count(*) as n from ft_signup_log
        where ok and created_at > now() - interval '1 day'`;
      passed = Number(ipRow?.n ?? 0) < PER_IP_HOUR && Number(dayRow?.n ?? 0) < PER_DAY;
    }
    await sql`insert into ft_signup_log (ip, ok) values (${ip}, ${passed})`;
    return passed;
  } catch (err) {
    console.error("[signup] database check failed, using memory limits:", err);
    const now = Date.now();
    const log = (memory.__ftSignupLog__ ??= []).filter((r) => now - r.at < 86_400_000);
    if (passed) {
      const ipCount = log.filter((r) => r.ok && r.ip === ip && now - r.at < 3_600_000).length;
      const dayCount = log.filter((r) => r.ok).length;
      passed = ipCount < PER_IP_HOUR && dayCount < PER_DAY;
    }
    log.push({ ip, ok: passed, at: now });
    memory.__ftSignupLog__ = log;
    return passed;
  }
}

export const Route = createFileRoute("/api/signup")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let form: FormData;
        try {
          form = await request.formData();
        } catch {
          return fakeOk();
        }
        const ip = clientIp(request);
        const sameSite =
          hostOf(request.headers.get("origin")) === SITE_HOST ||
          (!request.headers.get("origin") &&
            hostOf(request.headers.get("referer")) === SITE_HOST);
        if (form.get("ticket") === "new") {
          return Response.json(
            { t: sameSite ? newTicket() : "" },
            { headers: { "cache-control": "no-store", "x-robots-tag": "noindex" } },
          );
        }
        const src = String(form.get("src") ?? "");
        const honeypot = String(form.get("email_address_check") ?? "");
        const email = String(form.get("EMAIL") ?? "").trim().slice(0, 254);
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const looksReal =
          sameSite &&
          hostOf(src) === SITE_HOST &&
          !honeypot &&
          valid &&
          (await useTicket(String(form.get("tk") ?? "")));

        if (!(await withinLimits(ip, looksReal))) return fakeOk();

        const body = new URLSearchParams({
          EMAIL: email,
          email_address_check: "",
          locale: "en",
          html_type: "simple",
        });
        try {
          // Local dev never forwards (a test post would land real contacts in list 22).
          if (import.meta.env.DEV) throw new Error("dev: not forwarded to Brevo");
          const res = await fetch(BREVO_FORM, { method: "POST", body });
          if (!res.ok) console.error("[signup] Brevo form answered", res.status);
        } catch (err) {
          console.error("[signup] Brevo form unreachable:", err);
        }
        return fakeOk();
      },
    },
  },
});
