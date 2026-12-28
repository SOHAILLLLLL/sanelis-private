# Live site checks (sanelis.in), measured 2026-12-28 from a US cloud sandbox

| Check | Result |
|---|---|
| https://sanelis.in/ | 200, TTFB 0.06–0.22 s (Shopify processing 85 ms), served via Cloudflare/Shopify CDN |
| https://www.sanelis.in/ | 301 → https://sanelis.in/ (correct canonical host) |
| robots.txt / sitemap.xml | 200 / 200, robots.txt declares the sitemap |
| Live theme | "GoKwik Preview 2026-11-05 18:27" (Glozin 1.0.0, role main): the theme in this repo **is** the live theme |
| Homepage HTML size | **490 KB** uncompressed, 59 `<script>` tags, 65 `<img>` (28 lazy, 30 with empty alt) |
| Homepage `<title>` | "Sanelis Cosmet Eric" (the shop name as set in Admin → Settings → General: looks like a typo of "Sanelis Cosmetics") |
| Homepage meta description | **missing** (set it in Online Store → Preferences) |
| Homepage h1 | the logo link (acceptable, but holds no keywords) |
| Meta (Facebook) Pixel | **Connected** via the Facebook & Instagram app web pixel, pixel id 1566044341682658 |
| Other web pixels | Judge.me (reviews app), one custom pixel |

Uptime: a single-point sample only. For continuous uptime and response-time monitoring, add a free monitor (UptimeRobot / Better Stack) on https://sanelis.in/ and /cart. Shopify hosts the server side, so improvements to response time come from lighter Liquid (fewer loops and sections) and fewer app scripts.
