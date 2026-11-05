# Roadmap

## In progress
- None for the shop redesign.

## Done
- Applied the attached shop redesign with category filters, search, accessible scrolling dialogs, optional editable product fields, setup assistance, and FAQs; preserved product prices and checkout links. Verified desktop/tablet/mobile, keyboard access, all 19 tests, and signed-in save/read/reset. Not published.
- Homepage now leads with "WordPress & Shopify Developer — WooCommerce, Elementor & custom website solutions": hero role line, five core platform cards (WordPress, WooCommerce, Elementor, Gutenberg, Shopify) above a secondary "Also part of the toolkit" list, services reordered so WordPress & Shopify Website Development comes first with AI Automation featured but after the core, plus matching page title, contact copy and footer line.
- Reviewed TabEdge's public site: advertises Bangladesh international-card checkout and business-account APIs/webhooks; actual API endpoints, verification contract, fees, and customer bKash checkout remain unverified.
- Checked SSLCOMMERZ for Bangladesh payments: bKash supported; digital-template sales and international cards require merchant approval. No suitable built-in connector is available.
- Reviewed public-site grammar and rewrote all eight case studies in first person; confirmed no saved content overrides these corrections.
- Case-study gallery: bounded desktop and phone previews with an expandable image viewer; exclude unusable security-check captures.
- Back links now read "Home" (Shop header and footer, Case studies header, sign-in page)
  instead of "Back to portfolio" / "Back to site"; links that return to a specific place
  (Back to services, Back to case studies) keep their descriptive labels.
- Brand favicon: tab icon (public/favicon.png + public/favicon.ico) uses a stroke-thickened
  variant of the mark that stays legible at 16px; phone icon (public/apple-touch-icon.png)
  shows the mark larger than before.
- Brand mark on the site: served from the site's own files (public/brand-mark.png) beside the
  name in the homepage header and footer, and in the shop, case-studies, project and service
  page headers (src/components/brand-logo.tsx) — so it renders on any host, not just Lovable.
- Inquiry emails live on the real domain: the site's Resend key is set on the deployed copy,
  so every form submission emails Naznin at najninkamalrimi@gmail.com within seconds and sends
  the client an automatic confirmation from inquiries@nazninkamal.com.
- Domain: nazninkamal.com forwards to www.nazninkamal.com over secure HTTPS with no certificate
  warnings; the old parking record that caused the SSL failure is gone.

## Waiting on user
- Template checkout and paid delivery: Starter Business Theme "Buy now" opens the owner's TabEdge $49 link (https://www.tabedge.com/pay/JU7jE4Ao1EwTxaoUhPDY), WooCommerce Quick View $29 opens https://www.tabedge.com/pay/kGH03sq1yGnjqKx28aFc, Shopify Landing Sections $39 opens https://www.tabedge.com/pay/c8lWwKY7Fdg6xaKg8HOO, WordPress Auditing & Debugging opens https://www.tabedge.com/pay/IYtJYqYtZIvi1iGnTCUU (charged $97 while the listing reads "from $97"), WooCommerce Product Description & Upload opens https://www.tabedge.com/pay/cPgUsYrq3P7cL1xl5xQM (charged $59 while the listing reads "from $59"), and Email Automation Error Fix opens https://www.tabedge.com/pay/zIilraiELiMgsZcwNM2V (charged $79 while the listing reads "from $79"). Only the Gutenberg Block Pack still uses an email request. Still waiting on TabEdge's payment-verification/webhook API docs for automatic download delivery, plus real template files; customer bKash checkout is unverified.
- Shop affiliate links: the user will send real affiliate URLs and edit them in the admin.
- OpenAI credits on the account behind the advisor key, if recommendations stop working.
- Review and remove any old test inquiry from the Inquiries tab; the owner admin account now exists and product editing was verified.

## Next (not started)
- Outcome metrics inside the case studies (load time, traffic, conversion changes).
- Approved client quotes: three drafts exist and stay labeled as drafts until each client
  approves; toggle approval in the admin once confirmed.
- Working terms: rates and payment terms are shown on the site but there is no standalone page
  a client can be sent.
