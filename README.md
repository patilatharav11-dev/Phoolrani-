# Phoolrani Saree storefront prototype

This workspace contains a responsive, interactive front-end recreation inspired by the public Phoolrani Saree website, plus a print-ready system design and implementation blueprint.

## Open locally

Open `index.html` in a modern browser. Navigation is handled with the URL hash, so no build step or package installation is needed.

Open `system-blueprint.html` and choose **Print / Save as PDF** to export the A4 document.

## Prototype behaviour

- Product discovery, category/price/collection filters, sorting and search.
- Cart quantity/removal, wishlist, and local browser persistence.
- Product detail, contact, account, checkout and tracking demonstration routes.
- Responsive navigation, confirmation/empty states, WhatsApp and store links.
- Shopping assistant with conversational catalog recommendations and add-to-bag buttons.
- Tap-to-call shortcuts using the device's `tel:` link handler.

The shopping assistant is a local demo that matches keywords and budgets against the sample catalog; it does not call an AI model or access live inventory. Products are only added to the bag when the shopper chooses **Add to bag**. Cart and wishlist data are stored only in local browser storage. Contact, login and checkout forms do not send or retain submitted information. No API, database, payment gateway, customer authentication, or admin authorization is implemented. A production AI sales agent needs a secure server-side model integration and verified product/order services; never expose model credentials in browser code.

Phone shortcuts use `tel:+919096971199`. Tapping one asks the browser/device to open its calling app; websites cannot silently place a call, and availability depends on the device.

## Reference and scope

Publicly visible brand and store details were inspected on 28 November 2026, including the homepage, product listing, gallery and shipping policy. The report distinguishes these observations from inferred journeys and a proposed production architecture. The original site's private infrastructure is unknown. A screenshot attachment was not available in the workspace, so the report uses an annotated public-interface layout reconstruction rather than presenting it as a captured screenshot.

Before production, replace sample catalog content and external imagery with approved assets; confirm all shipping, refund and legal terms; implement and security-test the backend and integrations described in `system-blueprint.html`.
