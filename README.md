# NUB Cover Studio — Assignment & Lab Report Cover Maker

Free cover page maker for **Northern University Bangladesh** students.
Pure HTML, CSS and JavaScript — no build step, no server, no sign-up.
Host it free on **GitHub Pages**.

![NUB Cover Studio — 18 design gallery](screenshots/design-gallery.png)

| Mobile preview | Geometric design |
|---|---|
| ![Mobile preview](screenshots/mobile-preview.png) | ![Geometric design](screenshots/geometric-design.png) |

## Features

- **12 document types** — Assignment, Lab Report, Project Report, Presentation,
  Thesis Report, Internship Report, Seminar Report, Term Paper, Case Study,
  Proposal, Viva / Practical, Field Report
- **18 design templates** with readable mini-cover previews, plus
  **Prev / Next buttons in the preview** to flip through layouts
  (keyboard ← → works too) and download the one you like
- **Royal Frame layout by default** — thin gradient bars, purple frame,
  heading-tab Submitted To / By cards
- Northern University Bangladesh **logo, name and motto by default**
  (emblem, horizontal or banner logo style, or upload your own logo)
- Department, document number, topic, course title and course code
- **Submitted To** — teacher name, designation, department, university
- **Submitted By** — individual (name, ID, department, semester, section, batch)
  or **group mode** with a member table (shared department/semester/section,
  each member's own name + ID, up to 10 members). Long names and big groups
  auto-compact, so the submission date never leaves the page
- Department and university names stay on **one line** in the submit form
- **Submission date pinned at the very bottom**, defaulting to today
  (e.g. *22 December 2026*), changeable, with 3 date formats
- **Live A4 preview** with zoom
- Download as **PDF** (print-ready A4), **DOC** (editable in Word), **PNG**, or Print
- **Customize** — submit form style (Auto per layout, or Plain / Border Card /
  Side Accent / Heading Bar / Minimal Divider / Centered), cover font
  (5 options), logo style and size, show/hide logo and frame
- Only the university name is large and colourful; all other cover text is
  black, the way teachers expect
- Info auto-saves in the visitor's own browser (localStorage) — nothing is uploaded
- **Liquid glass UI** — light mode white + light blue, dark mode black + light blue
- Fully responsive (mobile form/preview tabs), phone-friendly

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Publish free on GitHub Pages

1. Create a new **public** repository on GitHub, e.g. `nub-cover-studio`.
2. Upload **all files in this folder** to the repository root
   (`index.html` must be at the root, not inside a sub-folder).
3. In the repository go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Branch: **main**, folder: **/ (root)** → **Save**.
6. Wait 1–2 minutes. Your site will be live at
   `https://<your-username>.github.io/nub-cover-studio/`

Every future edit you push to `main` updates the live site automatically.

## Project structure

```
index.html          Page structure (form + A4 cover preview)
css/style.css       Liquid glass UI, 18 cover designs, print styles
js/app.js           Templates, live preview, PDF/DOC/PNG download
js/logo-data.js     Logos embedded as data URIs (PDF works from local files too)
js/vendor/          Bundled html2canvas + jsPDF (offline PDF/PNG export)
screenshots/        README screenshots
assets/             Northern University Bangladesh logos + favicon
.nojekyll           Tells GitHub Pages to serve files as-is
```

PDF/PNG export uses the html2canvas + jsPDF libraries bundled locally in
`js/vendor/`, so downloads work even offline. The browser's
Print → "Save as PDF" also works via the built-in print stylesheet.

## Note

Student-made tool, not an official university website.
The university name and logo belong to Northern University Bangladesh.
