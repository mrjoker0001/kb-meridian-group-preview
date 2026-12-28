# KB MERIDIAN GROUP — Premium Wholesale Website Preview

## Current preview

- Responsive premium corporate website using deep navy, ivory and champagne-gold styling.
- Animated CSS Earth presentation and a procedural Canvas 2D Milky Way background.
- Searchable, filterable illustrative catalogue with product detail modals.
- Wholesale enquiry form prepared as a device-side email draft only.
- Trade process, transparency principles, FAQ, and planned customer/admin workspace sections.
- Catalogue product imagery is illustrative and may be served from external image hosts.

## Important status — not a live trading platform yet

This repository is a static front-end preview. It does not currently provide:
- Google authentication or verified customer/admin accounts.
- Database storage, customer profiles, saved addresses or order history.
- Administrator dashboard, staff invitations, role permissions or audit logs.
- Live enquiry submission, payment processing, checkout, order tracking or supplier integrations.
- Confirmed supplier relationships, inventory, MOQ, quotations, delivery, shipping or certifications.

The customer and administrator workspace is a design preview only. Google sign-in is the planned authentication method. A secure backend must be selected, configured and tested before accounts or admin tools can go live. Never put OAuth client secrets, service-role keys or private credentials in this public repository.

## Enquiry form setup

The form in `script.js` currently contains `YOUR_BUSINESS_EMAIL@example.com`. Replace it with a verified business inbox before using the mailto workflow. Until configured, the form displays a setup notice. The form does not upload or store personal data on a server.

## Before accepting orders

1. Verify the business identity, contact channels and supplier arrangements.
2. Confirm each product's specifications, quality requirements, MOQ and price.
3. Confirm freight, insurance, customs, import requirements, delivery estimates and responsibilities.
4. Publish accurate privacy, terms, returns/refunds and shipping policies appropriate to the actual operating model.
5. Connect and test secure authentication, database access rules, admin role permissions, backups and audit logging.
6. Only then enable customer registration, quotation submission, order placement or payments.

## V64 product image studio and category manager

- Added local image selection and a responsive gallery preview for up to five product images. Selected files are displayed with temporary browser object URLs only; no file is uploaded or persisted.
- Added category creation and removal in the local demo. Categories assigned to existing sample records cannot be removed.
- Connected the category list to the product editor and retained product search, edit and status workflow.
- Fixed the editor reset flow so clearing the form does not recursively trigger reset handling.
- All changes remain in page memory and reset on reload. Secure storage, permanent category data and image uploads require a backend.

## V63 product management studio prototype\n\n- Added a local product editor with product name, category, description, MOQ, lead time, pricing mode and origin fields.\n- Supports creating draft records, editing records, searching/filtering, reviewing specifications, and local Draft → Published → Archived transitions.\n- Updates sample dashboard counts and validates required fields and duplicate names.\n- All records are demonstration data held in page memory only; refresh resets changes. No secure login, persistent database, image upload or public catalogue publishing is active.\n\n## V62 administrator catalogue interface concept

- Added a premium, responsive visual concept for the future administrator catalogue workspace.
- Included sample catalogue metrics, sample product records, status filters, search and expandable record notes.
- All displayed records are fictional placeholders. The filters and record details operate locally in the browser and reset on refresh.
- No administrator authentication, database, persistent edits, image uploads or publication workflow is connected.
- The interface follows the future data model and role boundaries documented in `CATALOGUE_DATA_MODEL.md`.

## V61 catalogue accessibility and interaction update

- Added a live result count for catalogue searches and category filters.
- Added a clear-search recovery state when no categories match.
- Search now also checks the longer category detail text.
- Improved keyboard access for product cards, including Space activation and focus return after closing the detail dialog.
- Added dialog semantics, Escape dismissal and keyboard focus containment.
- These changes improve the static preview only; they do not activate backend accounts or online enquiry storage.

## V60 catalogue detail experience

- Expanded product detail panels with explicit quote-only pricing, unconfirmed availability, MOQ status and a sourcing verification checklist.
- Added Escape-key modal dismissal, focus placement, and quantity-field focus after selecting an item for enquiry.
- The catalogue remains illustrative; no supplier, inventory, price, certification or delivery claims are made.

## V59 catalogue and script stability update

- Removed an orphaned duplicate enquiry-handler fragment that ran outside the submit event and could stop the rest of the page script from initializing.
- Kept the enquiry workflow device-side only; the placeholder business inbox still prevents an email draft until a verified address is configured.
- Catalogue product records remain illustrative and are documented in `CATALOGUE_DATA_MODEL.md` for a future secured admin-managed backend.

## V58 enquiry form update

- Product/item, estimated quantity and destination country are required before an enquiry can be prepared.
- Phone is treated as an optional contact field.
- The form validates required fields and explains that a verified business inbox must be configured.
- No enquiry is saved or submitted to a server in this static preview.

## Backend architecture

See [BACKEND_ARCHITECTURE.md](BACKEND_ARCHITECTURE.md) for the proposed Firebase-first design, data model, security model and phased implementation plan. Google sign-in is the selected direction, but it is not connected or active yet.

## Suggested development sequence

1. Confirm business contact details and operating model.
2. Select a suitable free-tier backend for Google sign-in, database and secure server-side functions.
3. Implement customer profiles and verified contact details.
4. Implement administrator bootstrap, staff invitations and role-based access control.
5. Build catalogue management, enquiry inbox, quotations and order workflow.
6. Add shipping/payment integrations only after providers and commercial terms are confirmed.
7. Security review, accessibility testing, mobile QA and production deployment.

## Deployment

The static preview can be hosted on GitHub Pages or another static hosting provider, subject to that provider's current terms. Static hosting alone cannot provide secure authentication or database functionality.


## V65 administrator dashboard overview

- Added category distribution, record-readiness progress, incomplete-record alerts and a recent activity timeline.
- Analytics recalculate from sample records as local demo edits, category changes and status transitions occur.
- Activity entries reflect actions during the current browser session; the initial timeline is seeded sample activity.
- Alerts identify missing or unconfirmed description, MOQ, lead-time and origin fields. A complete record in this demo is not supplier or compliance verification.
- The dashboard remains a front-end demonstration with fictional records held in page memory. No live accounts, persistent audit trail, backend analytics or real operational monitoring are connected.


## V66 enquiry management centre prototype

- Added a responsive enquiry inbox with search, status filters, sample request counters and a selected-request detail view.
- Added local status updates (New, In review, Replied, Closed) and an internal follow-up note field.
- The inbox contains fictional sample requests and example.com placeholder email addresses only. No customer enquiries have been received through this preview.
- Updates exist in browser memory only and reset on reload. No messages are sent, no customer information is collected, and no secure staff access or database is connected.
