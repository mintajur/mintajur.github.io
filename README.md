# Md. Mintajur Rahman Emon — Academic Website

A responsive, static academic portfolio built with HTML, CSS, and vanilla JavaScript. It is designed for GitHub Pages and requires no build tools, framework, or paid hosting.

## 1. Personalise before publishing

1. Open `config.js` and add your verified public URLs for Google Scholar, ResearchGate, ORCID, Scopus, LinkedIn, and GitHub. Leave a value empty if you do not have a public profile URL yet.
2. In `index.html`, replace every `https://YOUR-USERNAME.github.io/` with your actual GitHub Pages URL. Update the canonical URL, Open Graph URL/image, JSON-LD URL/image, and title/description if needed.
3. Check publication metadata, acceptance status, and dates against the final publisher records before making the website public. The site reflects the supplied CV; it does not independently verify publication status.
4. Replace `assets/profile.jpg` if you prefer a different professional portrait.
5. The CV is included as `cv.pdf`. Remove it if you do not want your full CV publicly downloadable. The home address from the CV is intentionally not displayed on the website.

## 2. Publish with GitHub Pages

1. Create a new GitHub repository named **`YOUR-USERNAME.github.io`** (replace with your GitHub username). For a project site instead, use any repository name and adjust the site URLs and base path accordingly.
2. Upload all files and folders in this package to the repository root. Keep `index.html` at the root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for the GitHub Pages deployment to finish. Your site should be available at `https://YOUR-USERNAME.github.io/`.
6. Visit the site on desktop and mobile, test every link, and check the browser console for errors.

## 3. SEO checklist

- Set the canonical URL and all `YOUR-USERNAME` placeholders.
- Add verified links to academic profiles in `config.js`.
- Submit `https://YOUR-USERNAME.github.io/sitemap.xml` in Google Search Console after deployment.
- Verify the site in Google Search Console and request indexing of the homepage.
- Keep publication records accurate and add DOI/publisher links when available.
- Use a stable custom domain if you later acquire one; update canonical, sitemap, robots, and JSON-LD URLs together.

## 4. Editing content

Most content is directly in `index.html`. The publication filters and search are handled by `script.js`. Styling and responsive layouts are in `styles.css`. No analytics, cookies, backend, or external form service is included.
