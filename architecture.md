# Architecture: Shelf Life prototype

This describes the prototype as it is implemented today: a static browser app in `public/`, published with GitHub Pages, that staff can use to photograph products, complete a manual freshness check and save records on their own device — online or offline.

An earlier version of this document described a FastAPI/SQLite prototype with a server-side discount feed. That design was not built. The current app keeps all data in the browser and has no backend; this document replaces that description.

---

## 1. What the prototype proves

1. Staff can photograph a product, identify it manually, complete the freshness check and save a monitored record in under a minute.
2. The app suggests a discount from configurable demo rules, and nothing is offered to customers until staff approve it.
3. Products on hold, needing immediate inspection, or past a use-by date cannot be approved for sale.
4. After one online visit, the staff logging workflow works on the same device with no internet connection, and saved records and photos survive an offline reload.
5. Customers can see approved demo offers per store, with a stable four-digit reference code.

## 2. Scope

**In scope**

- Static hosting on GitHub Pages under the repository path `/ESCP-2627DT-A3/`
- Offline use of the staff workflow on a device that has opened the app online once
- Camera capture or photo upload, manual product identification, manual freshness check, discount suggestion and approval
- Product records and photos stored in that browser only (same device, same browser)
- Privacy & Data controls: export, photo removal, draft discard, clearing all Shelf Life data

**Out of scope**

- Cross-device or cross-browser sync, shared databases, or any new backend
- Background sync or queued uploads (nothing is uploaded, online or offline)
- AI photo analysis in the capture workflow (the retained server adapter is not called)
- Production authentication; demo accounts are public fixtures
- Offline maps and brand fonts: the Leaflet library and Google Fonts are not cached. Offline, the store list and system fonts are used instead
- Durable photo archiving; browser storage is limited and can be cleared by the user or browser
- Checkout redemption of discount codes, real retailer data, and production hosting/monitoring

## 3. Stack

| Part | Choice |
|---|---|
| Hosting | GitHub Pages, deployed by `.github/workflows/pages.yml` from `public/` |
| App | Plain HTML, CSS and JavaScript; no build step, no framework |
| Offline loading | Service worker `public/sw.js`, registered by `public/offline.js` |
| Data | `localStorage` in the browser (`sl_local` and other `sl_` keys) |
| Photos | Resized JPEG data URLs stored inside the product record |
| Local development | Optional Node server `server.js` (serves `public/`; also holds the unused AI adapter) |
| Tests | `node --test` for the server and service-worker file list; Python Playwright for browser flows |

## 4. Components

```
 GitHub Pages  https://beatricerueping-ctrl.github.io/ESCP-2627DT-A3/
   └── static files from public/
          │  first online visit: normal HTTPS download
          ▼
 Browser on the staff device
   ├── index.html ─ loads style.css, leaflet.min.css, geo.js, camera.js,
   │                discount-codes.js, privacy.js, app.js, offline.js
   ├── offline.js ─ registers sw.js (scope = repository path)
   │
   ├── Service worker  sw.js
   │     ├── install: stores the app files in Cache Storage ("shelf-life-app-v1")
   │     ├── same-origin requests: network first, cached copy if offline/slow
   │     └── fonts / Leaflet CDN: passed through, fail fast after 3 s
   │
   ├── App  app.js
   │     ├── camera.js           camera capture / upload, resize
   │     ├── views               staff: dashboard, scan, survey, assess, product review
   │     │                       customer: map/list, store offers, profile
   │     ├── discount rules      DEFAULT_RULES (demo, configurable in settings)
   │     └── DB (local mode)     in-memory collections ⇄ localStorage "sl_local"
   │
   └── Storage on this device
         ├── Cache Storage       app code only (HTML, CSS, JS, manifest, icon)
         └── localStorage        products (with photo), offers, notifications,
                                 settings, customers; sl_session, sl_draft,
                                 sl_discount_codes

 Optional, online only:  Google Fonts (fonts.googleapis.com / fonts.gstatic.com)
                         Leaflet JS (cdnjs.cloudflare.com) for the customer map
```

## 5. How GitHub Pages serves the app

- The workflow uploads only `public/` and deploys it. `public/.nojekyll` makes Pages serve files as-is.
- The site lives under the repository path, so every reference in `index.html`, `manifest.webmanifest` and `sw.js` is **relative** (`app.js`, `./`). No file uses a root-absolute path such as `/app.js`. A test checks this.
- HTTPS from Pages gives a secure context, which both camera access and service workers require. `localhost` also counts as secure for local development.
- The same files work unchanged at the site root under `npm start`.

## 6. How the app loads offline

1. **First online visit.** `index.html` loads normally. After the page `load` event, `offline.js` registers `sw.js` with scope `./`. Under Pages, that is `/ESCP-2627DT-A3/`.
2. **Install.** The worker downloads every app file listed in `APP_FILES` into the `shelf-life-app-v1` cache. It bypasses the HTTP cache (`cache: 'reload'`), so it stores the current deployment. When install and activation finish, the app shows “Shelf Life is now saved for offline use on this device.” and sets `window.ShelfLifeOfflineReady`.
3. **Later visits, online.** For same-origin requests within the scope, the worker uses the network first, revalidating with the server (`cache: 'no-cache'`), and stores each successful response in the cache. If the network does not answer within 4 s, the cached copy is used.
4. **Later visits, offline.** The network request fails, so the worker answers from the cache. A navigation to any address in the scope, including query strings, gets the cached `index.html`. The app then boots exactly as it does online.
5. **Third-party resources.** Requests to Google Fonts and the Leaflet CDN are not cached. The worker passes them to the network and returns a network error after 3 s or when offline, so a slow connection does not stall the page. CSS falls back to system fonts. The customer map shows its “map library didn't load” notice, and the store list still works. The staff workflow uses neither.

**Refreshing after a new deployment.** Because the worker is network-first, the first online visit after a deployment loads the new files and replaces the cached copies, so the next offline visit uses the new version. When `sw.js` itself changes (for example, a new file is added to `APP_FILES`), the browser installs the new worker on the next online visit. That worker re-downloads every file, activates immediately (`skipWaiting` + `clients.claim`) and deletes caches with other `shelf-life-` names. Change the `CACHE` name only when stored responses must be discarded wholesale.

**Adding a file.** Any new local file referenced by `index.html` must be added to `APP_FILES` in `sw.js`; `npm test` fails otherwise.

## 7. How product records and photos are stored

- `DB` in `app.js` holds five collections — `products`, `offers`, `notifications`, `settings`, `customers` — in memory. In browser-only mode it writes them all to `localStorage` key `sl_local` as JSON after every change. On startup it reads them back. This works the same online and offline, because it never touches the network.
- `camera.js` captures a frame (or accepts an upload). `prepImages` resizes it to a JPEG thumbnail of at most 420 px at quality 0.78. That data URL is stored in the draft (`sl_draft`) and then in the saved product's `photo` field. The larger 1280 px blob is kept in memory only, for the unused AI path, and is never saved.
- **Storage limits.** `localStorage` is typically about 5 MB per site, which is roughly a hundred or more products with photos. If the browser refuses a write, the record is removed from memory again, the Save button is re-enabled, and staff see: “Couldn't save on this device: browser storage is full…”. They can then remove old photos in Privacy & Data. Earlier, such a failure was silent and the record disappeared on reload.
- Data is per browser and per site origin. It is not shared with other browsers, devices or the Pages server. Clearing site data deletes records, photos and the offline app copy. Privacy & Data → clear all removes `sl_` keys only, so the offline app copy remains, but it contains no personal data.
- The code also has a `db` mode for the Claude artifact runtime (`window.claude.use("db")`). It is not used on GitHub Pages or under `npm start`.

## 8. Staff logging flow

1. **Log in.** Employee Login → demo account (stored locally; no network check).
2. **Scan.** Camera (or upload) → **Take photo** → **Use photo**.
3. **Identify and check.** Type or pick the product name and category, then answer the condition, texture, smell, date, and storage questions.
4. **Assess.** Enter quantity, price and optional batch. The discount preview updates using `DEFAULT_RULES`:
   - day-based percentages
   - 20% for confirmed issues without a date
   - no discount for products on hold, needing immediate inspection, or past use-by
5. **Save & Monitor Product.** The record, with photo, is written to `sl_local`, and the dashboard shows it under recent products.
6. **Review discount.** Staff can approve, adjust, or reject the suggestion. Only approved suggestions become customer offers.

Every step works offline once the app has been cached.

## 9. Acceptance checks

The prototype works when these pass. Checks 1–6 are automated in `tests/test_camera.py`, using a simulated camera. Run them with `STATIC_SITE=1` to serve `public/` under `/ESCP-2627DT-A3/`, as GitHub Pages does. Check 7 is in `tests/server.test.js`.

1. A product can be captured, manually assessed, saved and approved. It survives a reload, and its photo is stored as a JPEG data URL.
2. Online first visit: the service worker registers with the repository-path scope, and the offline-ready notice appears.
3. Offline reopen, with the web server stopped and the browser offline: the app loads from the service worker. The external map library and fonts are unavailable. A staff member logs in, photographs a product, completes the check and saves it.
4. Offline reload: the product and its photo are still listed, the photo image decodes, and the product review shows it.
5. New deployment (static mode): after `index.html` and `style.css` change on the server, one online visit updates them. A following offline reload shows the new versions.
6. Full browser storage: saving reports the error, keeps the form usable and does not show a phantom record.
7. Every local file referenced by `index.html` is listed in `sw.js` with a relative path and is served.
8. Existing checks still pass: discount preview and expiry blocking, camera permission and stop behaviour, no AI requests, customer codes, and privacy controls.

**Manual checks still needed on real hardware:**

- physical cameras on Mac, Windows, iOS and Android
- Safari and Firefox service-worker behaviour
- iOS storage eviction for sites not added to the Home Screen
- the live GitHub Pages deployment

## 10. Known limits and next steps

- Records stay on one device and browser. Shared storage or sync needs a backend and conflict handling, which is outside this prototype.
- Browsers may evict site data under storage pressure, and Safari may clear data for sites not used for a while. Adding the app to the Home Screen or Dock makes eviction less likely. The app does not call `navigator.storage.persist()`, because Firefox would show a permission prompt.
- `localStorage` limits how many photos fit. Moving photos to IndexedDB would raise that limit if the prototype is used for larger volumes.
- The demo pricing rules differ from the 30% cap and phase rules in `product_multi_retailer.md`. Reconciling those specifications is separate work.
