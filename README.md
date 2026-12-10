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
| `js/library.js` | All 86 Republic Acts, five categories, every one a full card. |
| `js/data.js` | The agency directory, the example queries and the matcher. |
| `js/icons.js` | The icon set, drawn to match the button outlines. |
| `js/juan.js` | Juan himself, drawn in SVG around the team's head artwork. |
| `js/app.js` | Screens, routing, search, offline saving, the call confirmation. |
| `assets/` | The scene, the mascot head, the wordmark and the app icon. |

## Adding a law

Copy a block in `js/library.js` into the right category and fill it in:

    { ra: '11313', year: 2019,
      name: 'Safe Spaces Act (Bawal Bastos Law)',
      tl: 'Bawal Bastos',
      protects: 'one sentence: what this gives the person holding the phone',
      notCovered: 'one sentence: the honest limit, so nobody over-claims',
      say: [ 'lines to say out loud at the counter, Taglish is fine' ],
      provision: null, sectionRef: 'Secs. 4-16',
      agencies: ['PNP', 'PCW'],
      kw: ['what someone would actually type, in Tagalog and English'] }

The LawPhil link is built from `ra` and `year`. Add a `url` to override it.

`kw` is what the matcher scores against, so everyday phrasings and common
misspellings belong there more than legal terms do. Queries and keywords go
through the same normaliser, so punctuation in a keyword is harmless.

`js/data.js` holds `EXAMPLES`, where each entry names the act it should
surface. Running the matcher over that list is the cheapest regression test
there is: if an example stops matching, a keyword list has drifted.

## Still to do

- `provision` is null on all 86 cards, and `sectionRef` is filled in on only a
  few, until two of us have read each act against the official text on LawPhil.
  The card says so on screen. We quote nothing we have not checked.
- The `protects`, `notCovered` and `say` text was drafted from each act's
  subject matter and still needs that same read before anyone relies on it.
- `VERIFIED_ON` in `js/data.js` is null until the agency numbers are confirmed
  against each agency's own published page. The app says so on screen.

## Not legal advice

Juan Rights tells you what a statute says and which office enforces it. It does
not predict outcomes and it does not tell anyone to refuse payment or leave a
hospital. For a specific case, consult PAO or a licensed lawyer.
