# Tutorial Library

A responsive gallery for showcasing PDF tutorials with rich descriptions, thumbnail artwork, and a live search filter.

## Getting started

Open `index.html` in your browser to explore the gallery. Each tutorial card links to a PDF stored in the local `pdfs/` directory.

### Adding your own tutorials

1. Drop the PDF into `pdfs/`.
2. Create a square-ish thumbnail (SVG, PNG, or JPG) and save it in `assets/img/`.
3. Duplicate one of the `<article class="tutorial-card">` blocks in `index.html` and update the link, title, summary, and metadata.
4. (Optional) Update the `data-title` and `data-topic` attributes so the live search can find the new tutorial.

The lightweight JavaScript in `assets/js/search.js` powers the search box. No build step is required.
