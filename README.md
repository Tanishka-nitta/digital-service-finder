# Digital Service Finder

A responsive, static directory of Indian educational digital services built with HTML, CSS and vanilla JavaScript.

## Pages

- index.html - Home, search and popular services
- services.html - Full directory with search, filters and service details
- categories.html - Browse topics and open filtered service listings
- about.html - Project purpose and usage

All pages share style.css and script.js. Service data and official links are maintained in script.js.

## Run locally

Open index.html in a modern browser, or run this command from the project folder

```powershell
python -m http.server 8000
```

Visit http://localhost:8000. Stop the server with Ctrl+C.

## Check the JavaScript

With Node.js installed, run `node test.js` from the project folder. The tests exercise page links, search, category filters, details, reset and the mobile menu using a simulated DOM.

SWAYAM's expanded name is included as a search alias. Verify dates, eligibility and availability on the official portals.
