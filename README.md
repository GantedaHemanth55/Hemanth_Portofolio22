# Hemanth Kumar Ganteda — Portfolio

Personal portfolio website built in an **Ivory Editorial** light theme, highlighting work as a Robotics Engineer at The Energy Lab focusing on autonomous systems, ROS, Python, and C++.

## Files

- `index.html` — Semantic HTML5 structure and mobile/iOS/Android metadata
- `styles.css` — Responsive Ivory Editorial theme (`#FAF8F5` / `#245C4B`), safe-area support, and print-to-PDF styles
- `data.js` — Profile data (headline, bio, experience, education, focus areas, skills, contact)
- `script.js` — Dynamic rendering, print trigger, and accessible mobile navigation
- `favicon.svg` — Vector monogram icon
- `.nojekyll` — Disables Jekyll preprocessing on GitHub Pages

## Customize

Edit `data.js` to update experience, focus areas, skills, or add links (e.g., GitHub repositories or project demos).

## Host on GitHub Pages

1. Create a public repository on GitHub (name it `<username>.github.io` for a root domain site, or `portfolio`).
2. Upload all files in this folder (or push via Git):
   ```bash
   git init -b main
   git add .
   git commit -m "Deploy Ivory Editorial portfolio"
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. In GitHub, open **Settings → Pages**, set **Source** to **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
