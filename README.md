# West Ilsley Fishing Lodge website

A static one-page site for West Ilsley Fishing Lodge, off the R617 in the Southern Drakensberg (29°52'30.4"S 29°25'22.5"E).

## Structure

```
index.html            the page
assets/css/styles.css styles
assets/js/main.js     mobile menu, gallery lightbox, coordinate copy, enquiry form
assets/img/           web-sized photos, favicon and social share image
```

No build step: open `index.html` in a browser, or upload the folder to any static host (GitHub Pages, Netlify, cPanel).

### Single-file version

`dist/west-ilsley-fishing-lodge.html` is the whole site in one HTML file, with styles, scripts and photos built in, so it can be emailed or opened straight from disk. Rebuild it after changing the site:

```bash
python3 tools/build_single.py
```

`python3 tools/build_single.py --artifact OUT.html` builds a variant for hosts that block embedded maps: the map becomes an "Open in Google Maps" card.

## Still to supply

- **Booking email:** set `ENQUIRY_EMAIL` at the top of `assets/js/main.js`. The form opens the guest's email app with the enquiry filled in.
- **Phone / WhatsApp:** add to the Find Us section and the footer if wanted.
- **Dam videos:** the brief mentions drone videos of the top dams. Put them in `assets/video/` and uncomment the `<video>` block in the Fishing section of `index.html`.
- **Photos** of the barn, stables, studio, river and rock art can replace or join the gallery images.
