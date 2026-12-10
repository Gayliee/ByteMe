# Juan Rights

A pocket guide to Philippine law, built by **Team Byte Me** at West Visayas State University.

Describe what is happening in your own words, in Tagalog, Taglish or English.
Juan Rights names the Republic Act that applies, gives you lines you can say out
loud, says what the act does not cover, and points you to the office that
enforces it.

## Running it

It is a static site. No build step, no dependencies.

    npx serve .

Then open the address it prints. Any static file server works.

## What is in here

| Path | What it holds |
| --- | --- |
| `index.html` | The whole app. One page, one entry point. |
| `css/tokens.css` | Colour, type, radius, shadow and motion tokens. |
| `css/app.css` | Every screen's layout and style. |
| `js/data.js` | The ten acts with full Know Your Shield cards, plus the agency list. |
| `js/library.js` | The browsable library of 86 Republic Acts, five categories. |
| `js/icons.js` | The icon set, drawn to match the button outlines. |
| `js/juan.js` | Juan himself, drawn in SVG around the team's head artwork. |
| `js/app.js` | Screens, routing, search, offline saving, the call confirmation. |
| `assets/` | The scene, the mascot head, the wordmark and the app icon. |

## Adding a law

`js/library.js` holds one row per act, grouped by category:

    [ RA number, year, title, what it does ]

Drop a row into the right category and it appears in the library straight away.

A full Know Your Shield card is more work: it needs the lines to say, the limits
of the act and the agencies, and it goes in `js/data.js`.

## Still to do

- `provision` and `sectionRef` are blank on every card until two of us have read
  each one against the official text. We quote nothing we have not checked.
- `VERIFIED_ON` in `js/data.js` is null until the agency numbers are confirmed
  against each agency's own published page. The app says so on screen.

## Not legal advice

Juan Rights tells you what a statute says and which office enforces it. It does
not predict outcomes and it does not tell anyone to refuse payment or leave a
hospital. For a specific case, consult PAO or a licensed lawyer.
