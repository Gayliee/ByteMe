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
    <!-- legs -->
    <rect x="116" y="372" width="28" height="86" rx="13" fill="${P.skin}"/>
    <rect x="156" y="372" width="28" height="86" rx="13" fill="${P.skin}"/>
    <rect x="116" y="372" width="9" height="86" rx="4.5" fill="${P.skinShade}" opacity=".45"/>
    <rect x="156" y="372" width="9" height="86" rx="4.5" fill="${P.skinShade}" opacity=".45"/>
    <!-- socks -->
    <rect x="114" y="438" width="32" height="26" rx="8" fill="${P.sock}"/>
    <rect x="154" y="438" width="32" height="26" rx="8" fill="${P.sock}"/>
    <!-- shoes: toes point outward so the feet stay apart at small sizes -->
    <path d="M140 458h-34c-5 0-10 4-11 9l-1 6c-1 6 3 11 9 11h37a6 6 0 0 0 6-6v-14a6 6 0 0 0-6-6z" fill="${P.shoe}"/>
    <path d="M160 458h34c5 0 10 4 11 9l1 6c1 6-3 11-9 11h-37a6 6 0 0 1-6-6v-14a6 6 0 0 1 6-6z" fill="${P.shoe}"/>
    <path d="M94 476h52v4a4 4 0 0 1-4 4h-45c-3 0-5-3-4-6z" fill="${P.shoeShade}"/>
    <path d="M206 476h-52v4a4 4 0 0 0 4 4h45c3 0 5-3 4-6z" fill="${P.shoeShade}"/>

    <!-- shorts -->
    <path d="M96 300h108a8 8 0 0 1 8 8v52a10 10 0 0 1-10 10h-30a8 8 0 0 1-8-8v-26h-30v26a8 8 0 0 1-8 8H98a10 10 0 0 1-10-10v-52a8 8 0 0 1 8-8z" fill="url(#${id}-shorts)"/>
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

    <!-- lowered arm + what he's holding -->
    <g class="juan-arm-hold">
      <path d="M205 230L224 276" stroke="url(#${id}-shirt)" stroke-width="31" stroke-linecap="round"/>
      <path d="M226 280L232 304" stroke="${P.skin}" stroke-width="26" stroke-linecap="round"/>
      <path d="M212 272h26" stroke="${P.shirtShade}" stroke-width="3" stroke-linecap="round" opacity=".4"/>
      <circle cx="233" cy="312" r="16.5" fill="${P.skin}"/>
      ${tablet}
    </g>

    <!-- raised waving arm -->
    <g class="juan-arm-wave${wave ? ' is-waving' : ''}">
      <path d="M96 232L60 208" stroke="url(#${id}-shirt)" stroke-width="31" stroke-linecap="round"/>
      <path d="M56 204L46 166" stroke="${P.skin}" stroke-width="26" stroke-linecap="round"/>
      <path d="M50 222l16-24" stroke="${P.shirtShade}" stroke-width="3" stroke-linecap="round" opacity=".4"/>
      <circle cx="44" cy="154" r="19" fill="${P.skin}"/>
      <!-- fingers -->
      <rect x="29"  y="130" width="8.5" height="18" rx="4.25" fill="${P.skin}" transform="rotate(-14 33 139)"/>
      <rect x="39.5" y="126" width="9" height="22" rx="4.5" fill="${P.skin}"/>
      <rect x="50"  y="130" width="8.5" height="18" rx="4.25" fill="${P.skin}" transform="rotate(12 54 139)"/>
      <path d="M31 141q13 7 26 0" stroke="${P.skinShade}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".45"/>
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
