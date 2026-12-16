# The Challenge — Video Page Paywall (Viewer + Admin Flows)

## Background — the feature

Maestro sites host **video pages**. A site admin can put a **paywall** on a
video page so that only viewers holding an **entitlement** can watch.

- **The admin side.** The admin configures the paywall on the video page
  itself. There are several ways to monetize the same video — a one-time
  purchase price, a timed rental, a recurring membership, or a ticket — and
  they can be combined. Entitlement products can be attached from the site's
  existing catalog or created on the spot.
- **The viewer side.** A viewer without an entitlement doesn't get playback —
  they land on the paywall: the video's marketing copy, the price, and a
  purchase CTA. Buying (checkout is Stripe-backed) grants the entitlement,
  and the page unlocks. Entitlements belong to the viewer's account, so
  access persists across reloads and fresh logins.

You'll be exploring the real feature on a live dev site. Ask your
interviewer anything about how it works — product questions are expected and
free. **All tools are allowed**: DevTools, Playwright codegen, AI assistants
(Copilot, Cursor, Claude, ChatGPT, …) — whatever you'd use on the job.

**What we evaluate is your judgment, not your tooling — and planning is the
heart of it.** For each part, explore the feature and form a test plan
before you write any code. Be ready to walk us through it:

- What matters most to test here, and **why**? Where can this feature break
  in ways that cost real money or lock out paying viewers?
- What did you deliberately decide *not* to cover in the timebox, and what
  makes that an acceptable risk?
- In what order do you build, so that the highest-value coverage exists even
  if time runs out?

Then build it. We're watching how the plan holds up on contact with the real
product — how you adapt when the feature surprises you, the trade-offs you
make in the suite's design, and the reasoning behind every one of them.

## The page under test

The target site (`barbara-paxico` on the dev CDN) is committed in
src/test-data/environments.ts. The video page is:

https://dev.web.maestro.io/barbara-paxico/v/6a036b749a999d97198446a9

Where you keep that URL, and how you keep it out of copy-paste across specs,
is your call and part of what we look at.

## Your task

**The framework is already set up for you** — browser plumbing, fixtures, and
admin authentication are built; you are writing tests against the live site,
not building a framework. Add page objects under `src/pages/`, helpers under
`src/utils/`, and API clients under `src/api/` as you see fit.

Cover each flow well rather than broadly.

### Part 1 — Viewer flow (at home)

Put these specs in `tests/paywall/viewer/`. The video page already has a
paywall with payment options set up, so you don't need an admin login.

As a fresh (anonymous or newly-registered) viewer, land on the paywalled video
page, see the paywall — price, product name, purchase CTA — complete the
purchase with a Stripe **test card** (e.g. `4242 4242 4242 4242`, any future
expiry, any CVC), and verify the entitlement takes effect: playback is now
available, and it survives a reload / fresh login.

In the interview, we'll ask you to run your tests, explain the decisions behind
them, and make a small change. If you used AI, tell us how you directed it and
how you checked its work.

### Part 2 — Admin flow (in the interview)

You don't need to prepare this part. We'll give you an admin login in the
session and turn on the admin setup together (it's commented out in
`playwright.config.ts` and `tests/setup/auth.setup.ts`). Your specs go in
`tests/paywall/admin/`.

As admin, configure the paywall on the target video page: create/attach an
entitlement (ticket, membership, rental and/or a one-time-purchase price) and
save. Verify the setup persists — a reload should still show it, and a
non-entitled viewer should hit the paywall instead of playback.

Within both flows, negative and edge cases you think matter are welcome — tell
us why you picked them.
