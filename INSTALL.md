# Uniform Order Entry - Installation & Go-Live Checklist

## Pre-Installation Steps
- [ ] Remove all secrets from code and environment files (e.g., `adminPassword` in `environment.ts`).
- [ ] Clean out any test/demo data from the app and SharePoint.
- [ ] Ensure all order/customer data is written only to SharePoint (not `localStorage`).
- [ ] Double-check that no SharePoint credentials or tokens are present in the client code or ZIP.
- [ ] Run a dependency scan (`npm audit`) and fix any high/critical issues.
- [ ] Upgrade Angular and dependencies if possible, or note current versions below.
- [ ] Remove unused files, debug code, or comments from the ZIP.

## Installer Checklist
- [ ] Confirm portal login and MFA are required for all users.
- [ ] Confirm SharePoint permissions are set for only authorized users (customer-level restriction).
- [ ] Enable SharePoint audit logging and regular backups for the order file.
- [ ] Add Content-Security-Policy (CSP) headers at the portal level.
- [ ] Test a full order flow (from entry to SharePoint) before go-live.
- [ ] Verify no secrets or credentials are present in the ZIP or deployed files.
- [ ] Document incident response contact (who to call if there’s a data issue).

## Versions
- Angular: (fill in actual version)
- Other key dependencies: (fill in as needed)

## Test Order Flow
- Step-by-step instructions for entering and verifying an order in SharePoint.
- Expected results and troubleshooting tips.

---

This file should be included in the ZIP and shared with your internal installer/service team. It ensures a smooth, secure, and well-documented production rollout.
