# Maestro Senior QA Challenge — Paywall Entitlements E2E

Welcome! This repo is a slimmed-down snapshot of Maestro's production
Playwright + Patchright e2e framework. The substrate — auth bootstrap,
role-bound projects, fixtures, and a few reference page objects — is built
and working. **Your job is to design and write the e2e tests for the paywall
feature on video pages.** The assignment lives in
[tests/paywall/CHALLENGE.md](tests/paywall/CHALLENGE.md).

## How it works

The challenge has two parts:

1. **At home: the viewer side.** You get this repo 48 hours before the
   interview. Build end-to-end tests for a viewer who hits the paywall, buys
   access, and watches the video.
2. **In the interview: the admin side.** You'll walk us through what you built
   and why. Then we'll give you an admin login, and you'll explore, plan, and
   test how an admin sets up the paywall, with us there.

Please keep the at-home part to about 2-3 hours. We'd rather see a few tests
you can explain well than full coverage.

## What you need for the at-home part

- **Video page:** https://dev.web.maestro.io/barbara-paxico/v/6a036b749a999d97198446a9
- **Account:** register a new viewer account on the site.
- **Payment:** Stripe test card `4242 4242 4242 4242`, any future expiry, any
  CVC. Never use a real card.

The video page already has a paywall with payment options set up. You don't
need an admin login for this part.

## Prerequisites

- Node 20+
- npm (a `package-lock.json` is committed; `npm ci` gives you the exact tested versions)
- Google Chrome installed (the framework launches real Chrome via
  `channel: 'chrome'`, not bundled Chromium)
- A code editor of your choice (VS Code, Cursor, WebStorm, …)

## Setup

```bash
npm ci
npm run test:viewer   # green = your machine is wired correctly
```

The admin tests are commented out for now. We'll turn them on together in the
interview. The viewer login tests show as skipped, which is expected.

## Running tests

Runs are **headed and slowed down by default** so you can watch them
(`HEADED=0` / `SLOWMO=0` to override).

```bash
npm run test:viewer    # at-home part (tests/paywall/viewer/)
npm run test:admin     # interview part (tests/paywall/admin/), turned on in the interview
npm test               # everything that's turned on
npm run test:fast      # headless, full speed, parallel
npm run test:report    # HTML report of the last run
```
