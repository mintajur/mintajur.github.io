# M.M.R. Emon — Academic Website

Static, responsive academic profile for GitHub Pages. No build tools or backend required.

## Deploy to GitHub Pages
1. Upload the *contents* of this folder to the root of `mintajur.github.io` (not the containing folder).
2. Keep the repository's `.git` folder if using a local clone. For the GitHub website editor, do not delete repository metadata.
3. Commit to the `main` branch. GitHub Pages will publish the site.

## Profile links
Edit `config.js`. LinkedIn and the ResearchGate lab page are prefilled. Google Scholar, ORCID, Scopus, GitHub and blog URLs were not present as exact URLs in the supplied CV, so those icon labels are shown inactive until their verified URLs are entered. Do not paste search results or guessed profile IDs.

## Add personal gallery photos
1. Upload image files (JPG, PNG, or WebP) to `assets/gallery/`.
2. Edit `assets/gallery/gallery.json` and add one object per image:

```json
[
  {"file":"conference-photo.webp","alt":"At an academic conference","caption":"Conference, 2026"},
  {"file":"campus-photo.jpg","alt":"On campus","caption":"Campus"}
]
```

The grid automatically adjusts to desktop, tablet, and mobile. Images should be reasonably compressed (ideally under 1 MB each).

## Certificates
Certificate images are stored in `assets/certificates/` and displayed in filterable categories. The image opens in a larger lightbox when selected.

## Notes
- All external links open in a new tab with `rel="noopener noreferrer"`.
- The CV PDF is `cv.pdf` and is linked from the homepage.
- Google Fonts are loaded remotely; system serif/sans fallbacks are provided.
- Update canonical URL, sitemap and Open Graph metadata if the domain changes.
