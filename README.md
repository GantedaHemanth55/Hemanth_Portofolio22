# Hemanth Kumar Ganteda — Portfolio

Personal portfolio website built in an **Ivory Editorial** light theme (`#FAF8F5` warm alabaster & `#245C4B` botanical sage), showcasing work as a **Robotics Engineer at The Energy Lab** focused on building autonomous systems with **ROS, Python, and C++**.

## Features

- **Ivory Editorial Light Design:** High-contrast light palette with `Newsreader` serif display headings and `Plus Jakarta Sans` body typography.
- **Cross-Device Responsive Layout:** Comfortable on Apple iOS (iPhone/iPad Safari with safe-area support), Android browsers, tablets, and desktop PCs.
- **Accessible Mobile Navigation:** 44px+ touch targets, `Escape`/click-outside drawer closing, and sticky-header scroll offset.
- **Print / Save as PDF:** Built-in `@media print` stylesheet triggered from the **Save PDF** header button.
- **Zero Build Step:** Pure HTML, CSS, and vanilla JavaScript — ready for instant static hosting on GitHub Pages.

## Project Structure

```text
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml  # CI/CD workflow: validates JS & deploys to GitHub Pages
├── index.html          # Semantic HTML5 layout, SEO/Open Graph metadata, mobile tags
├── styles.css          # Ivory Editorial theme, responsive breakpoints, print styles
├── data.js             # Profile data (bio, experience, education, focus areas, skills, contact)
├── script.js           # DOM rendering, Save PDF button, and mobile menu controls
├── favicon.svg         # Vector "HG" monogram icon
├── .nojekyll           # Disables Jekyll processing on GitHub Pages
├── .gitignore          # Excludes OS, build output, and editor temporary files
└── README.md           # Project documentation and deployment guide
```

## Local Preview

Open `index.html` directly in any browser, or run a lightweight local server:

```bash
cd /home/hemanth/portfolio
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customization

All portfolio content is centralized in `data.js`. Update `window.PROFILE_DATA` to modify your headline, About bio, Experience, Education, Focus Areas, Skills, or Contact links.

## Deploy & CI/CD with GitHub Actions

This repository includes a CI/CD workflow at `.github/workflows/deploy.yml` that automatically validates `data.js` and `script.js` on every push to `main` and deploys the site to GitHub Pages.

1. Push all files (including `.github/workflows/deploy.yml`) to `main` in your public GitHub repository.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Whenever you edit `data.js` (locally or directly on GitHub) and commit to `main`, the workflow automatically validates and updates your live site.

## Contact

- **LinkedIn:** [linkedin.com/in/hemanth-kumar-ganteda-34a90a252](https://www.linkedin.com/in/hemanth-kumar-ganteda-34a90a252)
- **Email:** hemanthkumarganteda@gmail.com
