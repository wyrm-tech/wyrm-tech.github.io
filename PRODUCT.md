# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners of small businesses and their teams, with no technical background. They are busy doing the work itself (jobs, clients, books) and lose time to routine work they would rather hand off: replying to new leads, drafting proposals and customer updates, pulling numbers into reports, everyday administration. They come to WyrmTech to make AI useful in that work without having to learn the technology first.

A second audience is people applying to join the AI Concierge team in Sales, Consultancy, or both (`ai/join-the-team/`).

## Product Purpose

WyrmTech AI Concierge has a real team set AI up for a business and guide its people. Within 30 days each client gets its own company marketplace of AI plugins, with a ready-made plugin matched to the business installed. After that, WyrmTech guides the team or builds for them. Success for a client is more time spent on the work they want to do, and less on the work they don't.

## Positioning

People, not a self-serve tool: WyrmTech starts with the client's business, picks the work to hand to AI first together with them, and builds and maintains the plugins. Every plan pays in monthly credits, and the client chooses how to spend them: a consultation, guidance while they build, or plugins built for them. The client owns the plugins they build.

## Operating Context

- Visitors find WyrmTech through the AI Concierge home page (`ai/`), compare plans on the sign-up page (`ai/sign-up/`), and inquire about Beta. Inquiries never reserve seats or authorize payment. Essential, Select and Signature are Coming Soon with public checkout disabled.
- After purchase they land on `ai/order-confirmed/` or `ai/thank-you/`.
- Clients get guidance while they build, asking in Slack with a response within 24 hours, and 60-minute consultations.
- WyrmTech also has a pitch deck (`ai/pitch-deck/`) for presenting the offer.

## Capabilities and Constraints

- **Plans:** prices are per person per month, and the rate falls as a team grows.
  - **Beta Program:** limited to 50 seats total across all teams. Approval reserves seats for 24 hours or until enrollment closes, whichever comes first. Activate only after successful payment. Eligible Beta customers can privately upgrade immediately after confirming and paying a prorated amount. Reuse released seats only within the enrollment window from January 15, 2027 at 9 a.m. Eastern to April 15, 2027 at 9 a.m. Eastern. Closing enrollment prevents all new seats and leaves existing contracts in effect until they end. Continuing after six months requires an explicit regular plan choice. From $100, month to month for up to six months, with 200 credits a month. A working plugin within three months, or WyrmTech finishes it.
  - **AI Advisory Essential:** from $250 billed yearly ($300 monthly). 600 credits.
  - **AI Advisory Select:** from $833 billed yearly ($1,000 monthly). 2,000 credits.
  - **AI Advisory Signature:** from $3,333 billed yearly ($4,000 monthly). 8,000 credits.
- **Billing:** yearly billing costs 10 monthly payments, and credits still arrive every month.
- **Guarantee:** if the marketplace isn't set up, with a matched plugin installed, within the first 30 days, the next month is free.
- **Credits:** a consultation is 1,600 credits per person attending. Guidance, connecting tools, fixing plugins and building new ones are all priced in credits.
- **AI Implementation (confirmed 2026-12-04):** it is no longer sold as a separate service. Building plugins is part of AI Advisory, paid in credits. The join-the-team page and the pitch deck were updated to match on the same day.
- **Stack:** the site is static HTML, CSS and small vanilla JS files, served from the repository root (it has a CNAME). There is no build step.

## Brand Commitments

- **Names:** the company is WyrmTech and the service is AI Concierge. The AI Advisory tiers are Essential, Select and Signature, and the entry tier is the Beta Program.
- **Marks:** dragon marks at `/world-dragon-simple.svg` (the header logo), `/world-dragon.svg`, `/fire-dragon.svg` and `/favicon.svg`.
- **Voice:** plain and practical, with no jargon and no hype. Recurring lines: "Spend less time on the work you don't want to do", "No technical background needed", "Make AI useful for your business".
- **Design direction (from the user, 2026-12-04):** the AI Concierge pages share one design system that looks similar to claude.com/pricing, in WyrmTech's colour schemes. It covers every page under `ai/`.

## Evidence on Hand

- **Client results (`ai/index.html`):**
  - AI connected to QuickBooks Online: profit and loss reports in under a minute, and invoices in a couple of minutes (previously about half an hour).
  - Cloud deployment of finished applications in under an hour (previously more than a week).
  - Product vision turned into functional and technical requirements.
- **Illustrative scenarios (`ai/case-studies.js`):** five scenarios with sample numbers, labelled as illustrative and not client results. Keep that label wherever they appear.
- **What we don't have:** no named client testimonials, logos or press. Don't invent any.

## Product Principles

1. Start from the client's everyday work, not from the technology.
2. Every claim is concrete and checkable: what gets set up, by when, and what happens if it doesn't.
3. The client chooses how to spend their help, and owns what gets built.
4. Speak to people with no technical background, and never make them feel behind.
