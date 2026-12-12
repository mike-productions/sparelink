# SpareLink Frontend

- **Version:** 2.0.0
- **Status:** Phase 1 frontend prototype
- **Market context:** Kenya
- **Stack:** HTML5, CSS3, and vanilla JavaScript

## Overview

SpareLink is a static automotive breakdown-assistance and spare-parts marketplace prototype. It demonstrates how customers, sellers, and administrators could use the service. This repository contains frontend pages only; it has no backend, database, API, authentication service, build step, or package dependencies.

The project audit and baseline findings are recorded in [AUDIT.md](./AUDIT.md).

## Pages and implemented demonstrations

| Page | File | Current functionality |
|---|---|---|
| Authentication | `index.html` | Login and registration form validation, email/phone selection, password visibility and confirmation, password-recovery demo, OTP entry, and explanatory Google/Apple placeholders. |
| Customer dashboard | `user-dashboard.html` | Sample breakdown requests, quotations, unread-message state, recent activity, vehicle list, vehicle-add dialog, and empty states. |
| Seller dashboard | `seller.html` | Sample business metrics and requests, request filters, quote-edit dialog, inventory listing creation, stock increments, sales/orders, and reviews. |
| Breakdown report | `report.html` | Vehicle make/model/year/registration fields, saved-vehicle demo selection, problem and part details, photo previews, optional browser geolocation, validation, and local confirmation. |
| Messaging | `chat.html` | Sample conversations, search and filters, conversation selection, new-chat dialog, and in-memory message/attachment demonstrations. |
| Profile settings | `profile.html` | Personal/contact fields, photo preview, password matching/visibility validation, and account deletion confirmation. |
| Administration | `admin.html` | Sample metrics, report search/filter/details, seller status toggles, recent activity, sample transactions, and CSV export of visible sample reports. |
| Error page | `404.html` | Branded not-found page with a route back to the authentication page. |

Interactive state is generally limited to the currently loaded page. No demo action creates or modifies a real SpareLink account, request, order, message, quotation, or seller record.

## Project structure

```text
website/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── index.html
├── user-dashboard.html
├── seller.html
├── report.html
├── chat.html
├── profile.html
├── admin.html
├── 404.html
├── README.md
├── AUDIT.md
└── assets/
    ├── css/
    │   ├── tokens.css
    │   ├── styles.css
    │   ├── user-dashboard.css
    │   ├── seller.css
    │   ├── report.css
    │   ├── chat.css
    │   ├── profile.css
    │   └── admin.css
    └── js/
        ├── script.js
        ├── user-dashboard.js
        ├── seller.js
        ├── report.js
        ├── chat.js
        ├── profile.js
        └── admin.js
```

`tokens.css` contains shared design colors and focus styling. Page styles and scripts remain page-specific. Icons are primarily inline SVGs. The authentication background and seller inventory photos use external Unsplash images; DM Sans and Manrope are loaded from Google Fonts.

Typography is scaled to 150% across all pages to improve readability while retaining responsive layouts.

## Run locally

No installation or compilation is required. With Python 3 installed, run this from the project directory:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Alternatively, open the folder in VS Code and use a static Live Server extension.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy-pages.yml` deploys the static site to GitHub Pages after a push to `main` or a manual workflow run. In the repository settings, enable Pages with **GitHub Actions** as the deployment source if it is not already enabled. No build step or secrets are required.

## Prototype and security limitations

- Login, registration, OTP, password recovery, Google sign-in, and Apple sign-in are interface demonstrations only. No user is authenticated or verified, no reset email or OTP is sent, and any six-digit OTP completes the demonstration.
- Do not enter real passwords, OTPs, payment information, or sensitive personal data.
- The site has no server-side authorization. The admin page is sample UI, not a protected administrative service.
- Report submissions and quotation changes are not transmitted. Chat messages and newly created conversations exist only in the page's memory and are lost on reload. Sample transaction states do not represent real orders or payments.
- Profile/password changes and account deletion are not persisted or performed against an account.
- Uploaded images are previewed in the browser with temporary object URLs; they are not uploaded or permanently stored.
- Browser geolocation requires the user's permission. Coordinates entered in the report are not sent to a service.
- Admin CSV export contains only the sample rows currently displayed.
- External fonts and inventory imagery require an internet connection.

Client-side validation, hidden controls, sample roles, and the admin UI are not security controls. Before any production use, add server-side identity and role enforcement, secure data handling, privacy/terms documentation, upload validation/storage, and appropriate operational safeguards.

## Development roadmap

**Current phase — frontend prototype**

- Complete and validate static user, seller, report, messaging, profile, and admin experiences.
- Keep all sample interactions clearly marked as demonstrations.

**Next phase — backend planning and integration**

- Define privacy, retention, authorization, and API requirements.
- Implement server-backed identity, account recovery, and OTP delivery.
- Persist customers, vehicles, breakdown requests, quotations, inventory, and orders.
- Add secure file storage, maps/location services, notifications, and real-time messaging.
- Integrate payment flows only after security and compliance requirements are defined.
- Protect administrative functions with server-enforced roles and audit logging.

Backend services, APIs, databases, and real authentication are intentionally not included in this repository.

## Verification status

- All eight pages were opened in the browser at 360, 390, 768, 1024, 1366, and 1920px. No page-level horizontal overflow or browser JavaScript/page errors were observed.
- Local HTML links, stylesheet/script references, fragment targets, and duplicate IDs were checked; no broken references or duplicate IDs were found.
- Authentication, dashboard, seller, report, messaging, profile, and admin demo interactions were regression-tested. The CSV export Blob contained the expected filename/header and five sample report rows; the integrated browser did not expose a native download event.
- No automated accessibility scanner was available. External Google Fonts and Unsplash imagery still require network access.
