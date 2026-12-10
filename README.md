# MOTR1 Preview 1

Local homepage preview in `index.html`, `styles.css`, `refinements.css`, `app.js` and `carousel3d.js`. Run with `node server.js` and open `http://127.0.0.1:4173/` on the same machine.

## Page and interactions

The homepage includes the header and mega menus, cinematic hero with location search, brand logo loop, dependent service finder, seven service categories, selectable brand showcase, workshop story, curved gallery, testimonial slider, editorial insights, FAQ, enquiry section and detailed footer. The scripts also handle mobile navigation, video play/pause, keyboard gallery controls, scroll reveals and a small pointer effect on desktop only.

The location search returns the single verified Faridabad workshop. The service finder routes selections to an enquiry and does not claim availability or diagnose a problem. The form prepares an email to `info@motr1.com`; the visitor must send it in their email app. MOTR1 confirms appointments directly.

## Media replacement

- `[data-media-slot="hero-video"]`: replace the current royalty-free Pexels video source with approved MOTR1 footage when available. MOTR1's workshop photograph is its poster fallback.
- `[data-media-slot="brand-car"]`: the brand timeline uses six locally stored, transparent AI-generated vehicle illustrations in `assets/`. They are visual placeholders inspired by each marque, not photographs of MOTR1 customer cars or official manufacturer assets. Replace them with approved vehicle cutouts before production use.
- Gallery and service photos currently link to MOTR1's public image host. The brand loop uses Simple Icons marks, and fonts load from Google Fonts.

Customer quotations are reproduced from MOTR1's published homepage. No unverified facility figures or firm service prices are displayed. Public contact details and opening hours should be reconfirmed before production use.
