# AI Concierge sales presentation

Open `/ai/pitch-deck/` from the existing site server. The Sales role on the join-the-team page links here.

- Use the chapter links, previous/next buttons, or arrow keys to navigate. Home and End go to the first and last slide. Keyboard navigation yields to form controls and links.
- Talking points appear on the same screen, so close them before screen sharing. They are ordinary page content, not private or access-controlled.
- Read all shows a continuous page. Print / PDF uses the browser print dialog and a landscape layout for the complete deck, excluding controls and talking points.
- Direct slide links use descriptive fragments, such as `#advisory` or `#discovery`.

## Content and prices

The narrative incorporates the October 19 discussion: small and midsize businesses, cost and revenue motivations, learning versus delivery, consultation cycles, opportunity examples, discovery, proposals, and follow-up opportunities, updated on December 4, 2026 for credits-based plans. The industry examples are explicitly illustrative. The proof slide uses the examples already published on the AI Concierge page.

AI Advisory prices were checked against the live Stripe catalog on December 4, 2026: Essential $300, Select $1,000 and Signature $4,000 per person a month at one to three people, falling 5% per band of three people to 25% lower at 16 or more. AI Advisory is priced per person, from one seat; the separate owner plan was retired on December 4, 2026, and its slide removed. The prices are a static snapshot, not a live catalog connection. Update both the visible HTML defaults and the `advisoryPrices` arrays in `deck.js` when pricing changes. Yearly AI Advisory billing is ten times monthly, and credits still arrive monthly; every seat receives the volume rate for the selected band. The minimum is one seat, with the current checkout maximum of 99.

Every plan pays in monthly credits, as described in `PRODUCT.md`: the Beta Program (50 seats total, from $100 per person a month, month to month for up to six months, 200 credits) and AI Advisory Essential, Select and Signature (600, 2,000 and 8,000 credits per person a month). A consultation is 1,600 credits per person attending, and the first one is free.

AI Implementation is no longer sold separately (December 4, 2026). Connecting tools, fixing plugins and building new ones are part of AI Advisory and paid in credits; slide 10 (`#builds`) covers this. Bigger builds get a written scope and a credit quote first. The deck does not submit payment or change Stripe settings.

The full narrative and three-seat monthly examples remain readable without JavaScript. Presentation controls and the AI Advisory calculator require JavaScript.
