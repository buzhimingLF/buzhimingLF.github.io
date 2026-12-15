# buzhimingLF.github.io

Personal homepage of **Haijun Huang (黄海军)** — M.S. student in Computer Science,
Central South University.

Plain static HTML + CSS. No build step, no JavaScript, no external requests.

## Structure

```
index.html              single page, all content in plain HTML
assets/style.css        ~4.6 KB stylesheet
assets/og.png           1200x630 social preview card
assets/favicon.svg      favicon
robots.txt              crawler policy + sitemap pointer
sitemap.xml             single-URL sitemap
.nojekyll               skip Jekyll processing on GitHub Pages
docs/github-profile-README.md   README for the buzhimingLF/buzhimingLF profile repo
docs/platform_profiles.md       copy-paste text for Scholar, ORCID, LinkedIn, Zhihu
docs/launch-checklist.md        5-minute launch + submission checklist
```

## Before publishing

Replace these placeholders (they appear verbatim in the HTML):

| Placeholder | Where | Notes |
|---|---|---|
| `__EMAIL__` | hero link, Contact section | public academic/work email, 4 occurrences |

Optional links are commented out in the hero: ORCID and Google Scholar.
Create the profile first, then uncomment and insert the real ID.

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

```bash
git init -b main
git add -A
git commit -m "Personal homepage: static HTML with Person JSON-LD"
git remote add origin git@github.com:buzhimingLF/buzhimingLF.github.io.git
git push -u origin main
```

Then: repository **Settings → Pages → Source: Deploy from a branch → main / root**.
The site goes live at <https://buzhimingLF.github.io/> within a minute or two.

See `docs/launch-checklist.md` for search-engine submission and privacy checks.
