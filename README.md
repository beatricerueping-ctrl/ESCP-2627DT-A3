# Shelf Life

A browser prototype for photographing grocery goods, recording staff condition checks, and reviewing demo offers. Based on the complete Claude example in `SHELF-LIFE-APP.md` and the green design system in `DESIGN-3.md` / `figma.png`.

## Use online — no download or API key

The app supports GitHub Pages: only the `public/` folder is published, and the manual workflow runs entirely in the browser. No Node.js installation or API key is required for visitors. HTTPS allows camera access on computers and phones.

One-time repository setup:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Open **Actions → Publish Shelf Life → Run workflow**, choose `main`, and run it. Later changes to `public/` on `main` deploy automatically.
4. Wait for the deployment to succeed. Use the website link shown in the deployment or Pages settings.

For the default GitHub Pages domain, the expected address is `https://beatricerueping-ctrl.github.io/ESCP-2627DT-A3/`. It becomes usable after Pages is enabled and deployment succeeds. If Pages is unavailable, check the repository's plan/visibility and organization policy; do not change repository visibility merely to enable hosting.

On the website, choose **Employee Login**, tap Jonas's demo account, choose **Log in → Scan a Product**, and allow camera access. Photos and records are kept in that browser, not uploaded to a shared database. Other devices and browsers have separate data. Clearing site data deletes records. Demo accounts are not production authentication.

GitHub Pages serves static files and cannot run the optional AI endpoint. The current manual workflow never calls it. The existing local development server remains available below.

## Run on Mac or Windows

1. Install Node.js 20 or newer (a current LTS version is recommended).
2. Open Terminal on Mac or PowerShell on Windows in this repository.
3. Run `npm ci` once, then `npm start`. No build step is needed.
4. Open `http://localhost:8000` in a current Chrome, Edge, Safari or Firefox browser.

Stop the server with Ctrl+C. Keep it running while using the app. `PORT` and `HOST` environment variables can change the listening port/address. The server serves only `public/`, not repository documents.

Browsers that support it can use their Install / Add to Dock / Create shortcut menu to open Shelf Life in its own window. Installation support varies by browser. The offline copy described below also works with the local server stopped, as long as the app was opened from it once.

## Use offline (same device)

Staff can log products without internet on a device that has opened the app online before.

1. **Prepare while online.** Open the website (for GitHub Pages: `https://beatricerueping-ctrl.github.io/ESCP-2627DT-A3/`) and wait until the message “Shelf Life is now saved for offline use on this device.” appears. Optionally install the app or add it to the Home Screen; this also makes the browser less likely to clear its data.
2. **Use without internet.** Later, close the app, then reopen it without a connection, using the same address, bookmark or installed icon, in the same browser. Log in, choose **Scan a Product**, take a photo, complete the freshness check and **Save & Monitor Product**.
3. **Check after a reload.** Saved products and their photos stay in this browser and remain after reloading or restarting while offline.

What changes offline:

- Brand fonts are replaced by system fonts.
- The customer store map is unavailable; the store list still works.
- Nothing is uploaded or synchronized, online or offline: records stay on the device where they were created.
- The offline copy refreshes itself the next time the app is opened online after a new version is deployed.
- If the browser's storage is full, saving shows an error instead of losing the record silently. Remove old product photos in **Settings → Privacy & Data** and save again.

Offline use needs HTTPS or `localhost` and a browser with service workers (current Chrome, Edge, Safari or Firefox). Private/incognito windows may discard the offline copy and records when closed. Clearing site data removes records, photos and the offline copy.

## Photograph goods

1. Choose **Employee Login**. Tap Jonas's demo account, then **Log in**.
2. Choose **Scan a Product**, and allow camera access.
3. Select the webcam or phone camera, then **Take photo**.
4. Review the picture, choose **Retake** if necessary, then **Use photo** to identify the product manually.
5. Continue to the freshness survey and **Save & Monitor Product**.

The assessment form shows the recommended discount, price and reason as you enter the selling price or edit the recorded date. With no expiry date, the current demo rules suggest 20% for staff-confirmed minor cosmetic imperfections or visible bruising. A product without a condition issue can show “No discount recommended”; products on hold or needing immediate inspection cannot be approved for sale. These are configurable demo rules, not AI judgments.

After saving, the dashboard keeps the recommendation visible. Choose **Review discount** to approve, adjust or reject it, or **Log another product** to continue capturing goods. A suggestion is not a live customer offer until approved.

## Customer discount codes

Opening a discounted product as a customer shows a four-digit item code with its store name/address. Codes are absent from product grids and employee screens. Each sample item/store or approved batch/store pair keeps the same code across reopening and refreshes; distinct pairs use distinct codes within the browser's saved registry. Leading zeros are significant. No code is shown for a non-discounted, expired or sold-out product.

These are prototype reference codes, not integrated checkout coupons. Stores cannot automatically redeem or validate them yet. A real redemption service and retailer agreement are needed before promising an in-store discount. The static app has no shared code registry between devices for staff-created offers; clearing site data loses those assignments. The four-digit namespace supports at most 10,000 assigned pairs; when full the app reports code unavailability instead of duplicating a code.

## Privacy & Data

Customer profile settings and staff settings both include Privacy & Data. The window shows browser permission status without requesting camera or location access; it explains how to change permissions in the browser. Nearby-store location, AI photo analysis, remembering a store, customer alert delivery and automatic retention remain visible as planned features. AI photo analysis will send product photos to OpenAI once connected; the current public capture workflow still uses manual assessment. Disabled planned controls do not enable uploads or location collection.

Available controls include a role-scoped JSON download, customer preference reset, survey deletion while keeping earned points, saved-profile deletion, draft discard, and staff product-photo removal. Photo removal also removes the photo from the corresponding customer offer while preserving its record. Deletions require confirmation. In browser-only storage mode, clearing all Shelf Life data removes all `sl_` storage keys and signs out; it affects every demo account sharing that browser. It does not clear unrelated applications, revoke browser permissions or erase external copies. Profile deletion returns the public demo identity to its example defaults, not a real account deletion.

The window also describes data categories, retention until deletion, shared-device limitations, GitHub Pages/Google Fonts/Cloudflare connections, and the need to supply provider retention terms and a privacy contact before a production launch.

The camera stops after capture, on navigation, when the tab is hidden, and when the page closes. Enable it again after returning from another tab. Photos are resized before being attached to a product. Uploading JPEG, PNG or WebP is an alternative; HEIC support depends on the browser. Files over 25 MB are rejected.

Camera access requires **localhost or HTTPS**. On a phone accessing a remotely hosted app, use HTTPS. An HTTP LAN address such as a computer's local IP will not enable live camera capture. If access is denied, allow the browser in macOS System Settings → Privacy & Security → Camera, or Windows Settings → Privacy & security → Camera, and check the site's camera permission. If the camera is busy, close other camera apps. No microphone is requested.

## Optional AI integration (not enabled in the capture workflow)

The current capture workflow is manual and requires no API key. Photos are not sent to an AI service. The retained server adapter can be used for a future optional OpenAI integration. The adapter uses its image-capable `gpt-4.1-mini` model by default. API usage is billed separately from a ChatGPT subscription. Set the server environment variable `SHELF_LIFE_AI_KEY` securely, then restart `npm start`. In the managed cloud, use the secret field in environment settings; never enter keys in chat or commit them to Git. For local development, set it through your operating system's environment settings or secret manager before starting the server. Optional `SHELF_LIFE_AI_MODEL` selects another model that supports images and structured JSON output.

If AI is re-enabled in a future feature, the retained analysis view sends a resized JPEG to `/api/analyze`; the server calls `api.openai.com`. It returns product identity and visible-condition observations for staff review. Setting a key alone does not enable AI in the current manual capture flow. No API key is returned to the browser. An HTTPS deployment is needed to use cameras on remote phones.

Live AI still needs a configured key and an end-to-end provider check. The automated AI tests use controlled responses; they do not establish model accuracy. The local server has no production authentication and must not be exposed publicly with a paid API key; add server-side authentication, per-user quotas and HTTPS before a shared deployment.

## Demo limits and next development steps

- Data and photos remain in this browser's local storage. They do not synchronize between computers or phones, and clearing site data deletes them. Storage is limited; this is not a durable production photo archive.
- Demo accounts are public fixtures, not secure authentication. Do not deploy for real store operations with these accounts.
- Photos cannot establish food safety or extend use-by dates. AI observations are suggestions, never staff condition confirmations.
- Maps require Leaflet from `cdnjs.cloudflare.com`; fonts use `fonts.googleapis.com` and `fonts.gstatic.com`. These are not stored for offline use. If unavailable, the store list and system fonts still work.
- Offline support covers the same device only. There is no background sync and no shared record between devices.
- The example's pricing and approval rules are retained for this camera iteration. They differ from the 30% cap and phase rules in `product_multi_retailer.md`; reconciling those specifications is a separate feature task. Existing example figures and offers are demos.

## Validation

`npm test` runs server checks. It also checks that every local file loaded by `index.html` is listed in the service worker's offline file list, using a relative path. Browser camera tests use Python Playwright: install `tests/requirements.txt`, run `python -m playwright install chromium`, then `python tests/test_camera.py`. Set `CHROMIUM_PATH` to an existing Chromium executable if needed.

To test static hosting, set `STATIC_SITE=1` before running the same browser tests. This serves only `public/` under `/ESCP-2627DT-A3/`, without the Node server or any API. It exercises:

- capture, manual identification, persistence and camera error handling
- the offline workflow: load online, stop the server and go offline, reopen, log a product with a photo, then reload offline and check the record and photo
- refreshing the offline copy after a new deployment
- the storage-full error

Automated tests use a simulated video device. Physical cameras and permissions still need testing on actual Mac, Windows and phone hardware.
