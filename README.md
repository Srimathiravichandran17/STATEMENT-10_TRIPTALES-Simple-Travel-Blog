# TripTales — Simple Travel Blog

A clean, minimal travel blog for writing and sharing travel stories.

## Features

- **Semantic HTML5 Structure**: Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<time>`, and `<footer>`.
- **Write & Save Stories (`index.html`)**: Add a story title, optional destination, and travel narrative.
- **Saved Stories Page (`stories.html`)**: Browse all saved stories in one place and click any story to read it in full.
- **Full Story View (`story.html`)**: Dedicated reading page for each individual travel story.
- **Input Validation**: Ensures both the title and story are non-empty before posting, with clear inline feedback.
- **Color Palette**: Built around `#FFFFFF` paired with `#8E8B63`, `#D6D4AD`, `#EDDADA`, and `#CB8587`.
- **Local Persistence**: Saves posted stories in `localStorage`.

## Upload to GitHub

If you haven't created a repository on GitHub yet:

1. Create a new empty repository named `triptales` on GitHub.
2. Link and push from this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/triptales.git
   git branch -M main
   git push -u origin main
   ```
