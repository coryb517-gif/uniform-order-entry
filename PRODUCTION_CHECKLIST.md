


Simplified & Ranked Production Checklist (Limited Public Access)

1. Remove all secrets from the code and ZIP (especially `adminPassword` in `environment.ts`).
2. Rely on your portal's login for access control; confirm MFA is enabled for all users.
3. Store all order/customer data in SharePoint only (not in browser `localStorage`).
4. Never embed SharePoint credentials or tokens in the client code.
5. Limit SharePoint file access to only authorized users (customer-level restriction required).
6. Enable SharePoint audit logging and regular backups for the order file.
7. Upgrade Angular and dependencies if possible; at minimum, run a dependency scan and fix any high/critical issues.
8. Add Content-Security-Policy (CSP) headers at the portal level to help prevent XSS.
9. Sanitize all user input in the app to prevent injection attacks.
10. Add a simple incident response contact (who to call if there’s a data issue).
11. Add a note for the installer: verify no secrets in the ZIP, confirm SharePoint permissions, and test a full order flow before go-live.

This list is focused on practical, high-impact steps for your limited-access, public-facing use case. These steps help protect customer data and reduce risk even with a small, controlled user base.

