# CV PDF export

The homepage and submission PDF share the same content source: `index.html`.
Print styles in `assets/css/cv.css` move the profile sidebar to the beginning,
followed by the complete CV sections in a continuous A4 document. Photos, colors,
and clickable links are retained. Scrolling and sticky positioning are disabled.

Run from the repository root with Node.js and Chrome or Edge installed:

```bash
node tools/export-cv-pdf.mjs
```

Output: `files/Haiqian_Han_CV_web.pdf`, also linked from the homepage.
The existing `files/Haiqian_Han_CV.pdf` is a separate older CV and is not overwritten.
The exporter supports Windows, WSL with Windows Chrome/Edge, and common Linux
browser paths. Set `CV_BROWSER` to an executable path if automatic detection fails.
No Jekyll build, server, or npm dependencies are required.

After editing homepage content or print layout, regenerate the PDF and visually
check every page for clipped text, awkward page breaks, and missing images.
Commit the generated PDF together with relevant source changes when publishing.
Browser Print / Save as PDF also works: use A4, scale 100%, background graphics
enabled, and browser headers/footers disabled. The scripted export is preferred
for repeatable results.
