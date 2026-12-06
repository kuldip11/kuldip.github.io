# ASSETS MANIFEST

Copy assets/servora/* to public/images/projects/servora/ (create the folders). Use next/image with explicit width/height.
These are extracted from the Stitch design export. Real Servora demo screens, safe to show (demo data, no client info).

| File | Size | What it shows | Use it for | Suggested alt text |
|---|---|---|---|---|
| 01-servora-admin-tables-qr.png | 1600x830 | Admin/POS Tables screen with the "Customer QR" modal | Servora hero image; home page Servora card | Servora Admin POS tables screen with a table-scoped customer QR code |
| 02-servora-admin-roles-permissions.png | 1600x830 | Staff > Roles & Permissions, nine system roles with scope tags | Servora "multi-tenant RBAC" section | Servora roles and permissions screen showing nine system roles with global, tenant and branch scopes |
| 03-servora-admin-order-detail.png | 1600x830 | Order detail: round items, refire/void/comp, totals, status history | Servora "order lifecycle" section | Servora order detail with item actions, totals and status history |
| 04-servora-kitchen-display.png | 1600x830 | Kitchen Display, four-column ticket board | Servora "role-focused apps" section | Servora kitchen display ticket board with Held, New, In Prep and Ready columns |
| 05-servora-customer-qr-mobile.png | 400x864 | Customer QR menu on mobile | Servora customer app and Concierge section | Servora customer QR ordering menu on a phone |
| 06-servora-waiter-app-mobile.png | 385x674 | Waiter app home on mobile | Servora waiter section | Servora waiter app home showing tables that need attention |

## Known problems in these screenshots (re-capture or retouch before launch)
- Kitchen display tickets show "3 months" waiting times (stale seed data). Re-seed demo data so times read like "4 min".
- Waiter app shows "134615 min" and "135525 min" on bill requests, same cause. Re-seed and re-capture.
- Customer app screenshot has a dark floating button on the right edge (likely the Concierge launcher). Fine, but crop or caption it intentionally.
- Admin screenshots have a thin dark strip on the far left edge. Crop 4px from the left.
- No screenshots exist for TallyLite, Concierge chat open state, or anything for Kotak/Assivo (client work: use abstract diagrams only).
