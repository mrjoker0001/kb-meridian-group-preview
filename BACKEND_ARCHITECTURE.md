# KB MERIDIAN GROUP — Backend Architecture Plan

Status: proposed implementation plan. No live Firebase project has been created or connected yet.

## Recommended starting stack

- Firebase Authentication for Google sign-in.
- Cloud Firestore for customer profiles, enquiries, product catalogue metadata, staff invitations and order records.
- Firebase Hosting or the existing static host for the public front end.
- Firestore Security Rules as the mandatory authorization boundary.
- Firebase App Check to reduce abuse from unauthorized clients.

Why this is the first option: Google sign-in is built into Firebase Authentication, and the no-cost Spark plan supports most Authentication providers without requiring a payment method. Firestore and Hosting have free quotas, but usage limits apply and must be monitored. Firebase phone-number SMS verification requires the billing-enabled plan and SMS is billed; therefore the initial release should collect a phone number as profile information without claiming it is SMS-verified.

Official references:
- https://firebase.google.com/docs/auth
- https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
- https://firebase.google.com/docs/auth/faq-and-troubleshooting
- https://firebase.google.com/docs/firestore/security/get-started

## Roles and trust model

1. A first administrator must be bootstrapped manually by the project owner in Firebase Console. Never let public visitors choose or self-assign an administrator role.
2. Store role membership in a protected Firestore collection. A signed-in user must never be able to write their own role or permissions.
3. Suggested roles: owner, admin, manager, sales, order_manager, support, customer.
4. Staff invitations must be created by an authorized administrator and bound to the invited email address. An invited person signs in with Google using that same email before the invitation can be accepted.
5. Security Rules must enforce every read/write by role and ownership. Hiding a button in the UI is not security.
6. High-risk actions should create immutable audit records with actor, action, target and server timestamp.

## Initial data model

- profiles/{uid} — display name, verified email from Firebase Auth, phone, phone verification status, business name, locale, timestamps.
- addresses/{addressId} — owner uid, recipient, address lines, city, region, postal code, country, default flag.
- staffInvites/{inviteId} — normalized invited email, role, invited by, expiry, status.
- memberships/{uid} — role and status; only bootstrap/admin-controlled paths may create or modify.
- enquiries/{enquiryId} — owner uid (when signed in), contact snapshot, item, quantity, destination, message, status, timestamps.
- products/{productId} — public catalogue details, category, image references, publication status. Only authorized staff can edit.
- orders/{orderId} — customer uid, confirmed line items, approved quotation snapshot, order status and timestamps.
- auditLogs/{logId} — actor, action, target, timestamp and safe metadata; append-only.

Do not store payment card data, Google tokens, passwords or secret API keys in Firestore.

## Delivery phases

### Phase A — Firebase project setup
- Owner creates Firebase project and registers the production web app.
- Enable Google provider in Authentication.
- Configure authorized domains and OAuth consent details.
- Provide the public Firebase web configuration for the app. This config is not a private secret, but security depends on strict Firestore Rules and App Check.
- Keep all service-account keys and private credentials out of GitHub.

### Phase B — customer identity and profile
- Google sign-in / sign-out.
- Require a Google-verified email.
- Customer profile form for phone number, business name and delivery address.
- Phone verification status remains unverified until an SMS provider is explicitly enabled.
- Customer can view and edit only their own profile and addresses.

### Phase C — administrator and team access
- Bootstrap the owner role manually once.
- Admin workspace protected by membership checks and Firestore Rules.
- Admin creates email-bound invitations for permitted roles.
- Invited team member signs in with matching Google email and accepts invite.
- Suspend/revoke memberships and record audit events.
- Never create a public admin-registration flow.

### Phase D — catalogue, enquiries and orders
- Admin-managed product catalogue with draft/published status.
- Customer enquiry submission with server-side validation and anti-spam protection.
- Staff enquiry inbox, quotation status and customer communication history.
- Order creation only after an approved written quotation and confirmed commercial terms.
- No payment gateway until business identity, settlement account and refund process are confirmed.

### Phase E — production readiness
- Test security rules using Firebase Emulator Suite.
- Verify owner/customer/staff privilege boundaries.
- Add backups/export process, retention rules, privacy notice and terms.
- Test mobile responsiveness, accessibility, error states and account recovery.
- Monitor quotas and billing alerts. Free-tier availability and limits may change.

## Owner setup required before implementation can go live

The project owner must create the Firebase project and enable Google Authentication. The Firebase web app configuration and authorized domain list are then needed to connect the website. Do not send passwords, OAuth client secrets or service-account private keys in chat or commit them to the repository.
