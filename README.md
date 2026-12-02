# Terry Hou's Portfolio

A plain static website (HTML/CSS/JS, no build step) hosted free on GitHub Pages.

**Live URL (once deployed):** https://houterry.github.io

## Structure

```
houterry.github.io/
├── index.html            # Home: split hero + nav + "My Projects" preview
├── projects.html         # Projects listing
├── resume.html           # Resume (download / embed / HTML)
├── experience.html       # Experience
├── travel.html           # Travel gallery
├── projects/
│   └── run-it-back.html  # Project detail template (carousel + video)
├── css/styles.css        # Dark theme, responsive
├── js/main.js            # Nav toggle, back-to-top, carousel
├── assets/
│   └── images/           # Your photos (see assets/images/README.txt)
└── README.md
```

## Adding your content

1. **Images:** drop files into `assets/images/` using the names listed in
   `assets/images/README.txt` (or change the `src="…"` in the HTML to match yours).
   Videos and your resume PDF go in `assets/`.
2. **Text:** the Home hero text and contact info are already filled in from your
   design. Each stubbed page (Resume / Experience / Travel) has a highlighted
   `CONTENT SLOT` note marking exactly where to paste yours.
3. **More projects:** in `index.html` / `projects.html`, copy a `project-card`
   block and point it at a new page in `projects/` (copy `run-it-back.html` as a
   starting template).

## Deploy to GitHub Pages

1. Create a repo named exactly **`houterry.github.io`** (public).
2. Push these files to the `main` branch.
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a
   branch → `main` / `root`.** Save.
4. Wait ~1 minute; your site is live at **https://houterry.github.io**.

Every push to `main` re-deploys automatically.

## Preview locally

Open `index.html` directly in a browser, or run a tiny server from this folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```
