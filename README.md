# Straight Up Fast Food: website concept

An unofficial website concept for Straight Up Fast Food, an organic smoothie, bowl and cold-pressed juice truck at 2600 S Vermont Ave, Los Angeles (est. 2019, founder Senter). Lumera Creative made it as a pitch. Straight Up did not make, ask for or approve it. The page is `noindex`, carries a disclosure bar, and its ordering is a demo that sends nothing.

## What's in it

- **Smoothies**: an AGIIT-style stage. One big transparent cup cutout swings in with the street name huge and faint behind it, and the background tints to the drink's color. An "As served" photo card sits on one side; on the other: the name sign, ingredient cutouts, "Add to order" and "Make it your own", which opens the customize sheet (base, add-ons, pairing). Below is a scrolling shelf of small cups grouped Green / Berry / Sweet, with jump chips. Cup cutouts are Higgsfield background removals of the retouched photos (img/cup).
- **Bowls**: a pick-one stage for the four $14 bowls; the section takes the bowl's color.
- **Juice shelf**: the seven $10 cold-pressed juices as bottles, plus coconut water ($8) and the 3-Day Cleanse ($144).
- **Online ordering (demo)**: cart with quantities → pickup time (ASAP or 15-minute slots) at the walk-up window, name, optional phone, "text me", note → pay at the window or online, tip → order number and a live status tracker (Received → Blending → Ready). The cart and the last order persist in localStorage. DoorDash (real link) is offered for delivery.
- **Ingredient cutouts**: 37 transparent ingredient photos (Higgsfield, GPT Image 2.6) in img/i/. Cards show a small strip of them; the customize sheet shows "What's in it" as labeled cutouts, base milks and add-ons as photo tiles, and chosen add-ons drop onto the cup photo. Bowls, the street card and juice bottles use the same tokens.
- **The streets**: its own section further down. All 16 smoothies are named for South L.A. streets, so a schematic map shows them; tapping a street shows its cup and an "Order" button that opens the same customize sheet.
- **Mission, the truck, catering** (links to their real partner page).

## Sources (Dec 10, 2026)

- Menu, prices and ingredients follow the printed menu graphic on straightupfastfood.com (Oct 2024). Their Shopify listings show juices at $8 and Vermont Ave at $0; the printed menu's $10 / $12 is used.
- Food photos (`img/m/`) are Straight Up's own product shots from their Shopify store, retouched with Higgsfield (GPT Image 2.6, high, 2K): same cup, logo, color and framing, cleaner light. Hoover St, Slauson Ave, Normandie Ave and the Crenshaw Bowl have no photo of their own on the store (it reuses another item's), so those four are AI concept images built from their real cup and bowl shots. 20 images, 40 credits, Dec 10, 2026. Their juice photo is a stock/AI image, so the juices are drawn in CSS.
- Hours are not published on the site; the page points to Instagram.
- Add-on prices are not published; the page says "priced at the truck".

## Run it

```bash
python3 -m http.server 4190
```

Then open http://localhost:4190/. Add `#order` to open the order drawer on load.

Raw downloads are in `../raw/` (not part of the site).
