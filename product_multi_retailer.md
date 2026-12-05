# Shelf Life: grocery freshness and markdown app

Shelf Life is a university prototype for grocery stores. Employees
record fresh-produce batches, the app estimates remaining freshness, and
progressive discounts are published to a read-only customer preview.

The first demo covers one illustrative EDEKA store. Support for other
retailers, independent stores, and location-based store discovery is a
future direction and is described in its own section near the end. All
inventory, AI assessments, prices, locations, and integrations are
simulated unless explicitly stated otherwise.

## How this document is organised

The main content follows the first four planes of user experience
design. The fifth plane, Surface (visual design), belongs to the design
system and is not covered here.

| Plane | What it settles | Sections |
| --- | --- | --- |
| 1 Strategy | Why the product exists and who it is for | Purpose; Problem and product objectives; Personas and permissions; User needs; Success criteria for the demo; Results and measurement |
| 2 Scope | What the first demo does and does not do | Scope of the first demo; Progressive discount rules; Freshness estimates and condition; Employee inputs; Recommendation logic; AI behaviour; Customer preview and mock retailer sync; Sample data and demo controls; Acceptance criteria |
| 3 Structure | How the parts fit together and how users move through them | Main workflow; Batch and offer states; Screen map and key paths; Data records |
| 4 Skeleton | What is on each screen and how it is arranged | Screens; Navigation; Screen priorities; Wireframes |

Implementation order, Decisions to revisit, Future direction, and
Appendix A follow the four planes.

## What changed in this revision

Restructured on 5 December 2026. No product decisions changed in this
pass.

- **Four planes.** Existing sections are regrouped under 1 Strategy,
  2 Scope, 3 Structure, and 4 Skeleton. Their wording is unchanged.
- **New drafts.** Problem and product objectives, User needs, Success
  criteria for the demo, Screen map and key paths, Navigation, Screen
  priorities, and Wireframes. Each is marked as a draft for review.
- **Decisions to revisit.** Two entries added, on the demo bar and on
  employee access to the Integrations screen.

Revised on 30 November 2026. Developers who worked from the previous
version should note:

- **Name and branding.** The product is called ShelfLife and has its
  own neutral branding. The customer view no longer imitates an EDEKA
  app. EDEKA appears only as the name of the seeded illustrative store.
- **Demo scope.** The first demo is one store. Multi-retailer support
  and store discovery moved to "Future direction" and are not built now.
- **Rating 3 batches.** A batch rated 3 gets the normal phase discount
  once the employee confirms it is suitable. The earlier "10% only"
  limit is removed.
- **Unconfirmed phase.** When a new phase starts and nobody has
  re-checked the batch, the customer preview hides the offer and the
  batch keeps its last confirmed price.
- **Customer discount badge.** The badge shows the actual reduction as a
  whole percentage, rounded down.
- **Shelf-life defaults.** The starter defaults only decide when to
  create a review task. They never set a selling deadline.
- **Data records.** The two record tables are merged into one. Core
  records use neutral retailer and store IDs.
- **New content.** A batch and offer state table, and customer preview
  screens in the screen list.
- **Acceptance criteria.** The earlier "acceptance additions" are merged
  into the numbered list or moved to the future section.

## 1 Strategy

### Purpose

Build a working university demo for one illustrative EDEKA store.
Employees photograph fresh-produce batches and enter delivery dates,
storage conditions, and a condition check. The app estimates remaining
freshness and begins progressive discounts two days before the estimated
selling deadline. Once an employee confirms condition for the current
phase, store-set discounts publish to the Shelf Life customer preview.

The intended business outcome is less unsold food while retaining
revenue. The demo demonstrates the workflow; it does not establish
real-world waste reduction or commercial results.

### Problem and product objectives

*New in the 5 December 2026 restructure. Draft for review.*

The demo rests on a problem hypothesis. It is the team's working
assumption, not a finding from interviews or store data.

- Fresh produce has no printed date, so a markdown depends on someone
  noticing the batch in time.
- A markdown that comes late, or not at all, leaves stock unsold. One
  that comes early or goes too deep gives away revenue.
- Markdowns decided case by case differ between employees and leave no
  record of why a price changed.
- Customers cannot see which produce is reduced until they are standing
  at the shelf.

Product objectives for the first demo:

1. Turn a batch photo and a few structured inputs into a proposed
   selling deadline that an employee confirms.
2. Apply markdowns on a fixed, predictable schedule inside limits the
   store sets, never above 30%.
3. Keep a person accountable for every published price through a
   condition confirmation for each phase.
4. Show customers only offers that were confirmed and successfully
   synced, without overstating the saving.
5. Make clear on every screen what is simulated.

### Personas and permissions

| Persona | Goal | Experience and permissions |
| --- | --- | --- |
| Customer | Find suitable discounted produce at the demo store | Browse live mock offers, prices, eligible batches, and availability in the Shelf Life customer preview; cannot access internal photos or edit offers |
| Employee | Capture batches and act on freshness alerts quickly | Photograph batches, enter supporting information, review estimated freshness, confirm condition, and record stock movements; cannot change store pricing rules |
| Store represented by manager or owner | Reduce unsold stock while controlling revenue and workload | Set discount phases and price limits, inspect results and sync failures, suspend offers, and make logged exceptions |

### User needs

*New in the 5 December 2026 restructure. Draft for review.*

These are assumed needs derived from the personas above. They have not
been validated with real customers, employees, or managers.

| Persona | Need | How the demo responds |
| --- | --- | --- |
| Customer | See which produce is reduced at the store, and by how much, before reaching the shelf | Offer list with original price, current price, and discount badge |
| Customer | Trust that a reduced item is still suitable | An offer appears only after an employee confirms condition for the current phase |
| Customer | Find the reduced batch among newer stock | Batch label or location on the offer detail |
| Customer | Not be misled about the saving | Badge shows the actual reduction, rounded down |
| Employee | Record a batch quickly on a phone | Camera or upload, dropdowns, numeric inputs, and a short checklist |
| Employee | Know which batches need action today | Dashboard attention queue |
| Employee | Know what to do when information is missing or a batch is doubtful | Manual-review path and the decision table |
| Employee | Not carry pricing decisions | Prices come from store rules; the employee confirms condition only |
| Store | Control how deep discounts go | Configurable phases, price floors, and caps within the 30% maximum |
| Store | Avoid extra approval work | No routine manager approval; exceptions only |
| Store | See what happened and why | Batch history, results from recorded transactions, and sync status |
| Store | Stop an offer quickly | Suspend offers and make logged exceptions |

### Success criteria for the demo

*New in the 5 December 2026 restructure. Draft for review.*

The demo succeeds when:

1. The full life of a batch, from capture to sold out, withdrawn, or
   expired, can be shown in one presentation using the demo clock and
   no external credentials.
2. All acceptance criteria in 2 Scope pass.
3. A viewer can tell on every screen what is sample data, simulated AI,
   or a mock integration.
4. Every figure on the results screen traces back to a recorded
   transaction.

These criteria measure whether the demo shows the workflow. They do not
measure waste reduction or commercial results, which the demo cannot
establish (see Purpose).

### Results and measurement

Show units sold after markdown, revenue from those sales, units
discarded, stock remaining near its deadline, and sync success/failure
counts. Calculate metrics from recorded transactions rather than
decorative counters.

Call sales "units sold after markdown," not automatically "food saved."
Real waste avoided requires a credible comparison with what would have
happened without the intervention. If a baseline simulation is added
later, identify its assumptions and distinguish estimated results from
observed demo transactions.

## 2 Scope

### Scope of the first demo

#### Confirmed product decisions

- Serve grocery stores exclusively, using EDEKA as the retailer context
  for the demo.
- Deliver a working university demo with sample inventory and a
  simulated customer offer preview under the Shelf Life name.
- Focus on fresh produce such as apples, rather than requiring a printed
  expiry date.
- Employees submit a batch photo, delivery date, storage conditions, and
  a condition check.
- Use that information to estimate remaining freshness, with an employee
  confirming the proposed selling deadline.
- Begin markdowns two days before that deadline and deepen them in
  progressive phases, with a hard maximum discount of 30%.
- Employees confirm condition for each phase; discounts then publish
  within rules set by the store. Routine manager approval is not
  required.
- Cover three personas: customer, employee, and store represented by its
  manager or owner.

#### Working assumptions

- Use one illustrative EDEKA store, synthetic inventory, EUR, and the
  Europe/Berlin timezone. No real store partnership is implied.
- Use an English interface and a responsive web app. Employee capture
  should work with a phone camera or image upload.
- The customer experience is a separate read-only Shelf Life preview,
  accessible during presentations. It is not a connection to a real
  retailer app or a standalone shopping service.
- Use Shelf Life's own neutral branding. Show the store name as text. Do
  not use retailer logos, colours, or layouts that could suggest
  official affiliation.
- Keep retailer-specific values (retailer name, product mapping, offer
  payload format) in configuration and seeded data rather than
  hard-coded, so another retailer can be added later. The first demo has
  no retailer or store switching.
- Keep apples as the main photo-assessment scenario. Include researched
  fruit/vegetable reference profiles and a few sealed meat/dairy batches
  using label dates; the added profiles do not imply validated image
  models for every food.
- Store managers configure discount percentages, floors, and maximum
  discounts. Employees cannot bypass these rules.
- Require a new condition confirmation for every phase. Old
  confirmations never authorise a later phase.
- Use a demo role switcher rather than production authentication and
  clearly mark all views as demonstrations.

#### Out of scope for the first version

- Restaurants, fast-food operations, and preparation planning.
- More than one retailer or store, retailer-level administration, and
  location-based store discovery (see "Future direction").
- Live retailer APIs, live point-of-sale data, shelf-label hardware, and
  real payment processing.
- Customer sign-in, checkout, reservations, or a standalone consumer
  app.
- Publication without employee condition confirmation or outside
  store-set pricing limits.
- Food-safety certification, guaranteed expiry prediction, automatic
  deadline extension, or diagnosis of invisible contamination.
- Production authentication, billing, and deployment at real stores.
- Proven optimal pricing, verified carbon savings, or measured
  real-world waste reduction.

### Progressive discount rules

The following schedule is an illustrative demo default, not a claim
about retailer policies. Managers can configure thresholds and
percentages within the fixed 30% product-wide cap. The example phase
percentages are 10%, 20%, and 30%.

| Phase | Calendar days until selling deadline | Target discount from original price |
| --- | --- | --- |
| Regular price | More than 2 days | 0% |
| Phase 1 | 2 days | 10% |
| Phase 2 | 1 day | 20% |
| Phase 3 | Deadline day | 30% |
| Removed from sale | After the selling deadline, or flagged unsuitable | No active offer |

- Apply the highest eligible phase when a batch is first added or
  several days are skipped. Require condition confirmation for the
  current phase, without replaying intermediate phases.
- Calculate each phase from the original price. Discounts do not stack
  on earlier discounted prices.
- Enforce a hard 30% maximum discount across settings, price
  calculation, manual exceptions, imports, and outbound offers. Store
  managers can set a lower cap per product but cannot exceed 30%. Also
  honour each product's minimum selling price.
- Calculate prices using integer EUR cents. Round the minimum permitted
  price upward to the next cent so rounding never makes the effective
  discount exceed 30% or a stricter product cap. The final price must be
  at least both the configured floor and `ceil(original_price_cents *
  (100 - effective_cap_percent) / 100)`. Round the proposed phase price
  upward too. Reject invalid floors above the original price.
- For a EUR 2.99 item, the 10%, 20%, and 30% phases produce EUR 2.70,
  EUR 2.40, and EUR 2.10. The actual final reduction is approximately
  29.77%, remaining within the cap.
- In the customer preview, show the actual reduction as a whole
  percentage rounded down, so savings are never overstated. For the EUR
  2.99 item the badges read −9%, −19%, and −29%. Staff views show both
  the target phase percentage and the actual reduction.
- Never increase an already published batch price automatically as part
  of progression.
- Recheck quantity, eligibility, limits, and the current price when
  condition confirmation triggers publication so stale recommendations
  cannot overwrite newer decisions.
- A failed or missing condition check blocks a new markdown. At a phase
  boundary, hide the previous offer from the customer preview until the
  current phase is confirmed. The batch keeps its last confirmed price
  in the meantime. Show the paused state explicitly to employees.
- Confirmation is tied to the batch, phase, and latest assessment
  version. Changed assessment inputs invalidate a pending confirmation.
- If only some items are unsuitable, remove them and update quantity
  before confirming the remaining batch. Record the quantity removed.
- Sold-out and withdrawn batches cannot receive or publish new
  discounts.

### Freshness estimates and condition

- For fresh produce, use an estimated selling deadline rather than
  claiming a manufacturer expiry date or safety guarantee.
- Keep the model estimate, employee-confirmed deadline, and any manager
  exception separate in the data and history.
- End the confirmed deadline day at 23:59:59 in the store timezone for
  the demo.
- Photos cannot reveal every condition within a batch or establish
  microbiological safety. Do not let an estimate override an unsuitable
  condition check.
- Missing, unreadable, or unsupported photos trigger a request for
  another photo or manual assessment. Do not produce a fabricated
  precise date.
- Staff can flag unsuitable goods at any time, removing the offer and
  triggering withdrawal. Do not extend deadlines automatically after
  reassessment.
- When employees disagree with the suggested deadline, they may shorten
  it and record a reason. Extending it requires a logged manager review.
- For sealed meat and dairy demo batches, require the printed
  best-before/use-by date and stated storage instructions. Use those
  fields for markdown timing, not a photo-based life extension. Missing
  or unreadable dates block publication pending manual verification.
- A use-by deadline cannot be extended by an employee, manager,
  reference table, or AI output. For this demo, best-before-labelled
  batches also stop at their printed date as a conservative product
  policy, not a claim that sale afterward is always prohibited.
- Storage outside product instructions or an uncertain cold chain blocks
  automated publication pending review; an in-date label or
  normal-looking photo alone is insufficient.

### Employee inputs

To improve the usefulness of the photo assessment, employees add
structured context that a camera cannot reliably determine. Use
dropdowns, numeric inputs, and a short checklist so the information is
quick to capture on a phone. These inputs inform the estimate and
explain uncertainty; they never override an unsuitable condition, a
printed use-by date, or a cold-chain exception.

#### Common inputs for every product group

Use the same required input structure for every product group.
Product-specific prompts add detail but do not remove the common fields.

- **Storage environment:** refrigerated, cool room, room temperature, or
  humid produce area. Record the approximate temperature in °C when
  known and flag temperatures outside the product profile.
- **Humidity or moisture:** dry, normal, humid, wet/condensation
  present, or unknown. For leafy produce and berries, record visible
  condensation or standing water separately.
- **Time context:** delivery date and time, time since the last
  condition check, and whether the batch was already displayed, opened,
  cut, washed, or repacked. Record harvest, packing, or opening dates
  only when known; never infer them.
- **Product and packaging state:** whole or cut, sealed or opened, and
  any known prior age.
- **Employee freshness rating:** 1–5, where 1 = clearly unsuitable or
  widespread spoilage, 2 = poor and needs urgent action, 3 = acceptable
  but ageing, 4 = good, and 5 = very fresh. Require a short reason for
  ratings 1–2 and allow "not sure" when the batch cannot be judged.
- **Batch coverage:** whether the photo and check represent all of the
  batch, most of it, or only a sample. Require a second photo or manual
  review when the batch is mixed, blocked from view, or visibly
  inconsistent.
- **Visible condition checklist:** mould, leaking or split skin,
  bruising, cuts, pests, unusual discolouration, shrivelling/wilting,
  excessive softness, odour, and packaging damage. Each item is Yes, No,
  or Not checked, with notes and the affected quantity where possible.

The 1–5 rating is an employee observation. It is not a safety score and
is never converted directly into a number of remaining days. Keep it
separate from the model estimate and show both in the history.

#### Produce-specific inputs

Show only the relevant prompts for the selected product. The following
parameters are realistic demo fields and should be stored with the
assessment version.

| Produce type | Additional employee inputs | Useful condition signals |
| --- | --- | --- |
| Whole fruit such as apples, pears, bananas | Ripeness: unripe, ready, ripe, overripe; firmness: firm, slightly soft, soft, very soft; bruised quantity estimate | Skin wrinkling, pressure damage, stem condition, brown spots, leaking, mould, and unusual odour |
| Berries and grapes | Bunch/pack condition; dry, damp, or condensation present; percentage visibly affected; berries still attached to stems where relevant | Mould, leaking juice, crushed fruit, shrivelling, soft spots, and wet packaging |
| Leafy vegetables and lettuce | Crispness: crisp, slightly limp, limp; leaf moisture; trimmed/cut state; approximate affected leaves | Wilting, yellowing, sliminess, browning at cut edges, mould, and standing water |
| Firm vegetables such as carrots, broccoli, cauliflower | Firmness: firm, slightly flexible, soft; crown/flower condition; cut or whole; approximate affected quantity | Florets opening or yellowing, rubberiness, dark spots, cracking, mould, and odour |
| Tomatoes and other cold-sensitive produce | Storage temperature and location; ripeness/colour stage; time held refrigerated if known | Over-softness, wrinkling, chilling damage, splits, leaking, mould, and odour |

For sealed meat and dairy, use the same storage and condition fields
where helpful, but require the printed date and storage instructions.
The employee rating must not extend a use-by date or replace manual
verification.

### Recommendation logic

A discount recommendation is never produced from the shelf-life
catalogue alone. The app first checks whether the batch has enough
reliable history, then combines the employee condition check with the
calendar phase.

#### Starter shelf-life defaults (review timing only)

Add a small, replaceable reference catalogue so the demo can suggest
when an employee should review a batch. The values below are
conservative planning defaults for a correctly stored, unopened or whole
product.

These defaults decide one thing: the day a review task is created. They
are counted from the recorded delivery date when no earlier age is
recorded. They never set or compute a selling deadline, and they are not
safety limits, expiry dates, or guarantees. If harvest/packing age,
cold-chain history, or condition is unknown, the review task still
appears, but the batch follows the manual-review path below rather than
silently restarting the clock.

| Product group | Demo default | Storage assumption | Recommendation use |
| --- | --- | --- | --- |
| Apples, whole | 10 days | Refrigerated / cool produce storage | Start review on day 8; inspect firmness, bruising, mould, and prior age. |
| Pears, ripe | 5 days | Refrigerated after ripening | Start review on day 3; ask for ripeness and softness. |
| Bananas, whole | 7 days | Room temperature, away from excess heat | Start review on day 5; brown skin alone is not rejection. |
| Strawberries and raspberries | 2 days | Refrigerated, dry, unwashed | Review on day 1; any mould or leaking affected units are removed. |
| Grapes | 5 days | Refrigerated, dry and ventilated | Start review on day 3; check stems, soft berries, and mould. |
| Oranges, lemons, and other citrus | 14 days | Cool, dry storage; refrigerate if appropriate | Start review on day 10; inspect softness, mould, and damaged peel. |
| Tomatoes, whole | 5 days | Room temperature / cool, not cold-chilled | Start review on day 3; check ripeness, splits, and leaking. |
| Broccoli and cauliflower | 5 days | Refrigerated, humid but not wet | Start review on day 3; check yellowing, open florets, and odour. |
| Leaf lettuce and leafy greens | 5 days | Refrigerated, humid, protected from standing water | Start review on day 3; check wilting, slime, browning, and mould. |
| Carrots, whole | 10 days | Refrigerated, dry and ventilated | Start review on day 7; check flexibility, shrivelling, and mould. |
| Cucumbers, peppers, and courgettes | 5 days | Cool produce storage; avoid chilling damage | Start review on day 3; check soft ends, splits, and pitting. |
| Mushrooms | 5 days | Refrigerated, breathable packaging | Start review on day 3; check slime, darkening, and odour. |
| Potatoes and onions, whole | 14 days | Cool, dark, dry storage | Start review on day 10; check sprouting, soft spots, and mould. |
| Fresh chicken or turkey | 1–2 days | Sealed and continuously chilled | Use printed use-by date and storage instructions; never extend from this default. |
| Ground meat | 1–2 days | Sealed and continuously chilled, often at 2–4°C | Use printed use-by date; missing date or cold-chain concern blocks automation. |
| Beef, pork, or lamb steaks | 3–5 days | Sealed and continuously chilled | Context only; printed date and employee check control publication. |
| Fresh fish | 1–2 days | Sealed and continuously chilled | Use printed use-by date and product instructions; manual review for uncertainty. |
| Milk, yoghurt, and fresh dairy | Printed date | Unopened and stored according to label | Do not calculate from delivery; use MHD/use-by and storage instructions. |
| Bread and baked goods | 3 days | Room temperature, dry and sealed | Start review on day 2; check mould and staleness; discard mouldy items. |

- **Review rule:** when the demo clock reaches the review day, create a
  freshness task rather than automatically applying a discount. The
  employee must complete the condition check and confirm the proposed
  deadline before any offer is published.
- **Adjustments:** adjust the planning horizon for the employee
  freshness rating, storage deviation, known prior age, and affected
  quantity.
- **Storage:** store each default with product, state, storage
  temperature/range, time origin, source URL, checked date, and
  limitations. Make the catalogue editable by a manager and show the
  source and "demo reference" label in the employee view.

Starter sources: BZfE storage guidance
(https://www.bzfe.de/kueche-und-alltag/kochen/lebensmittel-richtig-lagern),
FoodSafety.gov Cold Food Storage Chart
(https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts),
Verbraucherzentrale meat guidance
(https://www.verbraucherzentrale.de/wissen/lebensmittel/auswaehlen-zubereiten-aufbewahren/fleisch-das-muessen-sie-bei-haltbarkeit-und-lagerung-beachten-58928),
and BZfE date guidance
(https://www.bzfe.de/kueche-und-alltag/kochen/haltbarkeit-von-lebensmitteln).

The fuller reference profiles behind these defaults are in Appendix A.

#### Decision table

| Situation | System response | Employee action | Discount suggestion |
| --- | --- | --- | --- |
| Prior age, storage, and condition are sufficiently known; no red flags | Create a recommendation using the current calendar phase and the product profile | Review the photo, inspect the batch, and confirm the result | 10% at two days before deadline; 20% one day before; 30% on deadline day |
| Prior age or storage history is unknown or contradictory | Do not calculate a discount recommendation; mark the batch "manual review required" | Enter best-known history, complete the full condition check, and set or shorten a deadline | No suggestion until manual review is completed |
| Rating 4–5 and no critical condition flags | Treat the batch as apparently suitable for the current phase, subject to employee confirmation | Confirm the current phase and verify that quantity and price limits are current | Suggest the phase percentage: 10%, 20%, or 30% |
| Rating 3 or mixed condition across the batch | Keep the batch reviewable but lower confidence and identify affected units | Separate or remove unsuitable units, record quantity, and reassess the remaining batch | Suggest the current phase percentage (10%, 20%, or 30%) once the employee confirms the remaining batch is suitable; otherwise no offer |
| Rating 1–2, mould, slime, leakage, abnormal odour, unsafe temperature, or failed checklist | Block publication and queue withdrawal or manager review where appropriate | Remove unsuitable goods and record the reason; do not extend the deadline | No discount suggestion |
| Printed use-by date or required storage instruction is missing, unreadable, or exceeded | Block automated publication | Verify the label and storage manually | No discount suggestion; use the printed date when verified |

The rating selects a review path; it does not change the size of the
discount. The discount always comes from the calendar phase and the
store's rules.

When the employee confirms a suggestion, save the selected percentage,
condition evidence, assessment version, actor, timestamp, and any
quantity removed. If the inputs change, invalidate the suggestion and
require a new review.

### AI behaviour

The primary AI feature is freshness estimation from the image and
supporting information. Progressive phase pricing is a separate
rule-based automation.

- Accept the image, produce type, delivery date, storage condition
  history where known, and employee checklist. Never infer a complete
  storage history from a photo.
- Return a remaining-freshness range, proposed deadline, visible
  observations, limitations, and an explanation of the inputs used. Do
  not invent a confidence percentage.
- Do not equate cosmetic imperfections with unsuitability. Surface
  uncertainty and let the employee inspect the actual batch.
- For a deadline of 10 November, show the first eligible markdown on 8
  November, the next on 9 November, and the final phase on 10 November,
  each subject to a new condition confirmation.
- Define a replaceable image-assessment service. A working image model
  can provide visual observations; any mapping from observations to
  remaining days is a demonstrator assumption until validated against
  labelled produce outcomes.
- The demo must work without external API credentials using
  deterministic sample assessments. Clearly label that mode as simulated
  AI; arbitrary uploaded photos in this mode must receive a
  manual-review fallback rather than a fake image-specific result.
- External image inference, if used, must run through a server-side
  connection with credentials kept out of the browser. Label its
  freshness output as an unvalidated estimate.
- Demand forecasting is optional later work and is not a dependency for
  the first demo.

### Customer preview and mock retailer sync

The intended future destination is a retailer's own customer-app offers;
for the demo configuration that would be the illustrative EDEKA store's.
The university demo uses a mock retailer adapter and the separate
read-only Shelf Life preview. The preview should be familiar as a
grocery-offers interface and explicitly labelled as a university
concept, without implying official affiliation.

- Each outbound offer includes store ID, retailer product mapping,
  batch/offer ID, eligible quantity, original price, discounted price,
  currency, validity window, and update version.
- Scope offers to the eligible batch. A near-expiry batch must not
  silently change the price of all fresh stock with the same product
  code.
- The preview identifies the offer as applying only to the marked batch
  while stock lasts. Employees assign a batch label or location so
  customers can distinguish it from newer stock.
- Customers do not see internal condition checklists, speculative safety
  claims, employee identities, or a guaranteed expiry date.
- The customer preview shows only what was last successfully synced and
  is still within its validity window. An offer whose publication has
  not synced successfully is not shown.
- Show staff the published store price separately from the last
  successfully synced app price. Failed syncs must not appear
  successful.
- Retry the same update safely without creating duplicate offers. A
  newer confirmed phase supersedes older pending price updates.
- When stock reaches zero, the deadline passes, or the batch is
  withdrawn, expire the local offer immediately and send a withdrawal
  update. Make pending or failed withdrawal syncs visible.
- Future real integration requires retailer authorisation, API
  specifications, product mapping, and agreement on how batch-specific
  offers are represented. These are dependencies, not assumed
  capabilities.
- Shelf-label and checkout synchronisation are outside the demo.
  Customer preview prices do not imply a real till price change.

### Sample data and demo controls

- Seed apple batches with varied conditions and ages, plus example
  strawberries, grapes, pears, carrots, broccoli, and lettuce. Add
  sealed chicken, beef, milk, and yoghurt batches with explicit
  fictional label dates. Keep unsupported image assessments in manual or
  clearly simulated mode.
- Include a produce batch delivered today that was already several days
  old, an unknown-history batch, and a sealed meat batch with a printed
  deadline earlier than a generic reference interval would suggest.
- Include all phases, a paused batch, a rating-3 batch, low stock,
  sold-out stock, an unsuitable batch, a price-floor restriction, and a
  batch with insufficient assessment information.
- Include sample photos with known demo assessments, an unreadable-photo
  case, and an unsupported-produce case. Clearly identify all assessment
  outputs and inventory as sample data.
- Provide actions to advance the clock by one day, record sales, record
  disposal, simulate sync failure, retry sync, and restore the original
  dataset.
- Seed dates relative to a fixed scenario start date so the
  demonstration remains repeatable.
- Never use fictional interview material from earlier coursework as
  validated customer research or genuine training data.

### Acceptance criteria

1. An employee can capture/upload a photo, provide the required
   delivery/storage/checklist inputs, and save a batch across page
   refreshes.
2. The app presents a labelled freshness estimate and requires review of
   the proposed deadline. Missing or unsupported image inputs receive a
   fallback.
3. The first markdown becomes eligible exactly two calendar days before
   the confirmed deadline; the next phases occur one day before and on
   that day.
4. Each phase requires a fresh employee condition confirmation, then
   publishes the store-set price without routine manager approval.
5. Unsuitable or unconfirmed condition blocks publication. Only the
   manager can change rules or authorise logged exceptions.
6. Percentages use the original price and do not compound. No effective
   discount exceeds 30%, including after rounding, manual changes, and
   sync. Verify EUR 2.99 becomes no less than EUR 2.10 at the final
   phase; reject attempts to configure 31% or bypass a stricter product
   floor/cap. Input changes invalidate stale confirmations.
7. Successful mock sync updates the matching customer offer. Failures
   show a clear error, can be retried without duplication, and never
   appear successful.
8. Separate batches of the same product retain distinct quantities,
   assessments, prices, and offers.
9. Sold-out, withdrawn, past-deadline, or paused offers become inactive
   and queue a customer-preview withdrawal. Failed syncs are visible;
   the preview independently honours validity end times.
10. Sales and disposal update stock and metrics consistently. Unit
    measures remain consistent for weighed and countable products.
11. Customer, employee, and store-manager views expose only their
    relevant actions. The main workflow works on a phone-sized screen.
12. Demo reset restores the original scenario. Sample AI responses and
    simulated integration are clearly labelled throughout.
13. Every reference profile preserves its source, conditions, and time
    origin. The application never resets a household storage interval at
    a retail delivery date, and no selling deadline is computed from a
    starter default.
14. Meat/dairy dates govern those offers; missing dates and cold-chain
    exceptions block automated publication. No image output extends a
    printed use-by date.
15. Batches entering the app with fewer than two days left jump to the
    eligible phase after condition confirmation. No earlier phase or
    discount above 30% is invented to compensate.
16. A batch rated 3 receives the current phase percentage once
    unsuitable units are removed and the employee confirms the
    remainder. It is not limited to 10%.
17. When a new phase starts without confirmation, the customer preview
    hides the offer, the batch keeps its last confirmed price, and staff
    see a re-check task. Confirming publishes the new phase price.
18. The customer discount badge shows the actual reduction as a whole
    percentage rounded down. A EUR 2.99 item shows −9%, −19%, and −29%
    across the three phases.
19. The customer preview shows only active offers whose latest
    publication synced successfully. Sold-out, withdrawn, expired,
    paused, and never-synced offers do not appear.
20. The customer preview carries the Shelf Life name and a
    university-concept label, and uses no retailer logos or brand
    styling.

## 3 Structure

### Main workflow

1. Employee selects a product and creates or opens a batch, recording
   quantity and unit of measure.
2. Employee takes or uploads a photo, enters the delivery date and
   storage conditions, and completes a condition checklist covering
   visible damage, discolouration, mould, and firmness where
   appropriate.
3. The freshness component returns an estimated remaining-life range, a
   proposed selling deadline, an explanation, and any missing
   information. The employee confirms or shortens the proposed deadline;
   extending it requires a logged manager review.
4. The app schedules the first discount for two days before the
   confirmed deadline. An already-eligible batch enters the appropriate
   current phase immediately.
5. When a phase becomes eligible, the employee inspects the batch again.
   A suitable condition confirmation triggers the configured price and
   outbound mock update without a separate manager approval.
6. After a successful mock sync, customers see the eligible batch offer
   in the Shelf Life preview. Failures remain visible to staff and can
   be retried.
7. Employees record sales, remove unsuitable units, or withdraw the
   batch. Moving the demo clock forward shows later phases requiring a
   new condition check.

### Batch and offer states

Use one state model across all views. Staff and customers see different
things for the same state.

| State | When it applies | Staff view | Customer preview |
| --- | --- | --- | --- |
| Regular price | More than two days before the confirmed deadline | Original price and the date of the first phase | No offer |
| Manual review required | History is unknown or contradictory, the photo is missing or unsupported, a required label date is missing, or storage is outside instructions | Blocked, with a list of what is missing | No offer |
| Check due | A phase is eligible and has not been confirmed; no earlier offer exists | Task in the attention queue | No offer |
| Live | Phase confirmed, price published, sync succeeded | Phase, price, and sync status | Offer shown |
| Sync pending or failed | Phase confirmed and price published in store, but the outbound update has not succeeded | Published store price and last successfully synced app price shown separately, with retry | Last successfully synced offer while it is still valid; otherwise no offer |
| Paused | A new phase has started and has not been confirmed | "Re-check due"; the batch keeps its last confirmed price | Offer hidden |
| Sold out | Remaining quantity is zero | Closed | Offer removed |
| Withdrawn | Flagged unsuitable or withdrawn by staff | Closed, with the recorded reason | Offer removed |
| Expired | The selling deadline has passed | Removed from sale | Offer removed |

Implementation notes:

- Give each published phase a validity window that ends when the next
  phase begins, or at the deadline for the last phase. The preview
  honours that end time on its own, so a paused offer disappears even if
  the hide update fails to sync.
- Pausing never raises or resets the batch price. The last confirmed
  price stays on the batch until the employee confirms the new phase,
  withdraws the batch, or the deadline passes.
- Confirming the new phase publishes the new price as a new update
  version for the same batch offer.

### Screen map and key paths

*New in the 5 December 2026 restructure. Draft for review.*

The demo role switcher selects one of three views. Each view reaches
only the screens listed under it.

```
Role switcher (demo only)
|
+-- Employee
|     +-- Dashboard
|     |     +-- Batch details
|     |           +-- Capture and condition check
|     +-- Inventory
|           +-- Batch details
|           +-- Add batch --> Capture and condition check
|
+-- Store manager
|     +-- Dashboard, Inventory, Batch details (as for the employee)
|     +-- Integrations
|     |     +-- link to the customer preview
|     +-- Results and settings
|
+-- Customer
      +-- Offer list
            +-- Offer detail
```

| Task | Persona | Path |
| --- | --- | --- |
| Add a new batch | Employee | Inventory → Add batch → Capture and condition check → review assessment → confirm deadline → Batch details |
| Confirm a phase | Employee | Dashboard → Batch details → Capture and condition check → confirm → Batch details, now Live or Sync pending |
| Re-check a paused offer | Employee | Dashboard → Batch details → Capture and condition check → confirm → Batch details |
| Record a sale or remove units | Employee | Dashboard or Inventory → Batch details → record stock movement |
| Withdraw a batch | Employee | Batch details → withdraw, with a reason |
| Retry a failed sync | Employee or manager | Dashboard → Batch details → retry. The manager can also retry from Integrations |
| Change discount rules | Manager | Results and settings → discount rules and price limits |
| Review a deadline extension | Manager | Dashboard → Batch details → logged exception |
| Browse offers | Customer | Offer list → Offer detail → back to the list |

Assumptions in this map, to confirm:

- The manager view includes everything in the employee view.
- Employees see sync status and retry on Batch details. The
  Integrations screen is shown to the manager only.

### Data records

| Record | Essential information |
| --- | --- |
| Retailer | ID, name, display name for the customer preview, offer payload format, demo status. One seeded row in the first demo |
| Store | ID, retailer ID, name, timezone, currency, discount settings. One seeded row in the first demo |
| Product | ID, barcode or SKU, name, category, original price, price floor, maximum discount capped at 30%, retailer product mapping, freshness reference profile ID, assessment mode |
| Batch | ID, product/store IDs, quantity received and remaining, delivery date, known harvest/packing/opening dates, printed date and date type, sealed/opened state, storage details and temperatures, unit, photo reference, batch label or location, assessment version, estimated freshness range, confirmed selling deadline, deadline basis, condition, state, current published price and phase |
| Freshness reference profile | Food, state, storage conditions, source time origin, published interval and unit, source URL, research date, household/commercial context, eligible assessment mode; unknown values remain null |
| Assessment | Batch, image reference, input details, simulated/model/manual mode, observations, remaining-life range, proposed deadline, limitations, reviewer, timestamp |
| Recommendation | Batch, eligible phase, proposed price, assessment explanation, creation time, status, input version |
| Decision | Recommendation, actor role, action, condition check result, deadline confirmation or exception, resulting price, reason if needed, timestamp |
| Stock movement | Batch, quantity, sale/disposal/correction type, timestamp, disposal reason, revenue where applicable |
| Sync event | Offer/update IDs, destination, payload version, pending/success/failed status, attempts, timestamps, failure reason |

Persist changes across page refreshes. For a single-user demo, browser
storage or a small local database is acceptable; production concurrency
and security are outside scope.

## 4 Skeleton

### Screens

#### Staff screens

| Screen | Required contents |
| --- | --- |
| Dashboard | Attention queue, condition checks due, paused offers, near-deadline stock, failed syncs, and links to batches |
| Inventory | Search and filter by product, category, phase, date, and status; add or edit a sample batch |
| Batch details | Product and batch information, quantity, photo, delivery and storage details, freshness range, confirmed deadline, prices, state, explanation, and history |
| Capture and condition check | Camera/upload, delivery date, storage details, checklist, assessment review, and confirm-or-withdraw actions |
| Integrations | Mock retailer outbound updates, payload preview, status, retry, and link to the read-only customer view |
| Results and settings | Recorded sales/disposals, discount rules, price limits, role switcher, demo clock, and reset |

#### Customer preview screens

| Screen | Required contents |
| --- | --- |
| Offer list | Store name, university-concept label, and active offers. Each offer shows a product image, original and current price, discount badge, unit basis, availability, and offer validity. Show a clear empty state when there are no active offers |
| Offer detail | The same information plus the batch label or location, and a note that the offer applies only to the marked batch while stock lasts. No reservation or checkout |

The preview opens on the illustrative store; there is no store selection
in the first demo. Use a catalogue or sample product image, never the
employee's batch photo. Show availability in approximate terms such as
available or limited rather than precise stock figures.

Use readable cards and prominent actions on mobile. Display urgency
through text as well as colour. Provide empty states, validation
messages, and clear feedback after actions.

### Navigation

*New in the 5 December 2026 restructure. Draft for review.*

- **Demo bar.** Every view has a bar at the top with a "Demo" label,
  the current role with the role switcher, and the demo date with a
  one-day advance. It keeps every view marked as a demonstration and
  lets a presenter change role or date from any screen, including the
  customer preview. The Screens table lists the role switcher and demo
  clock under Results and settings; reset stays there.
- **Staff navigation.** A bottom tab bar on a phone, and side or top
  navigation on wider screens. Employee tabs are Dashboard and
  Inventory. Manager tabs are Dashboard, Inventory, Integrations, and
  Results and settings.
- **Batch details and Capture and condition check.** Both open from a
  task or a list and carry a back link to where the user came from.
- **Capture and condition check.** A sequence of five short steps with
  one main action each: photo, delivery and storage, condition check,
  assessment review, and confirm or withdraw.
- **Customer preview.** No tab bar. A header carries the Shelf Life
  name, the store name as text, and the university-concept label. Offer
  detail has a back link to the list.

### Screen priorities

*New in the 5 December 2026 restructure. Draft for review.*

What each screen puts first, and its main action.

| Screen | Shown first | Main action |
| --- | --- | --- |
| Dashboard | Attention queue, most urgent first: checks due and paused offers, then failed syncs, then near-deadline stock | Open the batch or start the check |
| Inventory | Search and filters, then batch cards with product, batch label, state, and deadline | Add batch |
| Batch details | Product, batch label, state, current price, and selling deadline | Depends on the state (see below) |
| Capture and condition check | The current step and its inputs | Next; confirm or withdraw on the last step |
| Integrations | Failed and pending updates before successful ones | Retry |
| Results and settings | Results figures, then discount rules and price limits | Save rules |
| Offer list | Active offers with product, current price against original, and discount badge | Open an offer |
| Offer detail | Price, discount badge, validity, and batch label or location | None; read-only |

Main action on Batch details by state:

| State | Main action |
| --- | --- |
| Regular price | None; the date of the first phase is shown |
| Manual review required | Complete review |
| Check due | Check condition |
| Live | Record sale; remove units and withdraw are secondary |
| Sync pending or failed | Retry sync |
| Paused | Re-check condition |
| Sold out, Withdrawn, Expired | None; history only |

### Wireframes

*New in the 5 December 2026 restructure. Draft for review.*

Low-fidelity layouts at phone width. Product names, batch labels,
dates, and prices are illustrative. Visual styling belongs to the
design system.

#### Dashboard (employee)

```
┌──────────────────────────────────────┐
│ DEMO  [Employee v]   8 Nov  [+1 day] │
├──────────────────────────────────────┤
│ Needs attention (3)                  │
│                                      │
│ Apples - Batch A-03                  │
│ Check due - Phase 1 (10%)            │
│ Deadline 10 Nov         [Check now]  │
│                                      │
│ Strawberries - Batch S-01            │
│ Re-check due - offer paused          │
│ Deadline 8 Nov          [Check now]  │
│                                      │
│ Pears - Batch P-02                   │
│ Sync failed                 [Retry]  │
├──────────────────────────────────────┤
│ Near deadline (2)            View >  │
├──────────────────────────────────────┤
│ [Dashboard]      Inventory           │
└──────────────────────────────────────┘
```

#### Batch details (check due)

```
┌──────────────────────────────────────┐
│ DEMO  [Employee v]   8 Nov  [+1 day] │
├──────────────────────────────────────┤
│ < Dashboard                          │
│ Apples - Batch A-03                  │
│ Shelf 2, left crate                  │
│ State: CHECK DUE (Phase 1)           │
├──────────────────────────────────────┤
│ Original price            EUR 2.99   │
│ Current price             EUR 2.99   │
│ Phase 1 price             EUR 2.70   │
│ Target 10% - actual 9.7%             │
│ Selling deadline            10 Nov   │
├──────────────────────────────────────┤
│ [        Check condition         ]   │
├──────────────────────────────────────┤
│ Freshness estimate (simulated AI)    │
│ 2-3 days remaining                   │
│ Explanation and limitations      >   │
├──────────────────────────────────────┤
│ Quantity      18 of 40 kg remaining  │
│ Delivery and storage             >   │
│ Photo                            >   │
│ Sync status                      >   │
│ History                          >   │
├──────────────────────────────────────┤
│ [Dashboard]      Inventory           │
└──────────────────────────────────────┘
```

#### Capture and condition check (step 3 of 5)

```
┌──────────────────────────────────────┐
│ DEMO  [Employee v]   8 Nov  [+1 day] │
├──────────────────────────────────────┤
│ < Batch A-03           Step 3 of 5   │
│ Condition check                      │
├──────────────────────────────────────┤
│ Freshness rating                     │
│  1    2    3   [4]   5    Not sure   │
│                                      │
│ Visible condition     Yes  No  n/c   │
│ Mould                 ( ) (x) ( )    │
│ Bruising              (x) ( ) ( )    │
│   Affected quantity   [ 2 kg    ]    │
│ Leaking or split skin ( ) (x) ( )    │
│ ... remaining checklist items        │
│                                      │
│ Batch coverage                       │
│ [ Most of the batch            v ]   │
│                                      │
│ Notes                                │
│ [                                ]   │
├──────────────────────────────────────┤
│ [ Back ]                  [ Next ]   │
└──────────────────────────────────────┘
```

#### Offer list (customer preview)

```
┌──────────────────────────────────────┐
│ DEMO  [Customer v]   8 Nov  [+1 day] │
├──────────────────────────────────────┤
│ Shelf Life                           │
│ EDEKA (illustrative store)           │
│ University concept. Not an           │
│ official retailer app.               │
├──────────────────────────────────────┤
│ [image]  Apples                -9%   │
│          EUR 2.70   was EUR 2.99     │
│          per kg - Available          │
│          Valid until 8 Nov, 23:59    │
│                                      │
│ [image]  Grapes               -19%   │
│          EUR 2.80   was EUR 3.49     │
│          per 500 g pack - Limited    │
│          Valid until 8 Nov, 23:59    │
├──────────────────────────────────────┤
│ Empty state, when no offers:         │
│ "No reduced offers right now."       │
└──────────────────────────────────────┘
```

#### Offer detail (customer preview)

```
┌──────────────────────────────────────┐
│ DEMO  [Customer v]   8 Nov  [+1 day] │
├──────────────────────────────────────┤
│ < Offers                             │
│ [        catalogue image         ]   │
│                                      │
│ Apples                        -9%    │
│ EUR 2.70   was EUR 2.99   per kg     │
│ Available                            │
│ Valid until 8 Nov, 23:59             │
├──────────────────────────────────────┤
│ Where to find it                     │
│ Batch A-03 - Shelf 2, left crate     │
├──────────────────────────────────────┤
│ Applies only to the marked batch,    │
│ while stock lasts.                   │
├──────────────────────────────────────┤
│ University concept. Prices shown     │
│ here are a demonstration.            │
└──────────────────────────────────────┘
```

## Implementation order

1. Seed the retailer and store configuration, apple batches, sample
   photos, persistence, the three persona views, and the demo clock.
2. Capture workflow, supporting inputs, mock assessment service, and
   employee deadline review.
3. Review tasks from the shelf-life defaults, two-day discount trigger,
   progressive phase engine, batch and offer states, store rules, and
   employee confirmation gates.
4. Mock retailer adapter, Shelf Life customer preview, sync
   failures/retries, paused offers, and offer withdrawals.
5. Transaction-based results, mobile usability, optional real
   image-model connection, and acceptance checks.

## Decisions to revisit

- Visual identity for Shelf Life and the final interface language.
- Whether to adjust the provisional 10%, 20%, and 30% phases; the 30%
  maximum is fixed.
- Whether offer validity should end at store closing time rather than
  23:59:59.
- Whether the per-phase re-check can use a shorter input set than the
  first capture.
- How many researched produce profiles to demonstrate beyond apples and
  which sealed meat/dairy examples to include.
- Whether the assignment requires a live image model or permits
  explicitly simulated assessments.
- Image model/provider, labelled evaluation data, and how to validate
  freshness estimates before any real deployment.
- Technical stack, hosting, and any future authorised retailer
  connection.
- Whether the role switcher and demo clock also sit in a persistent
  demo bar on every view (see Navigation), or only in Results and
  settings. Added in the 5 December restructure.
- Whether employees can open the Integrations screen, or only see sync
  status and retry on a batch (see Screen map and key paths). Added in
  the 5 December restructure.

## Future direction: multi-retailer platform and store discovery

Nothing in this section is built in the first demo. It records the
intended direction so that demo decisions do not block it.

### Multi-retailer platform

The platform should support different grocery retailers and independent
stores. EDEKA is one illustrative retailer configuration for the
university demo, not a platform-wide dependency. Freshness assessment,
batch logic, discount limits, and employee confirmation are shared
capabilities; retailer branding, product mapping, pricing, store rules,
integrations, and customer store discovery are configurable.

- Separate retailer, store, product, and batch records. A retailer owns
  its brand and integration settings; a store owns its address,
  coordinates, timezone, opening hours, local rules, and inventory; a
  product can have different retailer mappings, names, prices, and
  units; each batch remains store-specific.
- Core records reference `retailer_id`, `store_id`,
  `retailer_product_mapping`, `retailer_offer_format`, `store_location`,
  and `customer_selected_store` rather than EDEKA-specific fields. The
  first demo already uses neutral retailer and store IDs; the remaining
  fields arrive with this work. EDEKA stays as seeded demo data,
  labelled as an illustrative configuration.
- Each retailer or store can configure discount phases, lower maximum
  discounts, minimum selling prices, manager-approval rules, eligible
  categories, currencies, languages, VAT display, units, batch labels,
  and integration behaviour. The platform-wide maximum discount remains
  30%.
- Offers stay scoped to a store and batch. Identical products in
  different stores or batches retain separate quantities, prices,
  assessments, offer IDs, and histories.

### Location-based customer store suggestions

Customers may discover nearby stores using approximate location, GPS
permission, postcode, city, or a manually selected store. Location is
optional. The app should explain why it requests location, provide a
manual fallback, and avoid retaining precise coordinates unless the user
explicitly allows it.

- Support GPS permission, approximate location, postcode/city search,
  and manual store selection. If permission is denied or unavailable,
  continue with the manual search flow.
- Let the customer choose a search radius such as 2 km, 5 km, or 10 km
  and remember a preferred store only when the customer chooses to do
  so.
- Rank stores primarily by product availability, then distance or travel
  time, offer relevance, opening status, and customer preference. Do not
  recommend a much farther store only because its discount is slightly
  larger.
- Show retailer name, store name, distance, opening status, active offer
  count, product availability, and last-updated time. Show a clear
  no-results state when no suitable store is nearby.
- Do not expose internal condition checklists, speculative safety
  claims, employee identities, or precise stock figures that could be
  misleading. Use approximate availability such as limited, available,
  or sold out where appropriate.
- Handle location and offer freshness separately: a store can be nearby
  but its offer may have expired, sold out, failed to sync, or become
  unavailable while the customer is viewing it.

### Additional records for this work

The demo's Retailer and Store records are simpler versions of the first
two rows.

| Record | Essential information |
| --- | --- |
| Retailer | ID, name, brand settings, supported languages/currencies, discount policy, integration configuration, and demo/live status |
| Store location | Store ID, retailer ID, address, latitude/longitude or geocoded area, timezone, opening hours, temporary closure status, and accessibility notes where relevant |
| Customer location preference | Permission state, approximate area or postcode, selected radius, preferred stores, selection method, and retention choice; do not require precise coordinates |
| Retailer product mapping | Internal product ID, retailer SKU/barcode, retailer name, category, unit basis, packaging, tax display, and mapping status |
| Store ranking result | Customer query area, eligible stores, distance/travel estimate, availability signal, ranking factors, timestamp, and result expiry |
| Integration configuration | Retailer/store destination, authentication reference, payload format, supported operations, sync status, and failure policy |

### Acceptance criteria for this work

- A store manager can configure a retailer identity, store details,
  opening hours, products, price rules, and offer visibility without
  changing the shared freshness logic.
- A customer can select or change a store using GPS, approximate
  location, postcode/city, or manual selection. Denying location
  permission does not block browsing.
- Customer results show only active, successfully synced offers for the
  selected store and remove sold-out, withdrawn, expired, or failed-sync
  offers from the active view.
- The platform can seed at least two retailers and multiple stores with
  different products, prices, opening hours, and offers while keeping
  each batch and offer separate.

### Open questions for this work

- Whether retailer-level settings need their own administrator role,
  separate from the store manager.
- Whether customers start from a store or from a product search. Ranking
  stores by product availability assumes a product search.
- Whether each retailer's manager-approval rules can override the demo
  default of no routine approval.

## Appendix A: shelf-life reference research

Research checked on 28 October 2026. This is a starter reference
catalogue for the university demo, not EDEKA policy, validated
commercial shelf-life data, or training labels for the image model. Most
sources describe household storage after purchase, while some
horticultural sources begin at harvest. Neither can be applied as a
fresh countdown from store delivery without knowing prior age and
handling.

Intervals below are paraphrased from the linked sources. “Up to” values
are upper guidance bounds, not guaranteed minimums. A single value is an
approximate guide, not an exact expiry date. Ripeness, cultivar,
packaging, temperature, humidity, and previous handling can change
results.

### Fruit reference profiles

| **Food and state** | **Published storage guidance** | **Storage conditions and time origin** | **Application interpretation** | **Source** |
| --- | --- | --- | --- | --- |
| Apples, whole | Up to about 1 month | Household refrigerator, in a plastic bag; not a period measured from harvest or store delivery | Quality reference only; record variety and prior condition. Do not assign every delivery another month. | [Purdue FoodLink apple](https://extension.purdue.edu/foodlink/food.php?food=apple) |
| Strawberries, whole and unwashed | Up to 2 days | Cool place or refrigerator vegetable compartment; household post-purchase guidance, stems retained and damaged berries removed | Already very short-lived batches may enter the first or a later discount phase immediately. | [BZfE strawberries](https://www.bzfe.de/kueche-und-alltag/vom-acker-bis-zum-teller/erdbeeren/erdbeeren-vom-einkauf-in-die-kueche) |
| Grapes, whole and unwashed | Up to 5 days | Household refrigerator, loosely held in a bag or paper towel | Inspect individual fruit and stems; do not treat one visible surface as representative of the full batch. | [Purdue FoodLink grape](https://www.extension.purdue.edu/foodlink/food.php?food=grape) |
| Pears, ripe | Up to 5 days refrigerated; 1–4 days at room temperature after ripening | Ripeness is the starting condition; unripe fruit first ripens at room temperature | Record ripeness explicitly; the ripe interval is not an interval for newly harvested or unripe pears. | [Purdue FoodLink pear](https://www.extension.purdue.edu/foodlink/food.php?food=pear) |
| Bananas, whole | About 1 week | Household pantry around 16°C; ripeness and ethylene exposure matter | Brown skin spots are not alone proof of unsafe fruit. No universal seven-day delivery timer. | [Verbraucherzentrale NRW banana](https://www.verbraucherzentrale.nrw/richtiglagern/banane) |

### Vegetable reference profiles

| **Food and state** | **Published storage guidance** | **Storage conditions and time origin** | **Application interpretation** | **Source** |
| --- | --- | --- | --- | --- |
| Carrots, whole | Usually at least 7–10 days | Household refrigerator vegetable compartment; packaging and condensation affect storage | This is a guide, not a ten-day upper safety limit or retail deadline. | [Federal Agriculture Information Centre carrots](https://www.landwirtschaft.de/einkauf/lebensmittel/pflanzliche-lebensmittel/moehren) |
| Broccoli | 5–6 days | Household refrigerator, bag with a damp cloth; post-market storage guidance | Use this reference profile consistently; do not mix it with longer ideal post-harvest intervals. | [Purdue FoodLink broccoli](https://extension.purdue.edu/foodlink/food.php?food=broccoli) |
| Head lettuce, unwashed | 5–7 days | Household refrigerator at approximately 0–4°C, moisture-resistant wrap or container | Whole-head profile only, not ready-cut bagged salad. | [NDSU Food Storage Guide, printed p. 8, hosted by Purdue](https://www.extension.purdue.edu/extmedia/HHS/HHS-785-W.pdf) |
| Cauliflower | About 1 week | Household refrigerator at approximately 0–4°C | Post-purchase household guide, not commercial controlled-atmosphere storage. | [NDSU Food Storage Guide, printed p. 8](https://www.extension.purdue.edu/extmedia/HHS/HHS-785-W.pdf) |
| Ripe red tomatoes, whole | About 5 days | Horticultural post-harvest guidance: cool, around 13°C, in perforated bags; source discourages cold refrigeration | Keep separate from household refrigerator profiles. Do not imply the period starts again at delivery. | [University of Minnesota vegetable storage](https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/harvesting-and-storing-home-garden-vegetables) |

German BZfE guidance also distinguishes cold-sensitive produce from
refrigerator-suitable produce. Do not use one refrigeration rule for all
vegetables. Apples should be kept away from ethylene-sensitive produce.
[BZfE storage
guidance](https://www.bzfe.de/kueche-und-alltag/kochen/lebensmittel-richtig-lagern),
[BZfE
apples](https://www.bzfe.de/kueche-und-alltag/vom-acker-bis-zum-teller/aepfel/aepfel-vom-einkauf-in-die-kueche).

### Meat reference profiles

All four intervals in this table are US household refrigerated-storage
guidance at 4°C or below, not permitted German supermarket display
periods. Actual package instructions can require colder storage, and
packaging can change shelf life. Do not use these intervals to replace
printed use-by dates or approved store procedures. Source for all four:
[FoodSafety.gov Cold Food Storage
Chart](https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts),
reviewed 19 September 2023.

| **Food and state** | **Published household refrigerated interval** | **Use in the demo** |
| --- | --- | --- |
| Raw chicken, whole or pieces | 1–2 days | Reference context only; sealed demo pack uses its explicit fictional use-by date and storage instructions. |
| Raw ground beef or other ground meat | 1–2 days | Do not apply this as a blanket allowance for freshly minced meat in Germany; retail handling and packaging differ. |
| Raw beef steak or roast | 3–5 days | No inference about safety or extra days from a photo. |
| Raw pork chops or roast | 3–5 days | Keep raw and cooked profiles distinct; printed pack date controls the offer. |

### Dairy reference profiles

| **Food and state** | **Published guidance** | **Context and use in the demo** | **Source** |
| --- | --- | --- | --- |
| Milk, opened | About 3 days refrigerated after opening | Household consumption reference only. Opened retail packs are not eligible for offers in this demo; unopened packs use their printed date. | [BZfE milk](https://www.bzfe.de/kueche-und-alltag/vom-acker-bis-zum-teller/milch/vom-einkauf-in-die-kueche) |
| Yoghurt | 7–14 days refrigerated | NSF household guidance from purchase at about 4.4°C; source does not distinguish opened/unopened, so do not invent that field. Sealed retail packs use their MHD. | [NSF cold storage](https://www.nsf.org/consumer-resources/articles/cold-frozen-food-storage) |
| Hard cheese, such as Swiss | 3–4 weeks refrigerated | NSF purchase-based household guidance, not time from manufacture; opening state unspecified. Retail pack date controls. | [NSF cold storage](https://www.nsf.org/consumer-resources/articles/cold-frozen-food-storage) |
| Soft cheese, such as Brie | About 1 week refrigerated | NSF purchase-based household guidance; distinguish this profile from hard cheese and follow the retail pack date. | [NSF cold storage](https://www.nsf.org/consumer-resources/articles/cold-frozen-food-storage) |
| Cottage cheese | About 1 week refrigerated | NSF purchase-based household guidance; storage at about 4.4°C. This is not a generic shelf life for every fresh cheese. | [NSF cold storage](https://www.nsf.org/consumer-resources/articles/cold-frozen-food-storage) |

### How research affects application logic

1.  Save each profile’s source URL, checked date, food state, storage
    conditions, time origin, interval unit, and limitations. Preserve
    approximate and upper-bound qualifiers; do not force every entry
    into an exact number of days.
2.  For produce, use reference profiles as explanatory context. A photo,
    delivery date, and generic table cannot validate remaining life. In
    the university demo, use labelled sample assessments or manual
    review; known packing/harvest dates can add context but do not
    establish guaranteed shelf life.
3.  Never compute
    `selling_deadline = delivery_date +
    published_household_storage_days`.
    If pre-delivery age or conditions are unknown, record that
    uncertainty rather than restarting the clock.
4.  For sealed meat and dairy, collect the printed date, its type,
    packaging state, and required storage conditions. Photo input may
    assist label reading, subject to employee verification; it cannot
    establish or extend the safe life of these foods.
5.  Follow German date distinctions: MHD is a quality date, whereas
    goods cannot be sold after the use-by date. The demo conservatively
    removes both types at their printed deadline; this is stricter than
    the general treatment of MHD, not an assertion that MHD and use-by
    mean the same thing. [LAVES date
    guidance](https://www.laves.niedersachsen.de/startseite/lebensmittel/lebensmittelhygiene/verbrauchertipps_zum_umgang_mit_lebensmitteln/das-mindesthaltbarkeitsdatum-und-das-verbrauchsdatum-108368.html).
6.  Start phase 1 two days before the applicable confirmed deadline.
    Short-lived batches arriving with less time jump directly to the
    eligible phase after condition confirmation; never extend their
    deadline to fit a three-phase sequence.
7.  All categories use the same 30% absolute maximum. For example, a
    fictional sealed milk batch with an MHD of 10 November is eligible
    for 10% on 8 November, 20% on 9 November, and 30% on 10 November,
    subject to condition and storage checks. This date is invented demo
    data, not calculated from the opened-milk interval.
