---
name: WyrmTech AI Concierge
description: One calm, card-led pricing language on night navy for every AI Concierge page.
colors:
  night-navy: "#081421"
  surface-1: "#0c1a29"
  surface-2: "#0f2132"
  surface-3: "#152a3d"
  surface-4: "#1c344a"
  hairline: "#24394d"
  hairline-strong: "#395164"
  text: "#f3f7fa"
  text-2: "#c6d4de"
  text-3: "#9db0c0"
  text-4: "#7f93a5"
  sky-accent: "#a9dbf4"
  sky-accent-hover: "#c3e8fa"
  on-accent: "#081421"
  gold-highlight: "#dfc497"
  mint-success: "#b0d9cc"
  coral-danger: "#f2a99c"
  paper-bg: "#eef4f7"
  paper-surface-1: "#e3ecf1"
  paper-surface-2: "#ffffff"
  paper-surface-3: "#f5f9fb"
  paper-hairline: "#c9d7e0"
  paper-hairline-strong: "#a9bccb"
  paper-text: "#081421"
  paper-text-2: "#2b4255"
  paper-text-3: "#4a6174"
  paper-text-4: "#4d6276"
  paper-accent: "#2f6585"
  paper-accent-hover: "#24506b"
  paper-button: "#081421"
  paper-button-hover: "#152a3d"
  paper-highlight: "#7a5a1e"
  paper-success: "#2f6b58"
  paper-danger: "#a8402f"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.75rem, 1.55rem + 3.2vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.018em"
  headline:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.125rem, 1.45rem + 1.9vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.75rem, 1.55rem + 0.6vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  title-sm:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.375rem, 1.27rem + 0.3vw, 1.5625rem)"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-0.012em"
  price:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "lnum, tnum"
  lead:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0.01em"
  code:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.875em"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
  "10": "128px"
  section: "clamp(64px, 4rem + 4vw, 128px)"
  gutter: "clamp(20px, 5vw, 72px)"
components:
  button-primary:
    backgroundColor: "{colors.sky-accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.sky-accent-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-3}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "40px"
  button-sm:
    typography: "{typography.label}"
    padding: "0 12px"
    height: "32px"
  button-lg:
    typography: "{typography.body}"
    padding: "0 22px"
    height: "48px"
  button-paper:
    backgroundColor: "{colors.paper-button}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
  badge:
    backgroundColor: "{colors.surface-4}"
    textColor: "{colors.text}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "22px"
  badge-highlight:
    backgroundColor: "transparent"
    textColor: "{colors.gold-highlight}"
    rounded: "{rounded.xs}"
  badge-accent:
    backgroundColor: "{colors.sky-accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.xs}"
  segmented:
    backgroundColor: "{colors.surface-1}"
    rounded: "{rounded.md}"
    padding: "4px"
  segmented-option:
    textColor: "{colors.text-3}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "32px"
  segmented-option-selected:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.text}"
  plan-card:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    padding: "32px"
  panel:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.xl}"
    padding: "clamp(24px, 3vw, 40px)"
  callout:
    backgroundColor: "{colors.surface-1}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "44px"
  header:
    backgroundColor: "{colors.night-navy}"
    height: "64px"
---

# Design System: WyrmTech AI Concierge

## Overview

**Creative North Star: "The Night Ledger"**

Every AI Concierge page speaks one calm, card-led pricing language: a centred serif title on deep night navy, plan cards that rise one surface step toward the reader, a comparison table that reads like a ledger, and a narrow FAQ column. The system is built so a small-business owner with no technical background can compare plans and choose without effort. Nothing shouts. Hierarchy comes from serif scale, tonal navy layering and hairline rules, not from colour or decoration.

The structure follows the pricing-page pattern the user pointed to (centred title, segmented Plans/Credits control, four plan cards, compare table, FAQ), rendered entirely in WyrmTech's own palette, fonts and marks. It replaces the previous flat, square-cornered editorial frame (Georgia headings, zero radius) in `ai/styles.css` and `ai/refresh.css`, and it equally refuses the gradient-hero look of SaaS pricing pages. Density is comfortable: generous section spacing, compact controls, 15px lists inside cards.

A light paper scheme exists for proof and case-study bands and for print. It is a scheme, not a second system: the same components switch every role through one class.

**Key Characteristics:**
- Night navy page with four tonal navy surfaces and hairline navy borders.
- One sky accent for primary actions, included-checks, focus and selection.
- Source Serif 4 at weight 500 for every heading; Hanken Grotesk for everything else.
- Large soft corners on cards (24px), small on buttons (8px), medium on controls and inputs (12px).
- Flat by default; one shadow, reserved for things that float.
- Line-drawn tier marks (egg, then one, three and six dragon scales) that grow with the tier.
- Opt-in by `<body class="wt">`; every component class starts with `wt-`.

## Colors

A deep night-navy field lifted in small tonal steps, slate text in four measured contrasts, and a single pale sky accent; gold, mint and coral are status colours used sparingly.

### Primary
- **Pale Sky** (`sky-accent`): primary button fill, checklist and compare-table checks, focus rings, text selection, link colour and the callout icon. On paper it darkens to **Harbour Blue** (`paper-accent`) so it holds 4.5:1 on white.
- **Sky Mist** (`sky-accent-hover`): hover state for primary buttons and FAQ questions.

### Secondary
- **Old Gold** (`gold-highlight`): limited availability only, today the Beta Program's 30 places, drawn as an outlined badge. On paper it becomes **Bronze** (`paper-highlight`).

### Tertiary
- **Sea Mint** (`mint-success`): success status. Defined as a role; no shipped component uses it yet.
- **Soft Coral** (`coral-danger`): field errors and invalid-input borders. On paper, **Brick** (`paper-danger`).

### Neutral
- **Night Navy** (`night-navy`): the page, the sticky header, sticky table heads, and the text colour on accent fills.
- **Surface 1** (`surface-1`): sunken things: segmented-control track, inputs, callouts.
- **Surface 2** (`surface-2`): cards and panels.
- **Surface 3** (`surface-3`): hover fills, the selected segment, inline code.
- **Surface 4** (`surface-4`): neutral badges, pressed states.
- **Hairline** (`hairline`): card edges, table and ledger rules, header and footer borders.
- **Hairline Strong** (`hairline-strong`): secondary-button outlines, input hover, compare-table group rules.
- **Frost** (`text`, 15.2:1 on cards): headings and body.
- **Slate 200** (`text-2`, 10.8:1): supporting copy, ledes, feature lists.
- **Slate 300** (`text-3`, 7.3:1): row labels, notes, captions, unselected segments.
- **Slate 400** (`text-4`, 5.2:1): placeholders and the "not included" dash only.
- **Paper** (`paper-bg`, `paper-surface-1..3`, `paper-hairline*`, `paper-text*`): the light scheme's equivalents, applied by `.wt-scheme-paper`.

### Named Rules
**The Roles-Not-Palette Rule.** Pages reference role tokens (`--wt-bg`, `--wt-surface-2`, `--wt-text-2`, `--wt-accent`), never the raw `--wt-navy-*`, `--wt-slate-*` or `--wt-sky-*` palette, so the paper scheme can swap every role with one class.

**The One Sky Rule.** Sky is the only accent. It marks what you can press, what a plan includes, and where focus is. Nothing decorative is sky.

**The Scarce Gold Rule.** Gold means limited availability and nothing else. If there is no real limit, there is no gold.

## Typography

**Display Font:** Source Serif 4 (with Georgia, Times New Roman, serif), variable 200 to 900, self-hosted, SIL OFL.
**Body Font:** Hanken Grotesk (with ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif), variable 100 to 900, self-hosted, SIL OFL.
**Code Font:** ui-monospace, SF Mono, Menlo, Consolas (system stack, used only for inline code).

**Character:** A bookish, optically sized serif at a single medium weight sets a calm, trustworthy voice for titles and plan names; a clean, slightly warm grotesk carries prices, lists and controls with no fuss.

### Hierarchy
- **Display** (500, 44 to 64px fluid, 1.08, tracking -0.018em): the page title, centred in the title block. One per page.
- **Headline** (500, 34 to 52px fluid, 1.15): section titles.
- **Title** (500, 28 to 32px fluid, 1.1): plan names.
- **Title small** (500, 22 to 25px fluid, 1.35): group headings, FAQ group titles, compare-table group toggles. Compare-table column plan names sit at a fixed 22px.
- **Price** (Hanken 600, 24px, 1.3, lining tabular figures): prices; the "From" and unit text drop to 15px regular in Slate 200.
- **Lead** (400, 18px, 1.55, max 58ch; 72ch in the title block): ledes under titles.
- **Body** (400, 16px, 1.55): running text.
- **Body small** (400, 15px, 1.5 to 1.6): checklists, tables, ledger details, notes (max 60ch), controls.
- **Label** (500 to 600, 13px, tracking 0.01em): captions, field labels, segmented options, price notes. Badges use 12px semibold.

### Named Rules
**The Single Serif Weight Rule.** Every heading, from display to the compare-table plan names, is Source Serif 4 at weight 500 with optical sizing on. Hierarchy comes from size, never from bolding the serif.

**The Serif Above, Grotesk Below Rule.** Serif is for names and titles only. Prices, numbers, lists, buttons and labels are Hanken Grotesk, with tabular lining figures wherever numbers line up.

## Layout

Content sits in a centred container of at most 1296px with a fluid gutter (20 to 72px). Reading columns (FAQ) narrow to 680px; prose measures cap at 58 to 60ch. Spacing is a 4px base: groups use 8 to 24px, sections use a fluid 64 to 128px, and consecutive sections drop their top padding so space never doubles. The header is a sticky 64px bar, and anchors scroll with that height plus 24px of padding.

The page title block is a centred grid: display title, lede, then the segmented control, with 96px above and 48px below (64 and 32 at 680px and under). Section heads carry more space below (48px) than between their own lines (16px).

Plan cards sit in a four-column grid with 24px gaps, dropping to two columns at 1180px and one at 680px. Where subgrid is supported each card spans five shared rows (top, header, price, action, features), so names, prices and buttons align across cards regardless of copy length. A split layout (5fr heading column beside 7fr content) stacks at 900px. Under 900px the compare table scrolls horizontally at a 700px minimum, with a sticky first column and edge shadows that appear only when there is more to scroll. Header section links hide at 960px, leaving the brand and the button. On coarse pointers buttons grow to 44px and segments to 40px.

## Elevation & Depth

Depth is tonal, not shadowed. Each surface step (page, surface 1 to 4) is one layer closer to the reader, and 1px hairline borders separate layers. Cards and panels carry a border and a lighter fill, never a shadow. The single shadow token is reserved for content that floats over other content. The segmented control's moving indicator uses an inset hairline instead of a drop shadow.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 16px 40px -16px rgb(2 8 15 / 0.7), 0 2px 6px rgb(2 8 15 / 0.35)`): only for elements that sit over content, such as menus or popovers. No shipped component uses it yet.
- **Focus halo** (`box-shadow: 0 0 0 3px` the focus colour at 30%): inputs on focus; coral at 30% when invalid.
- **Scroll edge** (radial `rgb(2 8 15 / 0.6)` at 14px): the compare table's horizontal-scroll affordance under 900px.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. Lift a card by moving it one surface step and giving it a hairline, never by adding a shadow.

## Shapes

Soft, generous rounding scaled to the size of the thing: 24px on plan cards and large panels, 16px on callouts and small panels, 12px on inputs and the segmented control, 8px on buttons, segments and nav links, 6px on badges and inline code. Borders are always 1px hairlines. Icons are line-drawn on a 24px grid with a 1.75 stroke and round caps and joins, inheriting `currentColor`; checks, plus and minus glyphs in CSS are SVG masks filled with a token colour.

The tier marks are the signature shape: line drawings on a 48px grid at a 1.5 stroke. Beta is an egg with a crack line; Essential is one dragon scale; Select is three; Signature is six, stacked in rows. Each scale is filled with the card surface (`--wt-mark-fill`, defaulting to surface 2) so overlapping scales read as layered.

### Named Rules
**The Corner Scales With Size Rule.** The larger the container, the larger the radius: 24, 16, 12, 8, 6. Never put a card radius on a control, or a button radius on a card.

## Components

Calm and quietly tactile: controls are compact and well-spaced, transitions ease out quickly, and nothing moves more than it needs to.

### Buttons
- **Shape:** gently rounded (8px), 40px tall, 16px horizontal padding, Hanken 500 at 15px.
- **Primary:** sky fill with night-navy text. On paper, primary buttons turn night navy with frost text.
- **Hover / Active / Focus:** fill lightens to Sky Mist over 140ms ease-out; pressing nudges the button down 1px; focus shows a 2px sky outline offset 3px.
- **Secondary:** transparent with a strong-hairline outline and frost text; hover fills surface 3.
- **Quiet:** transparent, no outline, 12px padding; hover fills surface 3.
- **Sizes:** small (32px, 13px text, used in the header), large (48px, 16px text), block (full width, used in plan cards).
- **Disabled:** 45% opacity, no hover change. **Busy** (`aria-busy="true"`): label hidden, a 16px ring spinner in the text colour.

### Badges
- **Neutral:** surface 4 fill, frost text, 22px tall, 6px radius, 12px semibold.
- **Highlight:** transparent with a 1px gold inset outline and gold text, for limited availability.
- **Accent:** sky fill, navy text, for a genuine included offer.

### Segmented Control (tabs)
- **Style:** a surface-1 track with a hairline border and 12px radius, 4px internal padding; options are 32px tall, 13px medium, Slate 300.
- **State:** the selected option turns frost and sits on a surface-3 indicator with an inset hairline. The indicator slides between options over 420ms with an exponential ease-out; the incoming panel fades up from a slight blur. Without JavaScript the selected option carries its own fill and the first panel shows.

### Plan Cards
- **Corner Style:** 24px.
- **Background:** surface 2 with a 1px hairline border; no shadow.
- **Internal Padding:** 32px (24px at 680px and under).
- **Anatomy:** tier mark (48px) with an optional badge, serif plan name and one-line tagline, price with a note, a full-width primary button with an optional "Or pay monthly" text link, then "What you get:" and a checklist. Rows align across cards through subgrid.

### Checklist and Table Marks
- **Checklist:** 15px Slate 200 items with an 18px sky check mask; bold lead-ins in frost semibold.
- **Included / not included:** an 18px sky check, or a 12px Slate 400 dash.

### Compare Table (signature)
A ledger, not a spreadsheet: no fills or zebra stripes, only hairline rules under every row and a strong hairline under each group. Plan-name column heads are serif, centred, and stick under the header. Each feature group heading is a serif toggle with a plus or minus mask that collapses its rows. An optional search field above the table filters features and reports matches in a live caption, with an empty-state row. Under 900px it scrolls horizontally with a sticky first column.

### Inputs / Fields
- **Style:** surface-1 fill, hairline border, 12px radius, 44px tall, 14px padding, 15px text; placeholder in Slate 400. Labels are 13px semibold Slate 200; hints are 13px Slate 300.
- **Hover:** border strengthens. **Focus:** border turns sky with a 3px sky halo at 30%.
- **Error:** coral border and coral halo; the message is 13px coral with an alert icon. **Disabled:** 50% opacity.
- **Search:** at most 320px wide, with a 17px search icon inset 13px from the left.
- **Textarea and select:** take the same `.wt-input` class. Textareas start at 120px tall with 10px vertical padding and resize vertically; selects keep the native arrow, which follows the dark colour scheme.

### Accordion (FAQ)
Hairline-ruled rows inside a 680px column. Questions are 16px medium frost with a plus mask on the right that rotates 45 degrees into a cross when open; the answer height animates open over 420ms where supported. Questions hover to Sky Mist. Answers are Slate 200, max 58ch. FAQ groups take serif small titles, and the block can open with the dragon mark masked in frost.

### Ledger
Items with a value on the right: each row is a semibold item, a 15px Slate 200 detail beneath, and a right-aligned semibold tabular value, separated by hairlines. Stacks to one column at 560px. Used for results and proof, typically inside the paper band.

### Callout and Panel
- **Callout:** surface-1 fill, hairline, 16px radius, 24px padding, a 24px sky line icon beside a semibold title and Slate 200 body.
- **Panel:** surface-2 fill, hairline, 24px radius, fluid 24 to 40px padding.

### Navigation
- **Header:** sticky, night-navy fill, hairline bottom border, 64px tall. The brand is the simple dragon mark (40 by 22) beside "WyrmTech" in 18px bold.
- **Lockup:** on AI Concierge pages the brand is followed by a Strong Hairline divider and "AI Concierge" in 15px medium Slate 200 (`.wt-lockup`, `.wt-lockup__product`). The brand links to the WyrmTech site and the product name links to the AI Concierge home. Under 480px the word "WyrmTech" is hidden visually and the mark keeps its label.
- **Links:** 15px Slate 200 with 8px radius; hover turns frost on a surface-2 fill; the current link is frost. A small primary button ends the nav.
- **Mobile:** links hide at 960px; brand and button remain. Nav links never wrap.
- **Footer:** hairline top border, 13px Slate 300, items spread with wrapping. Footer links sit in `.wt-footer__links`, Slate 200 with a Strong Hairline underline that turns frost on hover.

### Paper Band
`.wt-scheme-paper` on any section switches every role to its light value (paper background, white cards, navy text, Harbour Blue accent, navy primary buttons). Use it for proof and case-study bands and for print.

## Do's and Don'ts

### Do:
- **Do** opt a page in with `<body class="wt">`, load `tokens.css` then `components.css`, and use only `wt-` classes.
- **Do** reference role tokens (`--wt-surface-2`, `--wt-text-2`, `--wt-accent`), never the raw palette, so the paper scheme works.
- **Do** set every heading in Source Serif 4 at weight 500 and every price, list and control in Hanken Grotesk.
- **Do** express depth by stepping up one navy surface and adding a 1px hairline.
- **Do** match radius to size: 24px cards, 16px callouts, 12px inputs and segmented control, 8px buttons, 6px badges.
- **Do** keep text contrast on the measured ladder: frost for headings and body, Slate 200 for support, Slate 300 for notes, Slate 400 only for placeholders and the "not included" dash.
- **Do** use the line-drawn tier marks (egg, one, three, six scales) to show tier progression.
- **Do** keep tabular lining figures on prices, tables and ledger values.

### Don't:
- **Don't** return to the old editorial frame: Georgia headings and square corners from `ai/styles.css` and `ai/refresh.css`.
- **Don't** use gradient heroes or gradient-filled cards.
- **Don't** introduce a second accent colour, or use sky for decoration.
- **Don't** use gold for anything but genuine limited availability.
- **Don't** put shadows on cards or panels; the float shadow is only for content that sits over other content.
- **Don't** bold the serif or mix weights within the heading family.
- **Don't** use Anthropic's fonts, marks, illustrations or copy.
