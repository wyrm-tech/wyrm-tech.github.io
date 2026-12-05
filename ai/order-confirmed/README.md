# Stripe pricing table return page

The AI Concierge pricing table can redirect here after a customer finishes Stripe Checkout. In the pricing table's **Confirmation page** settings, choose a custom redirect URL:

- AI Advisory: `https://wyrmtech.com/ai/order-confirmed/?service=team&session_id={CHECKOUT_SESSION_ID}`

`service=advisory` shows the same AI Advisory copy, so either value works. AI Advisory is sold per person, from one person up; the separate owner plan is no longer offered. The active Stripe products are the Beta Program and AI Advisory Essential, Select, and Signature (checked December 4, 2026); AI Implementation is no longer sold separately.

Keep `{CHECKOUT_SESSION_ID}` exactly as written; Stripe replaces it during the redirect. Publish this page before setting the URL in Stripe.

The page uses the service parameter to choose copy and displays the Checkout Session ID as a support reference. The ID is opaque. This static page cannot retrieve or verify the plan, price, seats, or payment status from Stripe. The Google Analytics page location omits the query string so the session ID is not included in that field. Use Stripe payment events for fulfillment and verified purchase attribution.
