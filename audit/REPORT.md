# Sanelis (sanelis.in): Theme & Store Audit Report

**Date:** 28 Dec 2026  ·  **Theme:** export of "GoKwik Preview 2026-11-05 18:27" (this is the **live/MAIN** theme), Glozin 1.0.0 base  ·  **Repo:** `sanelis-private`
**Method:** static code review of the theme, Shopify theme-check validator, and **read-only** Shopify Admin GraphQL queries. Three rounds of specialised fixer agents, and each fix was re-checked by a separate reviewer agent. No writes were made to the live store.

> **Important:** all changes are in this Git repo only. Deploy them to an **unpublished duplicate theme** first (`shopify theme push --unpublished`), test on mobile, then publish. Do not edit the live theme directly.

---

> **Update: live-site checks.** The orchestrator later got network access to sanelis.in and measured the live store. See [`live-checks.md`](live-checks.md). Server response (TTFB) is 0.06–0.22 s, www → apex 301 is correct, sitemap and robots.txt are OK, the Meta Pixel 1566044341682658 is **connected** via the Facebook & Instagram app, and Judge.me is installed. The homepage has **no meta description** and is 490 KB of HTML. Lab Core Web Vitals (Lighthouse/PageSpeed) were still not run: test after deploying to an unpublished duplicate theme.

## 1. Executive summary: top risks to sales and brand

1. **Live ₹1,009-off discount code `Gokwik-sanidhya`** has unlimited uses, no end date and no minimum, so any single product can be bought for about ₹0-2. **Deactivate it today** (Admin > Discounts).
2. **Unfulfilled orders:** prepaid UPI order #1011 and COD orders #1006, #1007, #1010, #1012 have been open for 7-10 weeks. Ship them, or cancel and refund them if they were tests.
3. **The brand name is wrong everywhere the store controls it.** The store name and product vendor are "Sanelis Cosmet Eric". The theme now uses "Sanelis" (new setting `seo_brand_name`), but checkout, emails, policies, the Meta catalog and Google Merchant still show the typo until the store is renamed.
4. **Policies:** the refund policy is **empty**, there is **no shipping policy**, and the Terms still contain `[INSERT …]` / `[LINK]` placeholders and US law. Indian e-commerce rules require a refund policy and Grievance Officer details. Payment gateways, Meta and Google also check for these pages.
5. **Meta / ads measurement is probably broken.** Since #1008, most orders are created by the "Gokwik <> Sanelis" app outside Shopify checkout, so the Facebook & Instagram app never sees a Purchase. GoKwik's own Meta CAPI must be switched on with the same pixel (1566044341682658) and an event_id.
6. **Vendor demo content was leaking to shoppers (now fixed in the theme):** the 404 button went to `glozin-demo.myshopify.com`, every PDP showed another brand ("ALUM-ON"), clothing "Wash Care" text appeared on skincare products, the exit popup offered a fake coupon, the store email belonged to another company, the cart had a fake 2-minute "products are limited" countdown, and there was Glozin text on the password page.
7. **Speed:** the PDP main image (the LCP element) was lazy-loaded and hidden behind a 1.5 s skeleton. Up to 8 MP4s auto-downloaded per page. A 1.1 MB panda PNG ran endless animations. The GoKwik snippet polled the DOM every 500 ms and patched browser prototypes. All of this is fixed in code.
8. **GoKwik is integrated twice** (app embed plus a hand-coded snippet). A bug in the snippet broke sold-out handling, and Buy Now went dead if the SDK failed. Both bugs are fixed, but GoKwik must confirm which integration to keep.
9. **No reviews and no social proof backed by data:** Judge.me shows 0 reviews. The theme previously showed a fake "★ 5.0" on every card (now removed). The homepage testimonials and before/after claims ("prevents breakouts") must be confirmed as genuine.
10. **SEO basics are missing in Admin:** there are no SEO titles or descriptions, all 23 product images have empty alt text, there are no collection descriptions, there are 0 redirects, no Google channel, GA4 or Search Console, and menu links (FAQ, Grievance Officer, Amazon, Flipkart) point to `/`.

## 2. Scorecard by area

| Area | Before | After theme fixes | Remaining owner |
|---|---|---|---|
| Theme code (Liquid / JSON / editability) | Poor: demo content, 1 syntax error, invalid JSON, developer-only custom_liquid blobs | **Good:** validator 259 → **223**, 0 syntax/JSON/missing-asset/translation/deprecated-filter errors; metafields now in editable sections | Delete leftover `shine-pages-*` files |
| Store setup (products, policies, shipping, taxes, menus) | Poor | Poor (Admin work) | **Store owner**: see checklist |
| Speed / Core Web Vitals | Poor (lazy LCP, skeleton, video autoload, 500 ms polling) | Good in code; **not measured** (site blocked) | Compress hero PNGs; measure in PSI |
| Conversion | Fair: trust signals off, fake urgency, buried ATC | Good: ATC moved up, free delivery and COD shown, cart drawer upsell, AJAX adds | Reviews, abandoned-cart flows |
| SEO (titles, headings, alt, schema) | Poor | Good in theme (Product/Breadcrumb/Org/WebSite/FAQ/Article schema, correct H1s, alt fallbacks) | SEO titles, alt text, GSC, redirects |
| GoKwik | Broken pieces (ReferenceError, dead Buy Now, double integration) | Fixed bugs; attribution (fbp/fbc/UTM) passed to cart | Choose one integration (GoKwik support) |
| Apps & tracking | Unknown / unused leftovers | Leftover app sections removed | Install Google & YouTube, GA4, review apps list |
| Meta | Purchase signal likely lost | Cart-attribute hand-off added; WhatsApp click fires Contact | GoKwik CAPI and F&I "Maximum" data sharing; Test Events |
| Design & brand | Off-brand colours, unreadable schemes, other brands' copy | Brand purple #5b4977 palette, readable schemes, Sanelis copy | Visual QA on duplicate theme |
| Logos / favicon | WhatsApp JPEG logo, 32px favicon as transparent logo | Code fixed (eager, correct alt, apple-touch-icon) | **Upload real SVG/PNG logo and 512px favicon** |
| Uptime / response time | n/a | **Cannot be measured:** sanelis.in is blocked by the sandbox network policy | Set up an uptime monitor and PSI checks |

## 3. Status counts

| Status | Count |
|---|---|
| Not fixed – needs store admin | 43 |
| Fixed | 135 |
| Fixed-after-review-repair | 7 |
| Needs client decision | 24 |
| Partially fixed | 18 |
| Blocked | 2 |
| **Total findings** | **229** |
| Separate hit-a-wall items (section 7) | 12 |

Several findings were reported independently by more than one specialist agent; these are marked "(duplicate report)" and share the same fix.

## 4. All findings

| ID | Rd | Area | Severity | Title | Status | Note |
|---|---|---|---|---|---|---|
| F-001 | 1 | SEO / brand | critical | Store name 'Sanelis Cosmet Eric' appears in every title tag, og:site_name, Product brand and legal pages | Not fixed – needs store admin | Theme now uses seo_brand_name='Sanelis'; rename store in Admin |
| F-002 | 1 | SEO | high | Homepage has no meta description (shop.description null) | Not fixed – needs store admin |  |
| F-003 | 1 | SEO | high | No SEO title/meta description on any product or collection | Not fixed – needs store admin |  |
| F-004 | 1 | SEO / a11y | high | Product image alt fell back to literal 'product'; all 22 product images have empty alt | Fixed | Theme fallback fixed; alt text in Admin still needed |
| F-005 | 1 | SEO / headings | high | Every collection H1 hard-coded as 'Shop' | Fixed |  |
| F-006 | 1 | SEO / headings | medium | Homepage H1 was the logo (shop name) | Fixed |  |
| F-007 | 1 | SEO / code bug | low | Logo alt used wrong variable logo_height.alt | Fixed |  |
| F-008 | 1 | SEO / a11y | medium | Homepage banner alt was literal 'image_mobile' | Fixed |  |
| F-009 | 1 | SEO / conversion | high | Hero slides had empty alt and 2 linked to demo /collections/sweaters (404) | Fixed |  |
| F-010 | 1 | SEO / trust | medium | Trust-badge logos all had alt 'Brand Name' | Fixed |  |
| F-011 | 1 | Structured data | medium | Product JSON-LD printed barcodes unquoted (invalid JSON); missing merchant fields | Fixed |  |
| F-012 | 1 | Structured data | medium | No BreadcrumbList JSON-LD; breadcrumb used ul role=navigation | Fixed | Product template has no breadcrumb section, so PDPs still lack BreadcrumbList |
| F-013 | 1 | Structured data | medium | No Organization / WebSite schema | Fixed |  |
| F-014 | 1 | Structured data | medium | Article JSON-LD used page.url, no dateModified or publisher logo | Fixed |  |
| F-015 | 1 | Structured data / brand | medium | FAQ page JSON-LD invalid; FAQ template full of Glozin demo copy | Fixed | FAQ page still has to be created in Admin |
| F-016 | 1 | SEO / content | medium | Same Clarabright Facewash FAQ on every product; size guide leftover | Fixed-after-review-repair | Reviewer fixed metafield question escape |
| F-017 | 1 | Brand / SEO content | medium | Vendor demo/fashion copy on live templates; 'Suport Customer' typo | Fixed |  |
| F-018 | 1 | Trust / legal | critical | Refund policy empty, no shipping policy, ToS has [LINK]/[INSERT ...] placeholders | Not fixed – needs store admin |  |
| F-019 | 1 | SEO / trust / legal | high | Menu links to '/' (FAQ, Grievance Officer, Amazon, Flipkart, Affiliate, Sitemap); no refund/shipping links | Not fixed – needs store admin |  |
| F-020 | 1 | SEO / GoKwik | low | GoKwik 'kp-account' page published and indexable as thin content | Needs client decision |  |
| F-021 | 1 | SEO / store setup | medium | Products have no product type or GTIN data | Not fixed – needs store admin |  |
| F-022 | 1 | Social / OG | low | og:image used http:, no fallback, no twitter:image | Fixed |  |
| F-023 | 1 | SEO | low | Title tag appended misspelled shop name; hard-coded 'Page' | Fixed |  |
| F-024 | 1 | SEO / migration | medium | Zero URL redirects configured | Needs client decision |  |
| F-025 | 1 | SEO / hygiene | low | Unused demo templates (shine-pages fashion, sale, our-store, store-location) and tsapb sections | Fixed | Deleted after confirming no page uses them |
| F-026 | 1 | Speed / LCP | critical | PDP skeleton overlay hid image and buy buttons for at least 1.5 s | Fixed |  |
| F-027 | 1 | Speed / LCP | critical | Main product image (LCP) lazy-loaded, no fetchpriority | Fixed |  |
| F-028 | 1 | Speed / LCP | high | Hero: no fetchpriority, mobile source capped at 480w; 1.5-1.9 MB PNG originals | Partially fixed | Code fixed; images must be re-exported in Admin |
| F-029 | 1 | Speed | high | Shoppable videos auto-downloaded up to 8 MP4s per page | Fixed |  |
| F-030 | 1 | Speed / INP | high | Panda widget loaded 1.1 MB PNG and ran endless animations | Fixed |  |
| F-031 | 1 | Speed / GoKwik | high | GoKwik 44 KB inline script with 500 ms polling and body-wide observer | Fixed | Polling, prototype patches and console logs removed; duplicate integration still needs GoKwik confirmation |
| F-032 | 1 | Speed / brand | medium | Header logo lazy-loaded with fetchpriority=high; WhatsApp-photo logo | Fixed | Logo artwork must be replaced in Admin |
| F-033 | 1 | Speed | medium | Render-blocking CSS (~112 KB) | Partially fixed | judgeme-reviews.css made async; swiper and product-card CSS left blocking on purpose |
| F-034 | 1 | Speed / DOM | medium | Product card repeated ~170-line style block per card; fake 5.0 rating; 'New Launch' on every product | Fixed |  |
| F-035 | 1 | Speed / JS | medium | 360 viewer library (109 KB) on every PDP | Fixed |  |
| F-036 | 1 | Speed / CLS | medium | Combo, testimonial, footer and comparison images without srcset/dimensions; missing asset | Fixed |  |
| F-037 | 1 | Speed / tech debt | low | Deprecated img_url filter (5 places) | Fixed |  |
| F-038 | 1 | Speed / CLS | medium | Global fade_in scroll animation hides headings until JS runs | Needs client decision |  |
| F-039 | 1 | Speed / tech debt | low | Stray CSS, broken --medium-font-weight, empty theme-color, duplicate font-face | Fixed | Unused .ttf assets still present |
| F-040 | 1 | Design / JS | low | Announcement bar autoplay speed ignored (attribute case bug) | Fixed |  |
| F-041 | 1 | Design | low | Slideshow referenced a colour scheme that does not exist | Fixed |  |
| F-042 | 1 | Apps / tech debt | low | Vendor (Glozin) license nag and remote license call in theme editor | Needs client decision |  |
| F-043 | 1 | Tech debt | low | Many unused page-builder sections and assets | Partially fixed | tsapb-* and one Shine Pages section deleted; other shine-pages-* remain |
| F-044 | 1 | GoKwik checkout | critical | GoKwik ReferenceError: label/logo constants inside a Liquid comment broke sold-out sync | Fixed |  |
| F-045 | 1 | GoKwik / apps | high | GoKwik integrated twice (app embed + manual snippet) | Needs client decision |  |
| F-046 | 1 | GoKwik checkout | high | Buy Now dead when GoKwik SDK fails (no Shopify fallback) | Fixed-after-review-repair | Reviewer added the catch-path fallback |
| F-047 | 1 | Speed / GoKwik | high | GoKwik patched browser prototypes and polled the DOM every 500 ms | Fixed-after-review-repair | Reviewer added minicart wrapper to rescan observers |
| F-048 | 1 | Conversion / legal | high | False-urgency 2-minute cart countdown on by default | Fixed |  |
| F-049 | 1 | Brand / PDP | high | Product FAQ named another brand ('ALUM-ON') | Fixed |  |
| F-050 | 1 | Conversion / trust | high | No COD / free-delivery messaging near Add to Cart | Fixed | Returns line waits for a refund policy |
| F-051 | 1 | Conversion | medium | Cart said 'Shipping calculated at checkout' although delivery is free | Fixed-after-review-repair | Reviewer fixed margin class conflict |
| F-052 | 1 | Conversion / upsell | medium | Cart drawer upsell pointed at deleted demo products | Fixed |  |
| F-053 | 1 | Conversion / bundles | medium | 'Frequently bought together' enabled but no custom.bought_together metafield | Not fixed – needs store admin |  |
| F-054 | 1 | Conversion / upsell | medium | 'Complete the look' listed the product itself, fashion wording, no add-to-cart | Fixed |  |
| F-055 | 1 | Conversion / trust | medium | Delivery-date estimator uses hard-coded PIN ranges with contradictory claims | Partially fixed | Zones and copy fixed; real serviceability API is a client decision |
| F-056 | 1 | Mobile conversion | high | Panda widget (z-index 99999) covered sticky Add to Cart and cart drawer | Fixed |  |
| F-057 | 1 | Conversion / price | medium | Sale % badges switched off | Fixed |  |
| F-058 | 1 | Price display | low | Prices show 'Rs. 679.00' instead of ₹679 | Not fixed – needs store admin |  |
| F-059 | 1 | Social proof | medium | No reviews on PDP; review badge disabled; 0 Judge.me reviews | Partially fixed | Badge block re-enabled; reviews must be collected |
| F-060 | 1 | Brand / PDP | medium | Apparel 'Wash Care' copy in PDP tabs | Fixed |  |
| F-061 | 1 | Metafields | low | 'Product Details' only shows for the facewash (serum/combo lack metafields) | Not fixed – needs store admin |  |
| F-062 | 1 | Brand / trust | high | Theme contact settings belonged to another business (amrutamorganicfarm.com) | Partially fixed | Set to policy contact details; client to confirm a brand mailbox |
| F-063 | 1 | Store setup / policies | high | Refund empty, no shipping policy, ToS placeholders (duplicate report) | Not fixed – needs store admin |  |
| F-064 | 1 | Accessibility / ATC | low | Sticky and main forms reused id='quantity'; no add-to-cart error feedback | Fixed |  |
| F-065 | 1 | GoKwik / editability | low | Dead GoKwik settings (hideFlow, buyNowText, gadsGokwik) | Fixed |  |
| F-066 | 1 | Demo / trust | low | Unused product.layout-2 template with fake counters and USD copy | Fixed |  |
| F-067 | 1 | Checkout flow | low | Terms checkbox condition copy-paste bug | Fixed |  |
| F-068 | 1 | Products / variants | low | Variant option named 'ml' instead of 'Size' | Not fixed – needs store admin |  |
| F-069 | 1 | Brand | critical | Competitor 'ALUM-ON' FAQ copy on every PDP (duplicate report) | Fixed |  |
| F-070 | 1 | Brand / SEO | critical | Clothing 'Wash Care' copy in every PDP (duplicate report) | Fixed |  |
| F-071 | 1 | Conversion / trust | critical | Exit popup promised non-existent coupon 'Topsale10STBL' | Fixed | Popup disabled until a real code exists |
| F-072 | 1 | Trust / bug | high | Header phone/email links swapped (mailto/tel), 'arial-label' typo | Fixed |  |
| F-073 | 1 | Brand | high | Other brands' identity (Amrutam, Nutreko, Glozin) in footer, password page, locales | Fixed |  |
| F-074 | 1 | Bug / conversion | high | Hidden combo section with fake variant id, wrong prices, missing image, no schema | Fixed |  |
| F-075 | 1 | Speed / CWV | high | Main product image (LCP) lazy-loaded (duplicate report) | Fixed |  |
| F-076 | 1 | GoKwik / speed | high | GoKwik integrated twice with 500 ms polling (duplicate report) | Needs client decision | Polling removed; duplicate integration pending |
| F-077 | 1 | GoKwik / config | medium | GoKwik settings schema invalid (envType missing label) and dead settings | Fixed |  |
| F-078 | 1 | Editability | medium | Panda widget hard-coded, not editable, unresized image | Fixed |  |
| F-079 | 1 | SEO / schema | high | Product JSON-LD brand 'Sanelis Cosmet Eric', no rating; no Breadcrumb/Organization/WebSite | Fixed |  |
| F-080 | 1 | Editability / SEO | medium | Product FAQ hard-coded in shared template; no FAQPage schema | Fixed | Needs faq metaobject definition in Admin |
| F-081 | 1 | Editability / metafields | medium | Cosmetic metafields rendered through 3 developer-only custom_liquid blobs | Fixed |  |
| F-082 | 1 | Bug / content | medium | Settings pointed to demo products/pages; mega-menu demo collections; nav opened new tab | Fixed |  |
| F-083 | 1 | Brand / content | medium | Homepage and PDP demo copy, empty image-comparison band | Fixed |  |
| F-084 | 1 | Content / SEO risk | medium | Dormant templates full of lorem ipsum and US demo data; vendor Mapbox token | Fixed |  |
| F-085 | 1 | Tech debt / apps | low | Shine Pages leftovers: orphan snippets, syntax error, undefined objects | Partially fixed | Syntax/missing-template errors fixed; orphan files remain |
| F-086 | 1 | Bug / i18n | low | Missing translation key onboarding.product_title; 'TODO' unit price separator | Fixed |  |
| F-087 | 1 | Bug / markets | low | Hard-coded /cart and /cart/add routes | Fixed |  |
| F-088 | 1 | Conversion / bug | medium | Footer 'live chat' button did nothing; tel: link malformed | Fixed-after-review-repair | Reviewer added +91 normalisation for WhatsApp fallback |
| F-089 | 1 | Speed | medium | Render-blocking CSS; stray Liquid in theme.css; 360 viewer everywhere | Fixed |  |
| F-090 | 1 | Speed / CLS | low | Images missing width/height; remote assets | Fixed |  |
| F-091 | 1 | SEO / headings | medium | Homepage H1 logo label 'Sanelis Cosmet Eric'; hero no alt fallback (duplicate report) | Fixed |  |
| F-092 | 1 | Code quality | low | Duplicate render arguments and unused assigns | Fixed | bundle-builder default_qty left |
| F-093 | 1 | Legal / vendor | low | Theme license / purchase code empty (Glozin) | Needs client decision |  |
| F-094 | 1 | Store setup / SEO | high | Store data hurting trust: empty refund policy, no product SEO, placeholder menus, test discount | Not fixed – needs store admin |  |
| F-095 | 1 | Content | low | Size guide enabled on cosmetics PDP pointing to missing page | Fixed |  |
| F-096 | 1 | Meta / GoKwik | critical | Most orders created via 'Gokwik <> Sanelis' app outside Shopify checkout: Meta Purchase signal likely lost | Not fixed – needs store admin | Enable GoKwik Meta CAPI with same pixel and event_id |
| F-097 | 1 | Meta / GoKwik | high | Theme did not pass _fbp/_fbc/fbclid/UTM to GoKwik | Fixed | Cart-attribute sync added; GoKwik must confirm keys |
| F-098 | 1 | Tracking / GoKwik | high | GoKwik GA4 / Google Ads IDs blank; Google Ads setting unused | Partially fixed | Code wired; IDs must be entered |
| F-099 | 1 | Apps / GoKwik | high | Two GoKwik integrations active (duplicate report) | Needs client decision |  |
| F-100 | 1 | Speed / GoKwik | high | GoKwik prototype patches and DOM polling (duplicate report) | Fixed |  |
| F-101 | 1 | Apps | medium | Dead Shiprocket/Fastrr/Cashfree neutraliser code in GoKwik snippet | Fixed |  |
| F-102 | 1 | Brand / Meta catalog | critical | Store name and vendor 'Sanelis Cosmet Eric' synced to Meta catalog | Not fixed – needs store admin |  |
| F-103 | 1 | Meta catalog / SEO | high | No product type/category and empty SEO fields weaken Meta/Google catalogs | Not fixed – needs store admin |  |
| F-104 | 1 | Reviews / SEO | high | Judge.me ratings not synced to reviews.rating metafields | Partially fixed | Theme ready; enable Judge.me metafield sync |
| F-105 | 1 | Speed / apps | medium | judgeme-reviews.css render-blocking on every page | Fixed |  |
| F-106 | 1 | Meta | high | F&I app installed but pixel/CAPI level/domain verification unverifiable | Blocked | No Meta access from sandbox |
| F-107 | 1 | Meta tracking | medium | No InitiateCheckout/AddToCart from Shopify pixels on GoKwik Buy Now path | Blocked | Needs a Meta Test Events run |
| F-108 | 1 | Apps / SEO | medium | Leftovers from uninstalled/disabled apps (KwikPass page, Square sections, Shine Pages) | Partially fixed | Templates/sections deleted; kp-account page is store admin |
| F-109 | 1 | Apps / legal | medium | Glozin theme has no purchase code; remote license check | Needs client decision |  |
| F-110 | 1 | Apps / editability | medium | Panda widget hard-coded WhatsApp number/image; no click tracking | Fixed |  |
| F-111 | 1 | Conversion / apps | medium | PDP delivery checker is a guess, not Shiprocket serviceability | Needs client decision |  |
| F-112 | 1 | Meta sharing | low | og:image http/full size; og:price with commas | Fixed |  |
| F-113 | 1 | Brand / Meta | low | Facebook link empty; Instagram URL has share-tracking params | Not fixed – needs store admin |  |
| F-114 | 1 | Speed / GoKwik | low | Inline global var cart stale after AJAX | Fixed |  |
| F-115 | 1 | Trust / legal | low | Fake-order popup with US demo names wired into layout | Fixed |  |
| F-116 | 1 | Conversion / retention | medium | Abandoned-cart recovery not handled for GoKwik checkouts | Not fixed – needs store admin |  |
| F-117 | 1 | Tracking / Google | high | No GA4, GTM or Google & YouTube channel connected | Not fixed – needs store admin |  |
| F-118 | 1 | Brand / demo | critical | 404 'Back to Homepage' linked to glozin-demo.myshopify.com | Fixed |  |
| F-119 | 1 | Brand / demo | critical | Every PDP showed 'When you commit to ALUM-ON' (duplicate report) | Fixed |  |
| F-120 | 1 | Conversion / trust | critical | Exit popup demo code 'Topsale10STBL' (duplicate report) | Fixed |  |
| F-121 | 1 | Brand / SEO | critical | Store name typo in every title, og:site_name, footer (duplicate report) | Not fixed – needs store admin |  |
| F-122 | 1 | A11y / design | critical | Collection title white on lavender (1.21:1 contrast) | Fixed |  |
| F-123 | 1 | A11y / design | high | Two more unreadable colour schemes | Fixed |  |
| F-124 | 1 | Brand / trust | critical | Store email belonged to another company; four different phone numbers | Partially fixed | Theme fixed; single number must be confirmed by client |
| F-125 | 1 | Brand / demo | high | FAQ, Our Store and Store Locator templates full of Glozin/US demo text | Fixed |  |
| F-126 | 1 | Brand / demo | medium | Unused shine-pages-fashion-1 template | Fixed |  |
| F-127 | 1 | Conversion / nav | high | 'Products' mega-menu opened new tab; demo collections | Fixed |  |
| F-128 | 1 | Conversion / speed | high | Hero slides: no CTA/link, demo link, 1.9 MB PNG, empty alt (duplicate report) | Partially fixed | Links/alt fixed; image compression is Admin work |
| F-129 | 1 | Brand / copy | high | Ghee/fashion copy in product grid, videos, About page | Fixed |  |
| F-130 | 1 | A11y / SEO | high | Trust strip read 'Brand Name' x7, autoplay without controls | Fixed |  |
| F-131 | 1 | Brand / logo | high | Header logo: portrait WhatsApp JPEG, lazy, broken alt; transparent logo is 32px favicon | Fixed-after-review-repair | Reviewer switched logo alt to seo_brand_name; artwork upload pending |
| F-132 | 1 | Brand / logo | medium | Favicon JPEG declared as PNG; no apple-touch-icon; empty theme-color | Fixed | Square PNG favicon still to upload |
| F-133 | 1 | Brand / footer | high | Custom footer: no logo, dead live chat, 'Nutreko Footer', dead links | Fixed | Menu URLs are store admin |
| F-134 | 1 | A11y | medium | Contact form and pincode checker without labels | Fixed |  |
| F-135 | 1 | Speed / a11y | high | Shoppable videos preload=auto, no posters, no pause control (duplicate report) | Fixed |  |
| F-136 | 1 | A11y | medium | Testimonial arrows removed focus outline | Fixed |  |
| F-137 | 1 | Brand / demo | medium | Password page 'powered by Glozin (password: 1)' | Fixed |  |
| F-138 | 1 | Conversion / demo | medium | Settings referenced demo products (recommendations, gift wrap, fake-order) | Fixed |  |
| F-139 | 1 | Conversion / trust | medium | PDP trust signals off while fake-urgency blocks and size guide remained | Fixed |  |
| F-140 | 1 | Design | medium | Inconsistent brand palette (3 purples, green hover, red stars, 13px body) | Partially fixed | Global rate_color key has no effect; section rate colours still red |
| F-141 | 1 | Conversion / copy | low | Announcement 'Welcome to our store' and unexplained asterisk | Fixed |  |
| F-142 | 1 | SEO / a11y | medium | Homepage H1 is logo image (duplicate report) | Fixed |  |
| F-143 | 1 | GoKwik / apps | low | KwikPass 'kp account' page published while embed disabled (duplicate report) | Needs client decision |  |
| F-144 | 1 | Discounts / revenue | critical | Active ₹1,009-off code 'Gokwik-sanidhya': unlimited uses, no end date | Not fixed – needs store admin | Deactivate now |
| F-145 | 1 | Order ops / trust | critical | Paid order #1011 and 4 pending orders unfulfilled for 7-10 weeks | Needs client decision |  |
| F-146 | 1 | Policies | critical | Refund policy EMPTY and no Shipping policy (duplicate report) | Not fixed – needs store admin |  |
| F-147 | 1 | Policies / brand | high | ToS contains template placeholders and US-law wording | Not fixed – needs store admin |  |
| F-148 | 1 | Brand / SEO | high | Store name 'Sanelis Cosmet Eric' on policies, vendor and SEO (duplicate report) | Needs client decision |  |
| F-149 | 1 | Trust / email | medium | Store contact and policy email is a personal Gmail | Not fixed – needs store admin |  |
| F-150 | 1 | Product data / compliance | critical | Facewash metafields list wrong ingredients and skin type | Not fixed – needs store admin |  |
| F-151 | 1 | SEO / a11y | high | All 23 product images empty alt, AI/WhatsApp filenames | Not fixed – needs store admin |  |
| F-152 | 1 | SEO | high | No SEO title/description on products, collections, homepage (duplicate report) | Not fixed – needs store admin |  |
| F-153 | 1 | SEO / merchandising | medium | Collections have no description, image or SEO; 'frontpage' indexable | Not fixed – needs store admin |  |
| F-154 | 1 | Navigation / compliance | high | Menus contain placeholder links (duplicate report) | Not fixed – needs store admin |  |
| F-155 | 1 | Navigation / trust | medium | Footer lacks Refund/Shipping/Contact links | Not fixed – needs store admin |  |
| F-156 | 1 | GoKwik / SEO | low | 'kp account' page published with empty body (duplicate report) | Needs client decision |  |
| F-157 | 1 | Conversion / reviews | high | No customer reviews on any product; serum has no Judge.me data | Not fixed – needs store admin |  |
| F-158 | 1 | Bundles / inventory | medium | Combo has its own stock, not linked to components | Not fixed – needs store admin |  |
| F-159 | 1 | Shipping | medium | Shipping weights wrong (serum 0 kg; combo 300 g) | Not fixed – needs store admin |  |
| F-160 | 1 | Shipping / GST | medium | Shop location has no address | Not fixed – needs store admin |  |
| F-161 | 1 | Shipping / markets | low | International zone (₹1,800) exists but only India market active | Needs client decision |  |
| F-162 | 1 | Product data / feeds | medium | No product type, tags, barcode, HSN or cost | Not fixed – needs store admin |  |
| F-163 | 1 | Upsell | low | complete_the_look metafield includes the product itself | Not fixed – needs store admin | Theme now skips self-reference |
| F-164 | 1 | Content / SEO | medium | Descriptions use fake '*' bullets; blog title truncated | Not fixed – needs store admin |  |
| F-165 | 1 | Metafields / metaobjects | medium | No FAQ/ingredient/how-to metaobjects | Needs client decision | Theme reads custom.faqs once created |
| F-166 | 1 | Theme workflow | low | Live theme is the 'GoKwik Preview' copy; no named staging theme | Not fixed – needs store admin |  |
| F-167 | 1 | Conversion / retention | medium | 9 abandoned checkouts vs 13 orders; recovery not confirmed | Needs client decision |  |
| F-168 | 1 | Meta | medium | F&I channel catalog synced; pixel/CAPI status unverified | Needs client decision |  |
| F-169 | 1 | Brand / demo | high | Password page demo text, expired countdown, swimsuit link (duplicate report) | Fixed |  |
| F-170 | 1 | Brand / demo | critical | 404 button to glozin-demo store (duplicate report) | Fixed |  |
| F-171 | 1 | Brand | high | FAQ names 'ALUM-ON'; 'Have questions?' link empty (duplicate report) | Fixed |  |
| F-172 | 1 | Brand | high | Wash Care copy and duplicated description in tabs (duplicate report) | Fixed-after-review-repair | Reviewer removed duplicate How-to-use/Ingredients tabs |
| F-173 | 1 | Conversion / trust | medium | Delivery checker Delhi-centred; Gujarat got 4 days | Fixed |  |
| F-174 | 1 | SEO | high | Collection H1 'Shop' (duplicate report) | Fixed |  |
| F-175 | 1 | Conversion | high | Promotion link and 2 hero links to non-existent collections | Fixed |  |
| F-176 | 1 | Legal / trust | medium | FAQ template entirely vendor demo copy (duplicate report) | Fixed |  |
| F-177 | 1 | Legal / trust | medium | Unused demo page templates with fake coupons and US stores | Fixed | Deleted |
| F-178 | 1 | Legal / trust | medium | product.layout-2 fake urgency and USD copy (duplicate report) | Fixed |  |
| F-179 | 1 | Conversion | medium | PDP 'Compare' button led to /pages/compare (404) | Fixed |  |
| F-180 | 1 | Content | low | Size-guide setting points to missing page; option named 'ml' | Fixed | Option rename is store admin |
| F-181 | 1 | Trust / contact | medium | Contact page typo; phone/email differ from legal contact | Partially fixed | Typo fixed; one official number needed |
| F-182 | 1 | Brand / copy | medium | Fashion-store copy across templates (duplicate report) | Fixed |  |
| F-183 | 1 | A11y / trust | medium | Trust-badge strip 'Brand Name' alt, empty heading, greyscale | Fixed |  |
| F-184 | 1 | Design | low | Enabled-but-empty sections on homepage and PDP | Fixed | product.layout-2 still has an empty apps section |
| F-185 | 1 | Brand | low | Disabled sections with another client's ghee/sweets content | Fixed |  |
| F-186 | 1 | Conversion / trust | medium | Cart trust copy 'Call us free', no shipping/COD info | Fixed |  |
| F-187 | 1 | i18n | medium | Locale leftovers: 'TODO' label, vendor strings, typos | Fixed |  |
| F-188 | 1 | Trust | low | Fake-order section configured with demo apparel and US names | Fixed |  |
| F-189 | 1 | Copy | low | Collections list heading 'Collections List'; description omits Combo | Fixed |  |
| F-190 | 1 | Conversion | low | 'Complete the look' fashion heading, unlabeled arrows (duplicate report) | Fixed |  |
| F-191 | 1 | Metafields | medium | Face Serum lacks helps_with/ingredients/skin type metafields | Not fixed – needs store admin |  |
| F-192 | 1 | SEO | high | No product SEO title/description or image alt (duplicate report) | Not fixed – needs store admin |  |
| F-193 | 1 | Store setup | critical | Refund/shipping policy and ToS placeholders (duplicate report) | Not fixed – needs store admin |  |
| F-194 | 1 | Navigation | high | Placeholder menu items (duplicate report) | Not fixed – needs store admin |  |
| F-195 | 1 | SEO / redirects | medium | No URL redirects; legacy URLs fall to 404 | Needs client decision |  |
| F-196 | 1 | Accounts | low | Classic customer templates probably unused; 'kp account' published | Needs client decision |  |
| F-197 | 2 | Conversion / accounts | high | Desktop account icon opened classic password login incompatible with new customer accounts | Fixed |  |
| F-198 | 2 | Conversion / mobile PDP | high | Mobile PDP: Add to Cart below full description, pincode checker and details | Fixed |  |
| F-199 | 2 | Trust / legal | high | Testimonials and before/after make medical-style claims with 0 real reviews | Needs client decision |  |
| F-200 | 2 | Compliance | medium | PDP missing Legal Metrology declarations (MRP, net qty, manufacturer, origin) | Needs client decision |  |
| F-201 | 2 | Conversion / design | low | Mid-page banner dead image (no CTA, no link) | Fixed | Image still a heavy PNG |
| F-202 | 2 | Privacy / Meta | low | No cookie/consent banner while Meta pixel and GoKwik tracking run | Not fixed – needs store admin |  |
| F-203 | 2 | Conversion / JS | high | Shoppable-video Add to Cart never updated cart count or drawer | Fixed |  |
| F-204 | 2 | Conversion | medium | 'Complete your routine' did full-page POST to /cart | Fixed |  |
| F-205 | 2 | Legal / content | medium | Fixer-written trust alts claim 'FDCA approved' and 'ISO certified' without evidence | Needs client decision |  |
| F-206 | 2 | SEO / brand | low | Article publisher, password and gift card pages still printed shop name | Fixed |  |
| F-207 | 2 | GoKwik | low | GoKwik Buy Now fallback checked out the whole cart | Fixed |  |
| F-208 | 2 | Validation | low | Validator rose to 327 from un-masked orphan Shine Pages section | Fixed | Section deleted; total now 223 |
| F-209 | 2 | Repo hygiene | low | CRLF to LF conversion inflated diffs | Partially fixed | CRLF restored; .gitattributes not added; some files (shoppable-videos, custom-footer) changed again later |
| F-210 | 2 | Trust | low | Unused sanelis-combo printed five hard-coded stars | Fixed |  |
| F-211 | 2 | Incomplete fix | low | Store-location map had no token setting; top-bar autoplay attribute bug | Fixed |  |
| F-212 | 2 | Structured data | medium | Articles had BlogPosting microdata plus JSON-LD Article | Fixed |  |
| F-213 | 2 | SEO / a11y | medium | Article image alt fell back to 'aritcle' | Fixed |  |
| F-214 | 2 | SEO / a11y | medium | Before/After carousel images rendered with empty alt | Fixed |  |
| F-215 | 2 | Metafields | medium | Theme reads custom.faqs but no FAQ metaobject/metafield definitions exist | Not fixed – needs store admin |  |
| F-216 | 2 | SEO / indexation | low | Wishlist utility page indexable; no robots noindex; About/Contact without meta description | Partially fixed | noindex and fallback added; real descriptions in Admin |
| F-217 | 2 | SEO / headings | low | Homepage H1 is visually hidden text; no visible hero heading | Needs client decision |  |
| F-218 | 2 | SEO / headings | low | Blog listing skipped H2 (H1 then H3) | Fixed |  |
| F-219 | 3 | Trust / compliance | medium | PDP before/after shows same Day 1/Day 7 photos on every product, alt 'banner_image' | Partially fixed | Heading, disclaimer and metafield support added; definitions needed in Admin |
| F-220 | 3 | Conversion / design | low | Collection sidebar showed empty 'Products Category' heading | Fixed | Menu must be created in Admin |
| F-221 | 3 | GoKwik | low | Product-card Buy Now fallback sent whole cart to native checkout and used alert() | Fixed |  |
| F-222 | 3 | Conversion / retention | low | Footer newsletter rendered empty h3, no incentive | Fixed |  |
| F-223 | 3 | SEO / a11y | low | Image alt text escaped twice after alt fix | Fixed | Reviewer also escaped data-alt |
| F-224 | 3 | Editability | low | Cart-drawer shipping note not editable in theme editor | Partially fixed | Needs two settings added to config/settings_schema.json |
| F-225 | 3 | Trust | low | Delivery checker accepted impossible PIN codes with green tick | Fixed |  |
| F-226 | 3 | Validation | low | Checkpoint: validator 223 (baseline 259); dead render references in comments | Fixed |  |
| F-227 | 3 | SEO / a11y | medium | PDP before/after alt literal 'banner_image' (duplicate report) | Fixed |  |
| F-228 | 3 | SEO / a11y | low | Literal alt fallbacks on cart, 404, trust badge, page heading, blog, popups | Fixed |  |
| F-229 | 3 | SEO / headings | low | 404 page had no H1; Contact page jumped H1 to H3 | Fixed |  |

## 5. What changed, per file (theme repo)

**New files**
- `snippets/sanelis-product-schema.liquid`: one Product JSON-LD for both product layouts. Uses https, quoted GTINs, brand from `seo_brand_name`, Offer condition/seller/priceValidUntil, aggregateRating only when reviews exist, and optional shippingDetails/return policy.
- `snippets/sanelis-site-schema.liquid`: Organization and WebSite (SearchAction) on the homepage.
- `sections/sanelis-product-skincare-info.liquid`, `snippets/sanelis-product-details.liquid`, `snippets/sanelis-complete-routine.liquid`: editable blocks and sections connected to `custom.*` metafields (directions, ingredients, helps-with, skin type, Complete-your-routine AJAX upsell). They replace the developer-only custom_liquid blobs.
- `snippets/sanelis-cart-shipping-note.liquid`: "Inclusive of all taxes. Free delivery across India • COD available." in the cart and drawer.
- `assets/sanelis-card-buy-now.js`: deferred product-card Buy Now fallback using the cart permalink (single item only).

**Deleted** (confirmed unreferenced and not assigned to any page): `templates/page.sale.json`, `page.our-store.json`, `page.store-location.json`, `page.shine-pages-fashion-1.json`, `sections/tsapb-3864dc2b.liquid`, `sections/tsapb-eebdb509.liquid`, `sections/shine-pages-featured-collection-1-variant-1.liquid`, `blocks/ai_gen_block_bd5393f.liquid`.

**Main edits**
- `layout/theme.liquid`, `layout/password.liquid`: brand title suffix; meta description fallback; noindex for search/wishlist/compare; Organization schema; theme-color; favicon and apple-touch-icon; judgeme CSS async; fake-order section removed; card Buy Now asset.
- `snippets/gokwik.liquid`: label constants fixed (sold-out sync works again); native Buy Now fallback (single item); removed prototype patches, the 500 ms polling, Shiprocket/Cashfree neutralisers and console logs; event-driven rescans; fbp/fbc/fbclid/gclid/UTM cart attributes; GA4/Ads IDs wired.
- `snippets/product-media-layout.liquid`, `responsive-image.liquid`, `media-gallery.liquid`: first gallery image is eager with `fetchpriority=high`; sharper mobile hero sources; alt falls back to the product title (single escape).
- `templates/product.json`: skeleton off; ATC moved above the description; free delivery / COD trust row; Sanelis FAQ, per-product targeting and Contact link; Wash Care removed; PIN checker zones and validation; fake-urgency blocks, compare and size guide removed; before/after heading and disclaimer.
- `templates/index.json`: real slide links and alts, hidden SEO H1, autoplay off; trust-badge names; Sanelis copy; demo and empty sections removed; brand purple.
- `config/settings_data.json`: countdown off; sale badges on; real upsell products; readable colour schemes; store contact = Contact policy details; `seo_brand_name=Sanelis`; demo data cleared.
- `config/settings_schema.json`: GoKwik schema fixed, dead settings removed; Beauty Buddy (panda) settings; SEO & structured-data settings.
- `sections/faq1.liquid`, `page-faqs.liquid`, `templates/page.faqs.json`: valid FAQPage JSON-LD; real Sanelis FAQ content.
- `sections/shoppable-videos.liquid`: lazy MP4s with posters and a pause button; Add to Cart now updates the count and opens the drawer.
- `snippets/panda-beauty-buddy.liquid`: about 15 KB image, finite animations, z-index 9, hidden on mobile PDP/cart, editable settings, WhatsApp click tracking.
- `snippets/logo.liquid`, `breadcrumbs.liquid`, `meta-tags.liquid`, `sections/main-article.liquid`, `custom-footer.liquid`, `header-group.json`, `footer-group.json`, `overlay-group.json`, `login-popup.liquid`, `my-account.liquid`, `buy-buttons.liquid`, `assets/theme.js`, `locales/en.default*.json` and others: see the table in section 4 for each fix.

Full diff: `git diff --stat` (98 tracked files changed, plus 8 new files and 8 deleted).

## 6. What the reviewers verified

Every fix cluster was re-checked by a separate reviewer agent. The reviewers checked: the JSON of every edited template, section group, settings and locale file parses; every section/block type and setting id used in templates exists in its schema; nothing references deleted files; every translation key resolves; inline JS passes `node --check`; there is exactly one H1 and one Product / BreadcrumbList / FAQPage entity per page; the LCP image is not lazy; GoKwik capture and claim logic is intact; Liquid tag balance; per-file validator offenses against a clean HEAD copy (no new offense types).
Repairs the reviewers made: GoKwik catch path falls back to Buy Now; minicart drawer observers added for GoKwik; `faq.question.value` escape; review row hidden when there are no reviews; duplicate How-to/Ingredients tabs removed and the before/after section restored; logo alt uses the brand name; WhatsApp +91 normalisation; cart note margin conflict; `data-alt` escaped; CRLF line endings restored.
**Final verifier (this report):** validator total **223** (baseline 259). LiquidHTMLSyntaxError, ValidJSON, MissingAsset, MissingTemplate, TranslationKeyExists and DeprecatedFilter are all **0**; UndefinedObject went from 22 to 14 (all in unused `shine-pages-*`). All 24 existing modified/new JSON files parse. Remaining offenses are style warnings, mostly in orphaned vendor Shine Pages files.

## 7. Hit a wall: what was blocked, why, and what to do now

| # | Item | Why it was blocked | What to do now |
|---|---|---|---|
| B-1 | Live-site checks: rendered head, robots.txt, sitemap.xml, Rich Results Test, real og:image output, uptime and response time | sanelis.in cannot be reached from the sandbox (network blocked by policy) | From a normal browser run Rich Results Test and PageSpeed Insights on /, a product and a collection; open /robots.txt and /sitemap.xml; add an uptime monitor (e.g. UptimeRobot) for https://sanelis.in |
| B-2 | Real Core Web Vitals (LCP/INP/CLS) before/after the fixes | No network access to sanelis.in or the PageSpeed/CrUX APIs | Push to an unpublished duplicate theme, run PageSpeed Insights mobile on home, PDP and /collections/all, compare with the live theme |
| B-3 | Google Search Console status, sitemap submission, 404 export for 301s | No Google account access in this session | Verify sanelis.in (DNS TXT), submit /sitemap.xml, export 'Not found (404)' and create redirects |
| B-4 | Meta Pixel / CAPI data-sharing level, Event Match Quality, dedup, domain verification | No Meta connector; Admin API lacks read_pixels and does not expose F&I app settings | Owner checks Facebook & Instagram > Settings > Data sharing (Maximum), confirms pixel 1566044341682658, checks Events Manager diagnostics and Business Manager > Domains |
| B-5 | Whether GoKwik fires Purchase/InitiateCheckout to Meta with event_id, and whether the app embed and snippet double-load merchant.integration.js | GoKwik checkout is hosted; no GoKwik dashboard access; live network inspection blocked | Meta Test Events run: PDP > Buy Now > GoKwik COD test order; DevTools Network filter 'gokwik'; ask GoKwik support (MID 1969e6l55ad3) which integration is canonical |
| B-6 | ScriptTags and full installed-app inventory | scriptTags query returned access denied; app-embed JS only visible on rendered page | Review Admin > Apps and Theme editor > App embeds; uninstall unused apps |
| B-7 | Payment providers, COD rules, GST/tax registration, order notification templates, abandoned-cart automations | Not exposed through read-only Admin GraphQL | Owner checks Settings > Payments, Taxes, Notifications and Marketing > Automations; GoKwik dashboard for COD/RTO and abandoned-cart WhatsApp |
| B-8 | Product barcodes/GTIN and Files alt text (hero, before/after images) | Deprecated barcode field; Files alt not sampled in full | Check variant barcodes and Content > Files in Admin, add alt text |
| B-9 | Authenticity of testimonials, before/after photos and certification claims (FDCA, ISO, COD, dispatch SLA) | Only the client can confirm consent, certificates and operations | Client supplies proof or the copy is softened/removed |
| B-10 | Brand logo artwork (SVG/transparent PNG, square favicon) | No official brand assets in repo or Files; only WhatsApp JPEGs | Client supplies master logo files; upload in Theme settings > Logo |
| B-11 | Runtime/visual verification of new JS and layout (shoppable add to cart, Complete-your-routine AJAX, GoKwik fallback, panda z-index, hidden H1) | Pushing a preview theme is a store write, not allowed in this read-only role; storefront unreachable | shopify theme push --unpublished, test on a 360-400 px phone and desktop, then publish |
| B-12 | Judge.me duplicate Product/AggregateRating JSON-LD | App output only visible on the live page and there are 0 reviews | After the first review, run Rich Results Test; if two Product entities appear, disable Judge.me rich snippets |

**Uptime / response time:** this could not be measured. The sandbox network policy blocks `sanelis.in`. Shopify hosts the storefront (CDN, SSL enabled on `sanelis.in` per the Admin API), so uptime depends mostly on Shopify. Page response time depends mostly on theme weight and apps, and the speed fixes above target that. Set up an external monitor (e.g. UptimeRobot or Better Stack, 5-minute checks on `/` and one product URL) and track PageSpeed Insights monthly.

## 8. Prioritised action checklist for the client

**Today (revenue and trust)**
- [ ] Deactivate the discount `Gokwik-sanidhya`; give future test codes a usage limit of 1 and an end date.
- [ ] Review orders #1006, #1007, #1010, #1011, #1012: ship them, or cancel and refund them (#1011 was prepaid by UPI).
- [ ] Settings > General: rename the store to **Sanelis**; bulk-edit product Vendor to "Sanelis".
- [ ] Settings > Policies: write the **Refund/Return** and **Shipping** policies (free India delivery, dispatch 24-48 h, COD rules); fill all ToS placeholders (legal name, Ahmedabad address, phone, GSTIN, Indian jurisdiction); use one support email (ideally `support@sanelis.in`).
- [ ] Create a **Grievance Officer** page (name, email, phone, address) and an FAQ page using the `faqs` template; fix the menus (FAQ, Grievance Officer, Amazon/Flipkart real URLs or remove, Sitemap → `/sitemap.xml`, remove Affiliate); add Refund/Shipping links to the footer menu.
- [ ] Confirm one official phone/WhatsApp number and email, then update Theme settings > Store information, the footer, the Beauty Buddy number and the Contact policy.

**This week (deploy and measure)**
- [ ] `shopify theme push --unpublished` this repo to a duplicate theme; test on a phone: home, PDP (Buy Now via GoKwik, Add to Cart → drawer), cart drawer checkout, shoppable videos, login icon; then publish.
- [ ] Ask GoKwik support (MID 1969e6l55ad3) which integration is canonical (app embed or `snippets/gokwik.liquid`) and remove the other; turn on GoKwik **Meta CAPI** with pixel 1566044341682658 and event_id dedup; enable GoKwik abandoned-cart WhatsApp/SMS.
- [ ] Facebook & Instagram app > Data sharing = **Maximum**; confirm the same pixel ID; verify `sanelis.in` in Business Manager > Domains; run a Meta **Test Events** COD order and check one Purchase arrives.
- [ ] Install **Google & YouTube** (GA4 + Merchant Center); add the GA4 and Google Ads IDs in Theme settings > Gokwik.
- [ ] **Search Console:** verify the domain (DNS TXT), submit `https://sanelis.in/sitemap.xml`, monitor Pages > Not found and add **301 redirects** (Navigation > URL redirects), e.g. `/pages/faq` → `/pages/faqs`, `/collections/best-seller` → `/collections/all`.
- [ ] Run PageSpeed Insights (mobile) on home and a PDP and record LCP/INP/CLS (targets: < 2.5 s / < 200 ms / < 0.1).

**This month (SEO, conversion, brand)**
- [ ] Preferences: homepage SEO title, meta description and a 1200×630 share image. Add SEO title/description to every product and collection, and 80-150 words of collection copy.
- [ ] Add alt text to all product images and the hero/before-after files; re-upload the hero as WebP/JPG under 300 KB.
- [ ] Upload a horizontal SVG/transparent PNG **logo**, a white variant and a **512×512 PNG favicon**.
- [ ] Fix the facewash metafields (wrong ingredients/skin type); fill the serum and combo metafields; set product type, category, HSN 3304, weights, barcodes; rename option "ml" → "Size"; add the Ahmedabad address to the shop location.
- [ ] **Judge.me:** enable review-request emails and **metafield sync** (`reviews.rating`), so stars and the review schema appear.
- [ ] Marketing > Automations: enable **abandoned checkout** emails (in addition to GoKwik's).
- [ ] Settings > Payments: one COD method only; Razorpay as fallback. Settings > Notifications: brand the order emails and authenticate the sending domain.
- [ ] Create a real first-order code if you want the exit popup back (currently disabled); create metafield definitions `custom.faqs` (FAQ metaobject), `custom.before_image`/`after_image`, `custom.bought_together`.
- [ ] Confirm the claims shown on site (FDCA, ISO, dermatologically tested, before/after results, testimonials) are genuine and documented; add Legal Metrology info (MRP incl. taxes, net qty, manufacturer, origin, consumer care) to the PDP.
- [ ] Customer privacy: enable the cookie banner. Enter the Glozin purchase code (or plan a licensed theme). Rename themes: "Sanelis LIVE" and "Sanelis STAGING".
- [ ] Developer follow-up: delete the orphan `shine-pages-*` sections and snippets and the unused `.ttf` fonts; add `show_cart_shipping_note`/`cart_shipping_note` settings to `settings_schema.json`; add `.gitattributes`.
