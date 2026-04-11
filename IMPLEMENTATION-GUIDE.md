# Gallagher Uniform — Order Entry App: Implementation Guide

## Overview
Angular 13 web app for entering and managing uniform orders. Built for Priority Waste as the first customer. Designed to be templatized for other Gallagher Uniform customers.

- **GitHub:** https://github.com/coryb517-gif/uniform-order-entry
- **Deployed via:** Vercel (auto-deploys on push to `master`)

---

## Deploying to the Gallagher Work Machine

### 1. Install Prerequisites (once)
- [Node.js LTS](https://nodejs.org)
- Angular CLI: `npm install -g @angular/cli@13`
- [Git](https://git-scm.com)

### 2. Clone and Run
```bash
git clone https://github.com/coryb517-gif/uniform-order-entry.git
cd uniform-order-entry
npm install
ng serve
```
App runs at `http://localhost:4200`

### 3. Before Going Live — Change the Admin Password
Open `src/environments/environment.prod.ts` and update:
```typescript
adminPassword: 'your-new-password-here'
```
> **Do not commit this change back to GitHub.** Keep the production password local.

### 4. Production Build
```bash
ng build
# Output: dist/uniform-order-entry-temp/
```

---

## Day-to-Day Dev Workflow
1. `git pull` on the work machine before starting
2. Make changes, test with `ng serve`
3. `git push` to master → Vercel auto-deploys

---

## Phase 2: G-Trak / SharePoint Integration

### Goal
Replace browser `localStorage` with real backend persistence. Two paths depending on what G-Trak supports:

### Path A — G-Trak Has an API
- POST orders directly to the G-Trak web portal API on submit
- Replace `saveOrders()` in `src/app/services/storage.service.ts`
- Add G-Trak API base URL to `src/environments/environment.prod.ts`

### Path B — G-Trak Has No API (Use SharePoint)
- Write orders to a SharePoint List or Excel file via **Microsoft Graph API**
- Read order history from SharePoint
- Requires: Azure AD app registration + OAuth2 client credentials
- Annual purge of old records from SharePoint

### Key Integration Points (files to modify)
| File | What to change |
|---|---|
| `src/app/services/storage.service.ts` | Replace all `localStorage` calls with API calls |
| `src/app/services/order.service.ts` | `confirmOrder()` is the submit entry point |
| `src/environments/environment.prod.ts` | Add API base URLs here |
| `src/app/models/order.model.ts` | Order data shape — verify it matches backend schema |

### Steps to Wire Up (when ready)
1. Confirm with G-Trak whether an API exists and get endpoint docs
2. If SharePoint: set up Azure AD app registration, get client ID + secret
3. Add API URL(s) to environment files
4. Replace `storage.service.ts` methods one at a time (orders first, then config)
5. Test submit flow: order-entry → review → confirm → verify record appears in G-Trak or SharePoint
6. Add `HttpClientModule` and any auth interceptors to `app.module.ts`

---

## Pending Security Items
These are deferred until the work machine setup and backend integration are complete.

| Priority | Item | File |
|---|---|---|
| Critical | CSRF protection via `HttpClientXsrfModule` — add when backend is wired | `app.module.ts` |
| High | Replace localStorage with backend API | `storage.service.ts` |
| High | Add security headers (CSP, X-Frame-Options, X-Content-Type-Options) | Server / `vercel.json` |
| Medium | Admin session persists on page refresh (currently resets) | `auth.service.ts` |
| Medium | Input length/format validation on admin location and cost center forms | `admin.component.ts` |

---

## Completed Security Items
- Admin password moved out of source code → lives in `environment.prod.ts` only
- Source maps disabled in production build
- Debug `console.log` calls removed
- `@angular/cdk` added to `package.json` (was missing, caused fresh-install failures)
- XLSX formula injection protection added to export service
- AdminGuard created (`src/app/guards/admin.guard.ts`) — available to activate on route when a proper login page is built

---

## Rebranding for a New Customer
This app is designed to be templatized. To set it up for a new customer:

1. **Nav bar name** — update `src/app/app.component.html` brand-title
2. **Logo** — replace `src/assets/4g_logo_white.png` or add a new asset
3. **Locations & Cost Centers** — update defaults in `src/app/models/constants.ts`
4. **Packages** — update `DEFAULT_PACKAGES` in `src/app/models/constants.ts`
5. **Export filename** — update default in `src/app/services/order-export.service.ts`
6. **Admin password** — set in `src/environments/environment.prod.ts`

---

## App Structure Reference
```
src/app/
  components/
    order-entry/       # Main order form
    order-review/      # Review before confirming
    order-confirmed/   # Confirmation screen
    order-history/     # View past orders
    admin/             # Password-protected admin panel
  services/
    order.service.ts       # Order state, stage/confirm flow
    storage.service.ts     # ALL localStorage calls — replace for backend
    config.service.ts      # Locations, cost centers, packages
    auth.service.ts        # Admin password check
    order-export.service.ts # Excel export
  models/
    order.model.ts     # Order and OrderItem interfaces
    config.model.ts    # Config and Package interfaces
    constants.ts       # Default data (locations, packages, sizes)
  guards/
    admin.guard.ts     # Ready to use — wire to route when login page exists
  environments/
    environment.ts          # Dev config
    environment.prod.ts     # Prod config — adminPassword lives here
```
