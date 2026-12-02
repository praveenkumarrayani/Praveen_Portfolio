# Praveen Kumar Rayani — Portfolio

Static portfolio (HTML, CSS, JS). No build step.

## Structure
```
index.html
.nojekyll
assets/
  css/style.css
  js/main.js
  img/praveen.jpg
  files/Praveen_Kumar_Rayani_Resume.pdf   <- the Download resume button points here
```

## Run locally
Open `index.html` in a browser, or run `python -m http.server 8000` and visit http://localhost:8000

## Update your resume
Replace `assets/files/Praveen_Kumar_Rayani_Resume.pdf` with the new PDF, keeping the same file name, then commit and push.

## Host on GitHub Pages
1. Create a public repo named `portfolio` (or `<username>.github.io`).
2. Push these files to the `main` branch, with `index.html` at the repo root.
3. Repo Settings > Pages > Source: "Deploy from a branch" > Branch: `main` / `(root)` > Save.
4. Live in 1-2 minutes at `https://<username>.github.io/portfolio/`
