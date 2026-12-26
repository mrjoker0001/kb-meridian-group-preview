# KB MERIDIAN GROUP — Catalogue Data Model

Status: design specification for the future secured catalogue manager. The current GitHub Pages preview does not have an administrator login, database, image storage or live product editing.

## Product record

| Field | Purpose |
|---|---|
| productId | Immutable unique identifier |
| name | Public product name |
| slug | Unique URL-safe identifier |
| categoryId | Link to a managed category |
| subcategoryId | Optional subcategory |
| shortDescription | Brief catalogue card copy |
| description | Full product detail |
| specifications | Structured key/value specifications |
| images | Ordered image records with storage path, alt text and primary flag |
| status | draft, published, archived |
| visibility | public, private, quote_only |
| pricingMode | quote_only, fixed, tiered |
| priceTiers | Optional quantity-based price records with currency and validity dates |
| moq | Minimum order quantity, with unit |
| leadTime | Supplier-confirmed estimate, never assumed |
| originCountry | Verified country of origin when known |
| destinationAvailability | Explicitly reviewed country restrictions |
| compliance | Verified documents/standards and expiry dates |
| createdAt / updatedAt | Server timestamps |
| createdBy / updatedBy | Authenticated staff user IDs |

## Category record

- categoryId, name, slug, description, image, sortOrder, status.
- Categories and subcategories must be editable only by authorized catalogue staff.
- Do not create categories that imply a verified supply capability unless confirmed by the business owner.

## Pricing and quotation rules

- Support multiple currencies without silently converting or inventing an exchange rate.
- A price must include currency, unit basis, quantity band, validity period and whether freight/tax is included.
- For quote-only items, show “Request a quote”; do not display a made-up price.
- MOQ and lead time must remain “To be confirmed” until documented supplier confirmation.
- A quotation should snapshot product name, specification, quantity, currency, unit price, validity, Incoterms (if applicable), freight/tax exclusions and responsible parties at issue time.
- Changes to catalogue prices must not rewrite an already issued quotation.

## Image management

- Store image files in controlled object storage, not arbitrary third-party hotlinks.
- Save storage object paths and metadata in the product record.
- Validate file type, file size and image dimensions on upload.
- Generate responsive derivatives and preserve alt text.
- Only publish images the business has rights to use and that accurately represent the item.

## Access control

- Owner/admin: full catalogue management.
- Manager/catalogue editor: create and edit drafts; publish only if explicitly granted.
- Sales/support: read published catalogue and internal product notes only where permitted.
- Customer/public: read published public fields only.
- Enforce all permissions in backend security rules or server-side authorization. Hiding controls in the browser is not security.
- Record create, update, publish, archive and delete actions in append-only audit logs.
- Prefer archive over hard delete so historical quotations and orders remain understandable.

## Publication checklist

Before publishing a product, require review of:
1. Accurate product name and category.
2. Verified description and specifications.
3. Image rights and representative imagery.
4. MOQ, price mode and currency.
5. Destination restrictions and compliance requirements.
6. Supplier availability and validity date.
7. Owner/editor approval.

## Current preview boundary

The six catalogue cards in `script.js` are illustrative category placeholders. They are not real inventory, supplier offers, confirmed product listings or orderable goods. The data model above is a future implementation specification only.