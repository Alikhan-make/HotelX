# HotelX

Hotel search and hotel management demo for Kazakhstan, with conversational demo assistants in both interfaces. The assistants use deterministic local logic, not a language model. No API key is required.

## Deploy the public demo to Vercel

Import `Alikhan-make/HotelX`, branch `main`:

| Setting | Value |
| --- | --- |
| Project name | `hotelx` (or any available name) |
| Root directory | `./` |
| Framework / Application preset | Other |
| Build command | `npm run build:vercel` |
| Output directory | `public` |
| Install command | Default (`npm install`) |
| Environment variables | None |

`vercel.json` supplies the build command, output directory, routing and security headers. Leave dashboard overrides off, or use the exact values above. Click **Deploy**. If the project was imported earlier, deploy the latest `main` commit.

Demo entry points:

- `/` opens the hotel workspace. Former traveller URLs under `/app` redirect to the hotel dashboard.
- `/hotel/ai` — hotel owner assistant
- `/hotel/dashboard` — hotel demo dashboard
- `/admin/dashboard` — read-only platform demo with synthetic verification requests, users and hotels. Open it from the demo banner or the profile switcher.
- `/plans` — illustrative SaaS subscriptions; opens in the hotel workspace at `/hotel/subscription`. Starter (19,900 KZT/month), Pro (49,900) and Enterprise (99,900) offer monthly or annual demo billing, with a 20% annual discount. Confirmed choices and cancellation persist in this browser only; no card, payment, automatic renewal, or permission changes.

A persistent demo notice links to the hotel dashboard, hotel assistant and platform demo. No registration is needed. Everyone sees the same **fixture** hotel identity; this is not real authentication. Admin APIs and database writes are disabled. Bookings, tariff changes, verification uploads and other writes return a clear `DEMO_READ_ONLY` error. Do not upload personal documents. Chat history and browsing state stay in the browser; there is no connected database, PMS, payment provider or external AI service.

The adapter never imports Sites credentials, DB bindings, secrets, or real user data. Incoming identity headers are replaced with the fixed demo identity.

## Development and tests

Requires Node.js 22.13+ (for the SQLite regression tests), or Node.js 24.

```sh
npm test
npm run test:vercel
npm run dev
```

`npm run dev` previews the original Worker using a local fixture identity at `http://127.0.0.1:4173`. It is not a Vercel emulator. `test:vercel` builds and tests the Vercel request adapter directly; a hosted Vercel deployment must still be checked after publication.

## Deployment architecture

The existing Cloudflare/Sites build is preserved: `npm run build` emits `dist/server/index.js`, with D1/R2 configuration in `.openai/hosting.json`. The Vercel target adds a separate build, generates public browser assets into `public/`, and bundles the same Worker behind `api/entry.js`. Generated assets are excluded from Git and rebuilt during deployment. Details of the original app and demo data boundaries are in [PROJECT.md](PROJECT.md).

## Owner & General Manager dashboard

Start at `/hotel/dashboard`. The sidebar opens Revenue, Reservations, AI Copilot, Alerts, and Settings (including team, permissions, and profile). The interface starts in Russian with Kazakh and English choices, KZT, Asia/Almaty, and a persisted theme and property selection.

```sh
npm ci
npm test
npm run test:vercel
node scripts/validate-artifact.mjs
npx playwright install chromium
npm run test:browser
```

The public `hotelx` Vercel project remains an isolated demonstration. It displays generated fixtures and can simulate price review and alert acknowledgement in the current page session. Booking, rate, staff, import, and alert writes to the public backend remain blocked. The public Copilot calculates aggregate answers in the Worker and does not persist transcripts. CSV export contains synthetic data only.

### Private data setup

- Use the existing private Sites Worker deployment and keep the configured D1 and R2 bindings and owner-only audience. Back up D1 and apply the additive `0002_management.sql` with the existing migration workflow before deploying the updated private Worker. The private app expects the host to authenticate the user and supply trusted identity headers. Do not expose the raw Worker endpoint to callers that can set those headers.
- Set the verified owner email through the private host if it is not already configured. See `.env.example`. Hotel verification continues to govern initial owner membership. Invitations are pending membership grants matched to the authenticated email at sign-in. There is no invitation-email sender.
- In **Settings**, define a category code, effective dates, inventory and rate limits. Then preview, map, and confirm a reservation CSV. Required columns are `id,room_type,check_in,check_out,status,amount,created_at`. Optional fields are `room_number,guest_name,source,tax,refund,currency,payment_status`. Dates use ISO format, amounts are whole KZT, and authorized users can confirm the date coverage only for a complete extract. Do not include identity documents or card numbers.
- Enter verified daily total revenue in Settings when available. Room revenue is calculated independently from recognized stay nights, net of supplied taxes and refunds. Incomplete coverage, unavailable inventory or insufficient weekday observations produce an empty value. Review CSV previews on the same day; obsolete staged previews are cleaned up on later preview requests.
- Smart Alerts are evaluated by backend rules when an authorized manager selects **Evaluate rules**. The engine uses configured thresholds, deduplication and a cooldown. Automated schedules and out-of-app notifications are outside this release.
- Copilot uses permission-checked deterministic analytics. It reports extracted metrics and their source dates. Private conversation history is scoped to the user and property, rechecked against current permissions and displayed for up to 30 days. There is no external LLM, token usage is zero, and private analytics requests are rate-limited. For scheduled deletion of stored private conversations, configure a hosting-side retention job.
- PMS, Booking.com/Expedia inventory sync, external rate publication, payment processing, competitor/event feeds and an LLM provider remain unconnected. The calendar has a category-level internal base rate, no external rate plans. Physical room assignments are carried by CSV where supplied. No migration of the old synthetic catalogue or its demo bookings into management records is performed.

### Restore the previous public release

The Git tag `hotelx-before-dashboard-mvp-2026-12-22` identifies the baseline commit `14f6a34991af0b8c554c49de7140b3aedad6ef5e`. The previous immutable Vercel deployment is `dpl_4WfFtrWNkTuaLat2DXjacc2LJEuQ`. Restore that production deployment via Vercel **Instant Rollback**. To restore Git history, create a revert commit for the dashboard release and push it normally. The Vercel demonstration has no database migration to reverse.
