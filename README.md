# Aquatherm website revamp

Static HTML/CSS/JS site for AQUATHERM FZE, Downtown Dubai
(plate and shell and tube heat exchangers, pumps, cooling towers, spares and service).

## Pages
- `index.html` - home
- `about.html` - about us
- `services.html` - re-gasketting, leakage testing, chemical cleaning, spares
- `products.html` - Schmidt plate exchangers, Basco shell and tube, Speck pumps, Truwater cooling towers
- `contact.html` - enquiry form and address

## Run locally
    python3 -m http.server 8000

Then open http://127.0.0.1:8000/index.html

## Notes
- Content and images come from the existing Aquatherm site. Product images are under `images/aquatherm/`.
- The enquiry form opens the visitor's email app (`mailto:`); there is no backend.
- Product images belong to the manufacturers (API Schmidt Bretten, API Heat Transfer, Speck Pumpen, Truwater).
  Confirm publishing rights before using this site commercially.
- `images/kemflow/` holds leftover Gemux KemFlow images from an earlier draft. They are not used by any page.
