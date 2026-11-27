# Academic Website — Getting Started

A free, responsive academic website built for GitHub Pages. No framework, build step, or paid plan required.

## Personalize it first

Open `index.html` in a text editor and replace:

- `Your Name` (appears in several places, including the page title and footer)
- `your.email@example.com` with your professional email
- The draft biography, research descriptions, and teaching details with wording you approve
- `Toronto, Canada` if necessary

Put a professional photo named **`portrait.jpg`** in the same folder as `index.html`. For best results, crop it vertically to a 4:5 ratio. Without a photo, the site shows an initials placeholder.

Put your academic CV in this folder named **`cv.pdf`**. Until it is added, the CV links will lead to a missing file. Alternatively edit both `href="cv.pdf"` references to point to an existing public PDF.

You can edit colors in `styles.css` near the top (`--bg`, `--accent`, `--accent-dark`). Fonts are loaded from Google Fonts and require an internet connection; fallback fonts are included.

## Preview locally

Open `index.html` in a browser (double click it). No software installation is necessary.

## Publish free on GitHub Pages

1. Create a free GitHub account if you do not already have one.
2. Create a **public** repository named exactly `YOURUSERNAME.github.io` (replace YOURUSERNAME with your GitHub username).
3. Upload `index.html`, `styles.css`, `script.js`, `portrait.jpg` and `cv.pdf` to the repository root (you can also upload this README).
4. Open repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**; select **main** and **/(root)**, then save.
6. Your website should become available at `https://YOURUSERNAME.github.io/`. Publication is not always immediate.

GitHub Pages official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Notes

- Your website files and CV become public when published. Do not put sensitive information in them.
- This is a starter draft, not a finalized representation of your research or positions. Review all content before linking it from your department profile.
- GitHub Pages works well for static sites like this one and does not require a paid hosting plan for a public repository.
