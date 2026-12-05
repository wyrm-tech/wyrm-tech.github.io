---
version: 1
slug: "ai-design-system-index-html"
primary_target: "ai/design-system/index.html"
related_targets: ["ai/design-system/tokens.css","ai/design-system/components.css"]
---

# Surface brief: AI Concierge design system specimen

## Scope and mode
- Primary target: `ai/design-system/index.html`, the live specimen for the shared system in `ai/design-system/tokens.css` and `ai/design-system/components.css`. The system covers every page under `ai/` and is rolled out one page at a time.
- Mode: Read. The reader is whoever builds the next AI Concierge page, so they need to find a token or component, see it at work with real WyrmTech content, and copy its class names. The components themselves serve Persuade pages: home, sign-up and pricing.
- Constraint: echo claude.com/pricing's structure, type roles, spacing and components. Use none of Anthropic's fonts, marks, illustrations or copy.
- Unresolved: whether the pitch deck's print theme adopts the paper scheme. All six AI pages moved onto the system on December 4, 2026.

## Direction contract
THESIS: One calm, card-led pricing language for every AI Concierge page. It has a centred serif title, plan cards on deep navy, a comparison table that reads like a ledger, and a narrow FAQ column. An owner with no technical background can compare plans and choose without effort. It refuses both the current flat, square-cornered editorial frame and the gradient-hero look of SaaS pricing pages.

OWN-WORLD: WyrmTech night navy (#081421) rising through four navy surfaces, with hairline navy borders. One sky accent (#a9dbf4) marks primary actions, included-checks, focus and selection. A paper scheme (#eef4f7) covers proof sections. Type is Source Serif 4 at weight 500 for display and Hanken Grotesk for UI. Radii are 24px on cards, 8px on buttons and 12px on the segmented control. Each tier has a line-drawn mark (egg, then dragon scales) that grows with the tier.

STORY: The reader sees that every page shares one family. They find each token and component with real WyrmTech content, then copy class names to build the next page.

FIRST VIEWPORT: At 1440×900 it shows:
- a sticky 64px header with the dragon logo, section links and a small primary button;
- a centred 64px serif title, a one-line lede and the Plans/Credits segmented control;
- the top of four plan cards (tier mark, serif name, price, full-width button) above the fold.
The primary actions are the card buttons.

FORM: seed: none (pinned). The user asked for "a design system that looks similar to claude.com/pricing but with wyrmtech color schemes".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
