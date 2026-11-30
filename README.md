# Sampada Health Care website

Static website for Sampada Health Care, Srirampura, Mysuru. It is plain HTML, CSS and JavaScript, with no build step. Live at https://sampadahealthcare.co/

```
index.html                     Homepage
privacy.html                   Privacy policy
404.html                       "Page not found" page
<service>/index.html           8 service pages (palliative-care-mysore/ and the rest)
assets/css/site.css            All styles, shared by every page
assets/js/site.js              Language switch, menu, reviews, WhatsApp form, animations
assets/img/                    Logo, favicon, share image
assets/img/facility/           Facility photos (.webp + .jpg)
.htaccess                      https redirect, 404 page, caching (Apache/Hostinger)
sitemap.xml, robots.txt        For Google
```

## Preview

```
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Deploy to Hostinger (manual)

1. Make the zip from the **contents** of this folder, not the folder itself. Leave out `.git`, `README.md` and `.gitignore`. Zip from the Terminal, because Finder can leave out the hidden `.htaccess`:
   `zip -r ../sampada-site.zip . -x '.git/*' README.md .gitignore`
2. In Hostinger, open File Manager → `public_html` and download a backup of everything there first.
3. Upload the zip to `public_html` and extract it. `index.html`, `.htaccess` and `assets/` must sit directly inside `public_html`.
4. Remove the old site's leftover files: `styles.css`, `script.js` and the old images in `assets/` (`hero-concept.png`, `family-support-concept.png`, `facility-concept.png`, `sampada-logo.png`).

## Where to change things

| To change | Edit |
|---|---|
| English text | the page's `.html` file |
| Kannada text | the `KN` list near the top of `assets/js/site.js` (keys match `data-i18n="..."` in the HTML) |
| Phone number | search all files for `9902969702` |
| WhatsApp number | search for `917338465377`, and `WHATSAPP` at the top of `site.js` |
| Colours, fonts, spacing | the `:root` block at the top of `site.css` |
| Google reviews | the `reviews-data` block in `index.html`, as `[{"quote":"…","name":"…","date":"…"}]` (real reviews only, copied word for word) |

The service pages share the header and footer with the homepage. If you change the menu or footer, change it on every page.

## Still to confirm with Sampada

- The address and PIN code: the clinic's own services board says #34, GVSu Arcade, Parasayyanahundi Circle, Mysuru 570008. The earlier draft said 570033.
- "24/7 doctors and nurses", and the care listed on each service page (especially tracheostomy care).
- A high-resolution logo. Only a 40×40 px version exists on the old site.
- A native Kannada check of the Kannada text. The service pages' main text is English only.
