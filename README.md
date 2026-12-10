# MHP Deal Tracker

On-market Crexi mobile home park tracker for listings that meet (or almost meet) the current buy box, plus a tab for Crexi properties saved on the user’s account.

Live: https://borealsauce.github.io/mhp-deal-tracker/

## Dec 10, 2026 redesign (styled like the Rental House Tracker)

Backup of the previous site: `backup_pre_sfh_style_20261210/`.

- **Look:** same dark theme, serif headings, panels and table style as the SFH Rental House Tracker. Table view is the default (cards are an optional toggle). Map uses the same OSM tiles, darkened to match.
- **Tabs:** **All on-market** · **★ My Crexi saved** (right next to it) · **Missing info** · **POH Parks**. The old Seller financing / No seller financing tabs are now a **Seller financing** filter (Any / Offered / Not offered) on All on-market. Rows in All on-market that are also on the Crexi saved list get a **Crexi saved** column pill.
- **Assumptions bar** (top, editable, saved in the browser, Reset to defaults): Occupancy % when unstated (85), Expense ratio % (blank = auto 35/45% rule), Management % of collected income (5), Reserves $/lot/yr (50), Tax rate % of price (1.0), Old tax % of income (5), Down % (30), Rate % (7.25), Amort yrs (25), Max payback yrs (blank = no limit; rows without price/NOI stay visible).
- **Underwriting columns:** Price / lot, Lot rent (stated, or area estimate tagged EST), True cap, DSCR, Cash-on-cash, Payback (yrs), Est. NOI (listing NOI when stated, else occupied lots × lot rent × 12 × (1 − expense ratio), tagged EST), True NOI. Hover any of them for the math.
  - True NOI = Est. NOI − management − reserves − tax reset, where tax reset = max(0, price × tax rate − collected income × old-tax %).
  - True cap = True NOI ÷ price. Debt service uses price × (1 − down %) at the rate and amortization. DSCR = True NOI ÷ debt service. Cash-on-cash = (True NOI − debt service) ÷ down payment. Payback = price ÷ True NOI.
- **Rating tools** (first columns of every table, on cards, and on the detail page): **★ favorite**, **My rating** (click 1–5 stars; click the same star again to clear), **Status** (New / Reviewing / Pursue / Pass). Passed parks are hidden everywhere until **Show passed (N)** in the header is on. Filters: **Favorites only** (header), **My rating** (Any, 1+ … 5, Unrated) and **Status**. The auto **Score** (1–10, hover for the breakdown, click to override) stays.
  - Old statuses were migrated: Interested → Reviewing, Contacted → Pursue, Pass → Pass.
  - **Tools ▾ → Export ratings & notes / Import ratings & notes** saves or loads a JSON with favorites, ratings, statuses, chase status, assumptions, notes, deleted ids, and score/value/cap overrides, so they move between devices. Older notes JSON files still import.
- **Detail page:** click a park name (the ↗ next to it still opens Crexi). Big boxed **← Back to list** button at the top, then boxes for Photo, Underwriting, Listing (including the listing note), Value, Score breakdown, Broker, and **My notes**. Links to Crexi, Google Maps, and LandVision (the LandVision link opens the app; search the address there for the owner portfolio). URL is `#park=<id>`.
- **Notes** are still saved in the browser (search still matches them), but they are no longer a table column or on cards; edit them on the detail page. Export CSV adds My notes and Listing note columns at the end.
- **Kept, tidied away:** Delete selected, Show deleted / Restore, Export CSV, and ratings import/export are under **Tools ▾**. Card size S/M/L shows only in card view. On phones the assumptions and filters fold behind **Edit ▾** and **Filters ▾**.
- **Layout:** the list and map are draggable boxes (grip at top-right) that swap places and stay put after reload; detail-page boxes can be swapped too. **Reset layout** restores box order, column order, column widths, and map width. Column order/widths were reset once for the new column set (new storage keys `colOrder.v2`, `mapWidth.v2`, `view.v2`).
- Tables keep multi-sort (stacked, numbered), Single sort, Clear sorts, column resize and drag-to-reorder. Detail-page tables are sortable too.

## Features carried over from earlier versions

(Some wording below predates the redesign: tabs for seller financing are now a filter, Status is New / Reviewing / Pursue / Pass, notes live on the detail page, and Export/Import notes is now Export/Import ratings & notes under Tools.)

- **All / Seller financing / No seller financing:** a single filter for parks that meet the current buy box. **All** is every qualified park; the other two split that set by whether the listing itself offers seller financing. These replace the old **Qualified**, **Seller financing**, and **Other passes** buttons (**Qualified** was the full buy-box set, **Other passes** was the same set minus seller financing).
- **Missing info — chase broker:** otherwise interesting parks missing price, occupancy, city water & sewer, pad count, RV share, or 3-mile population. Each row lists the exact gaps and any broker name, phone, or email present on the public Crexi listing. Do not contact brokers from this repo unless asked.
- **Crexi Saved:** all properties saved on the Crexi account (currently 17 MHP + 5 gas-station NNN). Default filter is MHP; switch the Group dropdown for NNN or all saved. Cards use the real Crexi listing photo. A later scrape of occupancy / TOH / POH / pads can be merged from `crexi_saved_details.csv`.
- Split list/map view (Leaflet + OpenStreetMap tiles). Pins follow the same filters as the list.
- **Card view** is styled like a Crexi listing card: large park photo on top (real listing image, or a plain name placeholder if the image is missing), then price, name, city/state, pads, TOH/POH, cap, and occupancy.
- **TOH** (tenant-owned homes) and **POH** (park-owned homes) columns sit immediately after Pads. Values are filled only from listing text or notes, or clearly implied from a known pad count and the other side. Rent-to-own / owner-financed homes are not folded into either count. Blank means unknown, not zero, unless the listing says there are none.
- **Score (1–10):** a badge on the card photo (top-left, green / yellow / red) and a table column. Hover the badge for the factor-by-factor breakdown. Click it to type your own 1–10 rating (stored in `localStorage`) or clear it to return to the computed score. Missing fields are skipped, not invented; the tooltip says how many factors were used. The formula is for MHPs; NNN / retail rows stay blank until you set a rating.
- **Days on Market (DOM):** a small badge on the card photo (bottom-left, away from the score), a **Days on Mkt** table column (sortable, resizable, drag-to-reorder), and a Sort dropdown option. Days are counted at page load from the Crexi `activatedOn` date (when the listing went live) to today. Listings with no real date show a blank (—) — dates are never invented. Hover the badge or cell for the list date and source.
- **Est. Value**, **Purchase Cap**, **Market Cap**, and **Value vs Ask** sit together after Price (also on cards and in the CSV). Every MHP gets a value: stated NOI first, then stated lot rent, then an area lot-rent estimate from on-market comps / published city rents / the RealMobileHomes state average, assuming 85% occupancy when it is not stated. A small green / yellow / orange dot marks high (stated NOI), medium (stated rent or gross), or low (assumed rent, occupancy, or pads) confidence. Hover for the basis, comps, and cap used. NNN / retail rows stay blank.
- Click Est. Value to type your own dollar amount, or click Market Cap to change the cap rate. Adjusted rows turn blue/purple with an “edited” marker and a Reset button, including Value vs Ask. Those overrides stay in your browser and go into the notes JSON backup.
- **Purchase Cap** is adjusted NOI ÷ the asking price. **Market Cap** is the cap used for the estimate (median listed caps in that state and population tier when enough comps exist, otherwise the rural 10.5% / secondary 9% / metro 7.5% default, plus POH and well/septic adjustments).
- **My Notes:** an editable notes field on every row and card, stored in the browser. **Export notes** / **Import notes** backs up notes, deleted listing ids, and cap-rate / score overrides as JSON. Notes are included in **Export CSV**.
- **Delete:** the × on each row or card hides that listing (soft delete, keyed by listing id and Crexi URL, so a weekly refresh doesn’t bring it back). An Undo toast stays up for about 6 seconds. **Show deleted (N)** lists hidden parks so you can Restore them. Checkboxes plus **Delete selected** remove several at once. Deleted listings are left off the map and out of the tab counts.
- Editable **Status** (Interested / Contacted / Pass) and **Chase status** (Not contacted / Asked / Got info) are stored only in the browser (`localStorage`).
- Table headers support stacked **multi-sort** (priority number + arrow), **column resize**, and **drag-to-reorder**. Use **Single sort** to replace the stack, and **Clear sorts** to reset. Sort, column order, and widths persist in `localStorage`. New columns are inserted in their default position even if an older saved layout doesn’t mention them.
- **Export CSV** downloads the current filtered table (UTF-8 with BOM, quoted fields, CRLF) so it opens cleanly in Apple Numbers.
- The map stays on the right of the list on desktop. **Map: On/Off** (next to the width slider) hides the map so the list and cards use the full width and cards reflow into more columns; turning it back on restores the saved width. A **Width** slider narrows or widens only the map pane (20–70%) and is remembered; the slider is hidden on small screens, but the On/Off control stays available. **Show only what's on map** limits the list and cards to parks in the current map view and updates as you pan or zoom; it is ignored when the map is off. Card size (S / M / L) shrinks the photo area and is remembered in the browser.
- A **Sort** dropdown (card and table views) lists every sortable field, including Days on Mkt, with an ascending/descending toggle. In multi-sort mode, **+ Add sort** stacks secondary sorts. This stays in sync with table header clicks and is remembered. **Clear sorts** returns to the default (price, high to low). **Date added** still uses the Crexi listing ID as a stand-in; **Days on Mkt** uses the real Crexi `activatedOn` date when one is in the data.
- On cards, the price line reads like **$1.25M / Est. $725k · −42%**. The percentage (and the estimate) is green, yellow, or red as before; a value you typed stays blue/purple.

## Deal score formula

Weighted average of *available* factors only. Weights of skipped factors are dropped and the rest are renormalized so the result stays on a 1–10 scale, rounded to one decimal. Badge colors: green ≥ 7.5, yellow ≥ 5, red below 5.

| Factor | Weight | How it’s scored (points out of 10) |
|---|---|---|
| City / public water & sewer | 20 | Both city/public: 10. Water only / sewer not stated: 6. Stated but not clearly city: 2. Not stated: skipped. |
| Occupancy | 20 | ≥85%: 10. 80–85%: 7. 70–80%: 4. <70%: 1. Not stated: skipped. |
| TOH share of known homes | 20 | Needs both TOH and POH. ≥80% TOH: 10. ≥50%: 7. ≥20%: 4. Below that: 2. Otherwise skipped. |
| 3-mile population | 15 | ≥15k: 10. ≥8k: 8. ≥5k: 6. ≥3k: 3. Below 3k: 1. Missing: skipped. Under ~5,000 is treated as isolated. |
| Cap rate | 10 | ≥10%: 10. ≥8%: 7. ≥6%: 4. Below 6%: 2. Not stated: skipped. |
| Seller financing | 10 | Offered: 10. Seller may consider: 7. Not mentioned: 4 (neutral). Explicitly not offered: 1. |
| Price per pad | 5 | ≤$40k: 10. ≤$60k: 7. ≤$80k: 4. Above that: 2. Needs both price and pads. |

## Estimated value

Est. Value = adjusted NOI ÷ market cap rate. Sources and assumptions live in `est_inputs.json` and are shown in the tooltip. Rebuild that file with `python3 build_est_inputs.py`.

**Adjusted NOI (first match)**
1. The listing’s stated NOI, or net income quoted in the listing text.
2. Stated gross income × (1 − expense ratio), when a gross figure is published.
3. Occupied pads × monthly lot rent × 12 × (1 − expense ratio). Lot rent is the figure on the listing or in notes when one exists; otherwise an area estimate (same-city Crexi comps, then published city comps, then the [RealMobileHomes 2026 state average](https://realmobilehomes.com/average-lot-rent-by-state)). Occupancy is taken from the listing; if it is missing, 85% is assumed and marked low/medium as appropriate.
4. If pads are also unknown, a conservative unit count from the listing text is used when there is one; as a last resort, pads are implied from ask ÷ a same-state median price/pad. A few mixed-use listings with a published cap but no pad count use listing cap × ask as implied NOI and are marked low confidence.

Expense ratio is 35% for TOH-heavy parks on city water and sewer, and 45% if the park is POH-heavy, on well/septic, or the mix is unclear.

**Market cap rate**
- When at least two on-market MHPs in the same state and 3-mile-pop tier have a listed cap between 5% and 13.5%, their median is used.
- Otherwise, if the state has at least three listed caps, that state median is used.
- Otherwise the default tier: rural / small town (3-mile pop under 5,000) 10.5%; small metro / secondary (5,000–50,000) 9%; larger metro / suburban (over 50,000) 7.5%. Missing population uses 9%.
- Add 1% if more than half of the known homes are POH, and 0.5% if utilities are well/septic.

**Purchase Cap** is the same adjusted NOI ÷ the asking price (blank when unpriced). It does not change when you override only the dollar value.

Click Est. Value to type a dollar override, or Market Cap to change the cap rate; Reset returns to the calculated figures. Adel MHC still uses its stated NOI $65,268.

## Updating data

Buy-box data lives in `data/listings.json` (built from `data_listings.json` plus `toh_poh.json`). Saved properties are built from `crexi_saved.csv` into `data/saved.json`.

1. Refresh the Crexi pull in `/workspace/crexi_mhp/` and the classified CSV, or replace `crexi_saved.csv` (and optionally add `crexi_saved_details.csv` with occupancy / TOH / POH / pads).
2. From the project folder (one level above `site/`) run `python3 gen_data.py`.
3. Run `./publish.sh` to push GitHub Pages.

Do not invent prices, occupancy, utilities, pad counts, broker contacts, TOH/POH, or list dates. Use `n/a` or leave blank when the listing does not state them. `listed_dates.json` is rebuilt from `/workspace/crexi_mhp/` (`activatedOn` in `search_results.json` and raw listing JSON) when you run `python3 gen_data.py`.

## Criteria (as of Nov 22, 2026)

Operating MHPs only; RV sites allowed up to 5% of spaces (unknown RV share goes to Missing info); city/municipal water and sewer only; occupancy about 80%+; more than about 5,000 people within 3 miles; priced $800K–$3.8M or unpriced; seller financing only if the listing itself says so; exclude California and the Northeast (ME, NH, VT, MA, RI, CT, NY, NJ, PA).
