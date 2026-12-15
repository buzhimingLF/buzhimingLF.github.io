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
docs/platform_profiles.md       Google Scholar profile setup (the only platform used)
docs/launch-checklist.md        5-minute launch + submission checklist
```

## One remaining placeholder

The Google Scholar link in the hero is still commented out, waiting for the
profile to exist. Everything else (email, DBLP, GitHub) is live.

| Marker | Where | What to do |
|---|---|---|
| `SCHOLAR_ID` | hero | create the Scholar profile, insert the `user=` id, then uncomment |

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
