# Straight Up Fast Food: website concept

An unofficial website concept for Straight Up Fast Food, an organic smoothie, bowl and cold-pressed juice truck at 2600 S Vermont Ave, Los Angeles (est. 2019, founder Senter). Lumera Creative made it as a pitch. Straight Up did not make, ask for or approve it. The page is `noindex`, carries a disclosure bar, and its ordering is a demo that sends nothing.

## What's in it

- **Every smoothie is a street.** All 16 smoothies are named for South L.A. streets, so the menu is a schematic street map. Tap a street (or a chip under the map) to see the photo, ingredients, base milk and add-ons.
- **Bowls**: the four $14 smoothie bowls with their included toppings.
- **Juice shelf**: the seven $10 cold-pressed juices as bottles, plus coconut water ($8) and the 3-Day Cleanse ($144).
- **Online ordering (demo)**: cart with quantities → pickup time (ASAP or 15-minute slots), name, optional phone, "text me", note → pay at the window or online, tip → order number and a live status tracker (Received → Blending → Ready). The cart and the last order persist in localStorage. DoorDash (real link) is offered for delivery.
- **Mission, the truck, catering** (links to their real partner page).

## Sources (Dec 10, 2026)

- Menu, prices and ingredients follow the printed menu graphic on straightupfastfood.com (Oct 2024). Their Shopify listings show juices at $8 and Vermont Ave at $0; the printed menu's $10 / $12 is used.
- Food photos are Straight Up's own, from their Shopify store (`img/m/`). Hoover St, Slauson Ave, Normandie Ave and the Crenshaw Bowl reuse another item's photo on their site, so they show "Photo coming soon" here. Their juice photo is a stock/AI image, so the juices are drawn in CSS.
- Hours are not published on the site; the page points to Instagram.
- Add-on prices are not published; the page says "priced at the truck".

## Run it

```bash
python3 -m http.server 4190
```

Then open http://localhost:4190/. Add `#order` to open the order drawer on load.

Raw downloads are in `../raw/` (not part of the site).
