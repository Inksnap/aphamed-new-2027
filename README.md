# Aphamed Prints LTD — Website (GitHub version)

Plain HTML, CSS and JavaScript. No framework, no build step.

## Files
- `index.html` — home page (3D swiping banner, best sellers)
- `about.html`, `products.html`, `service.html`, `portfolio.html`, `contact.html`
- `pricing.html` — full price list + quote estimator
- `bulk.html` — bulk & corporate
- `artwork-guide.html` — artwork guide
- `faq.html`, `reviews.html`
- `products/<slug>-<id>.html` — a separate page for EACH of the 115 products
- `css/style.css`, `js/main.js`, `js/data.js`
- `assets/images/` — original Aphamed photos at original resolution

Total: 11 pages + 115 product pages = 126 HTML files.

## How to upload to GitHub
Repo: **Inksnap/aphamed-new-2027** (the old repo Inksnap/aphamed stays untouched as backup).

1. On GitHub, open the repo, click **Add file → Upload files**.
2. Drag in everything in this folder (all files and folders, keeping the folder structure).
   GitHub's web upload handles large files in batches — if it is too big in one go,
   upload `assets/images/` in a few batches, then the rest.
3. Commit, then turn on GitHub Pages: **Settings → Pages → Deploy from a branch → main → /(root) → Save**.
4. Point aphamedprints.com at the Pages site when you are happy with it.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder
and open http://localhost:8000/

## Notes
- Font: Poppins throughout. Colours: deep green #062b21, yellow #ffe314.
- Header is not sticky — it scrolls away normally.
- No Quote basket, no Save as Favourite, no "Fresh from the press — in 3D" section.
- Prices are the Dec 2026 list from the preview site. 36 products have no
  true photo yet and show a clean green initials tile instead of a wrong photo —
  send photos for those and they can be swapped in.
- Contact: aphamed0@gmail.com · +234 701 397 2790 · +234 909 164 3613 ·
  42 Market Street, Somolu, Lagos · Mon–Sat 9:00am–6:00pm.
- CEO: Ahmed Mustapha Olawale.

## SEO files
- `sitemap.xml` — all 126 pages (lastmod 2026-12-06).
- `sitemap-images.xml` — product and page images with their page URLs.
- `robots.txt` — allows all crawlers, points to both sitemaps.
- Favicon: `assets/images/favicon.png` (+ `Logo.svg`), also `favicon.ico` at the site root.
