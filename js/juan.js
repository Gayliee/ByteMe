/* ============================================================
   JUAN — the mascot, full body.
   The head is the team's own artwork (assets/juan-head.webp, transparent).
   The body is drawn in SVG around it, colour-matched by sampling the
   artwork, so Juan can wave, bob and hold things without new renders.
   ============================================================ */

const JUAN_PALETTE = {
  skin:       '#FDD2C3',
  skinShade:  '#F0B6A2',
  shirt:      '#B5824A',
  shirtShade: '#9A6B37',
  shirtLight: '#C79A63',
  shorts:     '#6E4524',
  shortsShade:'#573418',
  scarf:      '#D94A3D',
  scarfShade: '#B5352A',
  ring:       '#FFF6EA',
  shoe:       '#5B3A1F',
  shoeShade:  '#422710',
  sock:       '#FFFDF6',
  screen:     '#DCEEFB',
  bezel:      '#FFFFFF',
  bezelEdge:  '#A8CDE8'
};

/**
 * @param {object} o
 * @param {string} o.id      unique id (gradients/clip ids are namespaced with it)
 * @param {string} o.hold    'tablet' | 'card' | 'none'
 * @param {boolean} o.wave   animate the raised arm
 * @param {string} o.className
 */
function juanSVG(o = {}) {
  const id = o.id || ('juan' + Math.random().toString(36).slice(2, 7));
  const hold = o.hold === undefined ? 'tablet' : o.hold;
  const wave = o.wave !== false;
  const P = JUAN_PALETTE;

  const tablet = hold === 'tablet' ? `
    <g transform="rotate(-13 232 300)">
      <rect x="203" y="258" width="60" height="82" rx="9" fill="${P.bezelEdge}"/>
      <rect x="205" y="256" width="58" height="80" rx="8" fill="${P.bezel}"/>
      <rect x="211" y="263" width="46" height="60" rx="4" fill="${P.screen}"/>
      <rect x="216" y="270" width="26" height="4" rx="2" fill="#8FC2E6"/>
      <rect x="216" y="279" width="36" height="4" rx="2" fill="#B6DAF1"/>
      <rect x="216" y="288" width="31" height="4" rx="2" fill="#B6DAF1"/>
      <rect x="216" y="301" width="22" height="9" rx="4.5" fill="#FFC629"/>
      <circle cx="234" cy="330" r="3.4" fill="#CFE6F6"/>
    </g>` : hold === 'card' ? `
    <g transform="rotate(-10 230 300)">
      <rect x="198" y="266" width="68" height="48" rx="7" fill="#1A7FD4"/>
      <rect x="200" y="264" width="68" height="48" rx="7" fill="#FFFBEF" stroke="#16304F" stroke-width="2.5"/>
      <rect x="206" y="271" width="30" height="5" rx="2.5" fill="#FFC629"/>
      <rect x="206" y="282" width="46" height="4" rx="2" fill="#C3D4E2"/>
      <rect x="206" y="291" width="38" height="4" rx="2" fill="#C3D4E2"/>
      <rect x="206" y="300" width="42" height="4" rx="2" fill="#C3D4E2"/>
    </g>` : '';

  return `
<svg class="juan ${o.className || ''}" viewBox="0 0 300 520" fill="none"
     xmlns="http://www.w3.org/2000/svg" role="img"
     aria-label="Juan, the Juan Rights mascot: a smiling Filipino boy in a salakot hat">
  <defs>
    <linearGradient id="${id}-shirt" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${P.shirtLight}"/>
      <stop offset="1" stop-color="${P.shirt}"/>
    </linearGradient>
    <linearGradient id="${id}-shorts" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${P.shorts}"/>
      <stop offset="1" stop-color="${P.shortsShade}"/>
    </linearGradient>
  </defs>

  <!-- ground shadow -->
  <ellipse class="juan-shadow" cx="150" cy="498" rx="86" ry="15" fill="#16304F" opacity=".13"/>

  <g class="juan-body">
    <!-- legs: wide at the thigh, narrowing to the ankle, with the tops
         ending under the hem of the shorts so there is no seam at the join.
         Each leg is centred on its shoe, and the shorts' leg openings are
         cut wider than the legs, which is what makes them read as shorts
         hanging loose rather than as a shape the legs are glued to. -->
    <path d="M101 352h38v46l-2 16-2 10v16a11 11 0 0 1-11 11h-8a11 11 0 0 1-11-11v-16l-2-10-2-16z" fill="${P.skin}"/>
    <path d="M161 352h38v46l-2 16-2 10v16a11 11 0 0 1-11 11h-8a11 11 0 0 1-11-11v-16l-2-10-2-16z" fill="${P.skin}"/>
    <!-- the shaded inner edge of each leg, which is what reads as roundness -->
    <path d="M131 352h8l-4 80h-4z" fill="${P.skinShade}" opacity=".38"/>
    <path d="M161 352h8l-4 80h-4z" fill="${P.skinShade}" opacity=".38"/>
    <!-- knees -->
    <path d="M108 404q12 5 24 0" stroke="${P.skinShade}" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".45"/>
    <path d="M168 404q12 5 24 0" stroke="${P.skinShade}" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".45"/>

    <!-- socks, cut a little wider than the ankle so they look pulled on -->
    <rect x="99" y="430" width="42" height="29" rx="10" fill="${P.sock}"/>
    <rect x="159" y="430" width="42" height="29" rx="10" fill="${P.sock}"/>
    <path d="M101 440h38" stroke="${P.bezelEdge}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>
    <path d="M161 440h38" stroke="${P.bezelEdge}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>

    <!-- shoes: toes point outward so the feet stay apart at small sizes -->
    <path d="M140 458h-34c-5 0-10 4-11 9l-1 6c-1 6 3 11 9 11h37a6 6 0 0 0 6-6v-14a6 6 0 0 0-6-6z" fill="${P.shoe}"/>
    <path d="M160 458h34c5 0 10 4 11 9l1 6c1 6-3 11-9 11h-37a6 6 0 0 1-6-6v-14a6 6 0 0 1 6-6z" fill="${P.shoe}"/>
    <path d="M94 476h52v4a4 4 0 0 1-4 4h-45c-3 0-5-3-4-6z" fill="${P.shoeShade}"/>
    <path d="M206 476h-52v4a4 4 0 0 0 4 4h45c3 0 5-3 4-6z" fill="${P.shoeShade}"/>

    <!-- shorts: the crotch notch sits between the two legs, so each leg
         comes out of an opening instead of out of the notch -->
    <path d="M96 300h108a8 8 0 0 1 8 8v52a10 10 0 0 1-10 10h-32a8 8 0 0 1-8-8v-22h-22v22a8 8 0 0 1-8 8H98a10 10 0 0 1-10-10v-52a8 8 0 0 1 8-8z" fill="url(#${id}-shorts)"/>
    <rect x="88" y="300" width="124" height="12" rx="6" fill="${P.shortsShade}"/>

    <!-- torso / shirt -->
    <path d="M150 206c26 0 44 6 56 16 9 8 13 19 13 33v52a10 10 0 0 1-10 10H91a10 10 0 0 1-10-10v-52c0-14 4-25 13-33 12-10 30-16 56-16z" fill="url(#${id}-shirt)"/>
    <path d="M81 282h138v25a10 10 0 0 1-10 10H91a10 10 0 0 1-10-10v-25z" fill="${P.shirtShade}" opacity=".35"/>
    <!-- collar -->
    <path d="M124 208l26 26-14 8-20-24z" fill="${P.shirtLight}"/>
    <path d="M176 208l-26 26 14 8 20-24z" fill="${P.shirtLight}"/>
    <!-- pocket -->
    <rect x="178" y="248" width="26" height="24" rx="5" fill="${P.shirtShade}" opacity=".45"/>

    <!-- neckerchief -->
    <path d="M128 206c8 8 14 12 22 12s14-4 22-12c8 4 12 9 12 14l-34 54-34-54c0-5 4-10 12-14z" fill="${P.scarf}"/>
    <path d="M150 232l34-12c0 5-2 9-6 13l-28 41z" fill="${P.scarfShade}" opacity=".55"/>
    <ellipse cx="150" cy="243" rx="15" ry="11" fill="${P.ring}"/>
    <ellipse cx="150" cy="243" rx="15" ry="11" fill="none" stroke="${P.scarfShade}" stroke-width="2" opacity=".35"/>

    <!-- lowered arm. The palm goes behind what he is holding and the
         fingers close over the front of it, so the thing is held rather
         than floating beside him. -->
    <g class="juan-arm-hold">
      <path d="M202 234L216 274" stroke="url(#${id}-shirt)" stroke-width="32" stroke-linecap="round"/>
      <path d="M205 272h22" stroke="${P.shirtShade}" stroke-width="3.5" stroke-linecap="round" opacity=".4"/>
      <path d="M216 280L208 304" stroke="${P.skin}" stroke-width="25" stroke-linecap="round"/>
      <circle cx="206" cy="304" r="14.5" fill="${P.skin}"/>
      ${tablet}
      <g fill="${P.skin}">
        <ellipse cx="200" cy="289" rx="8.5" ry="10.5" transform="rotate(-26 200 289)"/>
        <rect x="193" y="296" width="23" height="10.5" rx="5.25" transform="rotate(-10 204 301)"/>
        <rect x="194" y="307" width="21" height="10.5" rx="5.25" transform="rotate(-10 204 312)"/>
      </g>
      <path d="M198 301h14M199 312h12" stroke="${P.skinShade}" stroke-width="1.8" stroke-linecap="round" opacity=".4"/>
    </g>

    <!-- raised waving arm. The fingers are separate shapes with creases
         between them; drawn as one rounded blob the hand reads as a mitten. -->
    <g class="juan-arm-wave${wave ? ' is-waving' : ''}">
      <path d="M100 236L62 210" stroke="url(#${id}-shirt)" stroke-width="32" stroke-linecap="round"/>
      <path d="M52 222l18-26" stroke="${P.shirtShade}" stroke-width="3.5" stroke-linecap="round" opacity=".4"/>
      <path d="M60 206L48 170" stroke="${P.skin}" stroke-width="25" stroke-linecap="round"/>
      <circle cx="45" cy="158" r="15.5" fill="${P.skin}"/>
      <ellipse cx="61" cy="163" rx="7" ry="9.5" fill="${P.skin}" transform="rotate(22 61 163)"/>
      <rect x="31" y="134" width="8.5" height="21" rx="4.25" fill="${P.skin}" transform="rotate(-16 35 144)"/>
      <rect x="41.5" y="130" width="9" height="25" rx="4.5" fill="${P.skin}"/>
      <rect x="52" y="134" width="8.5" height="21" rx="4.25" fill="${P.skin}" transform="rotate(13 56 144)"/>
      <path d="M40 142v11M51 138v13" stroke="${P.skinShade}" stroke-width="2" stroke-linecap="round" opacity=".45"/>
      <path d="M34 156q11 6 22 0" stroke="${P.skinShade}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".4"/>
    </g>

    <!-- neck -->
    <rect x="136" y="186" width="28" height="30" rx="12" fill="${P.skinShade}"/>

    <!-- head: the team's artwork -->
    <image class="juan-head" href="assets/juan-head.webp" x="52" y="0" width="196" height="206"
           preserveAspectRatio="xMidYMax meet"/>
  </g>
</svg>`;
}

/* Fill every <div data-juan='{"hold":"card"}'> under `root` with a Juan.
   The app re-renders its screen on every navigation, so this runs again
   after each one; already-filled placeholders are skipped, which keeps a
   waving Juan from restarting his animation mid-wave on an unrelated
   screen change. */
function hydrateJuan(root) {
  (root || document).querySelectorAll('[data-juan]').forEach((el, i) => {
    if (el.firstElementChild) return;
    let opts = {};
    try { opts = JSON.parse(el.getAttribute('data-juan') || '{}'); } catch (e) { /* defaults */ }
    el.innerHTML = juanSVG(Object.assign({ id: 'j' + i }, opts));
  });
}

if (typeof window !== 'undefined') {
  window.Juan = { svg: juanSVG, palette: JUAN_PALETTE, hydrate: hydrateJuan };
  window.addEventListener('DOMContentLoaded', () => hydrateJuan(document));
}
