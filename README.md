# Sampada Health Care: website source

This is the homepage from `sampada-homepage-preview_6.html`, split into separate files so it's easier to edit. Nothing about how it looks or works has changed.

```
sampada-website/
├── index.html            Homepage markup (content, sections, SEO tags)
├── assets/
│   ├── css/site.css      All styles. Shared by the homepage and the service pages
│   ├── js/site.js        Language switch, mobile menu, reviews, WhatsApp form, animations
│   └── img/              Put the logo, favicon and photos here (see below)
└── README.md
```

## Preview it

Open `index.html` in a browser. For the closest match to the live site, run a local server from this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Where to change things

| To change | Edit |
|---|---|
| English text | `index.html` |
| Kannada text | the `KN` list near the top of `assets/js/site.js` (each key matches a `data-i18n="..."` attribute in the HTML) |
| Phone number | `index.html` (search for `9902969702`) |
| WhatsApp number | `index.html` (search for `917338465377`) and `WHATSAPP` at the top of `site.js` |
| Colours, fonts, spacing | the `:root` block at the top of `site.css` |
| Google reviews | the `reviews-data` block in `index.html`. Add real reviews as `[{"quote":"…","name":"…","date":"…"}]` |
| Google business details | the `application/ld+json` block in the `<head>` of `index.html` |

## Files the page expects (not included yet)

- `assets/img/sampada-logo.png`, `assets/img/favicon.png`, `assets/img/og-sampada.jpg` (1200×630)
- `assets/img/facility/`: `exterior`, `reception-opd`, `lift-access`, `lift-interior`, `stairwell-handrail` and `entrance`, each as both `.webp` and `.jpg`
- `privacy.html`
- The eight service pages: `palliative-care-mysore/`, `bedridden-elderly-care-mysore/`, `post-hospital-recovery-mysore/`, `stroke-parkinsons-rehabilitation-mysore/`, `tracheostomy-long-term-nursing-mysore/`, `home-nursing-mysore/`, `physiotherapy-mysore/`, `care-for-parents-nri/` (each with an `index.html`)

Until a photo or the logo is added, the page shows a placeholder in its place.

## Before going live

- Confirm the domain (`sampadahealthcare.co`), and the claims (24/7 doctors and nurses, pharmacy and lab on site, areas served) with Sampada.
- Have a native speaker check the Kannada text.
- The call-back form opens WhatsApp. Consider adding a fallback for laptops without WhatsApp.
