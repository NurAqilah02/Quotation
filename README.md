# Rakibah Enterprise

Static quotation pages and a separate furniture-store prototype.

## Project layout

- `index.html` — quotation template chooser and site entry point.
- `pages/` — `quotation-rakibah.html`, `quotation-rakibah-nz.html`, and
  `quotation-napoh-jaya.html`.
- `styles/` — shared quotation interface styles.
- `assets/images/` — company marks, signatures, and other raster images.
- `assets/previews/` — quotation template preview artwork.
- `prototypes/furniture-store/` — independent furniture-store website prototype.

## Run locally

Open `index.html` in a browser, or serve the project root with a local static
file server and open the resulting local URL. PDF downloads use html2pdf.js from
a CDN and require an internet connection. If PDF generation or downloading
fails, the quotation page opens the browser print dialog so you can choose
"Save as PDF". Exports use a compact A4 layout designed to fit up to ten item
rows on one page; additional rows can continue onto further pages.

The furniture-store prototype can be opened separately at
`prototypes/furniture-store/index.html`.
