# Al Shabia website revamp

Static HTML/CSS/JS site for Al Shabia Workshop Equipment Services L.L.C
(heat exchanger gaskets, servicing and retubing, Dubai and Sharjah).

## Pages
- `index.html` - home
- `about.html` - about us
- `services.html` - the nine services
- `products.html` - KemFlow water-driven dosing pumps (Gemux)
- `contact.html` - enquiry form and locations

## Run locally
    python3 -m http.server 8000

Then open http://127.0.0.1:8000/index.html

## Notes
- Logo and hero photos load from alshabiauae.com.
- The enquiry forms open the visitor's email app (`mailto:`); there is no backend.
- KemFlow is a Gemux product. Product photos are cropped from the Gemux flyer.
  Confirm publishing rights before using this site commercially.
