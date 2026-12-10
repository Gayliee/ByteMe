# Juan Rights

Describe a problem in Tagalog, Taglish or English and Juan Rights shows the matching Philippine Republic Act, what you can say, what the act does not cover, and the agency to contact.

Plain HTML, CSS and JavaScript. No build step and no install.

## How to open

- **Quickest:** double-click `index.html` to open it in your browser.
- **Local server (recommended, so saved cards and the install prompt work in every browser):**

  ```sh
  python3 -m http.server 8000
  ```

  then go to http://localhost:8000

- **Online:** push the folder to GitHub and turn on GitHub Pages (Settings → Pages → deploy from the main branch, root folder).

Open a card directly with a link like `index.html#ra10932`.

## Files

```
index.html             the app
manifest.webmanifest   lets phones add it to the home screen
css/tokens.css         colours, spacing, fonts
css/app.css            app styles
js/data.js             Republic Acts, agencies, keyword matcher
js/juan.js             the Juan mascot drawing
js/app.js              screens, search, saved cards (stored in the browser)
assets/                icon, logo and mascot images
```

Fonts load from Google Fonts, so the first visit needs internet; without it the app falls back to system fonts.
