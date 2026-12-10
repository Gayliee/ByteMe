/* ============================================================
   JUAN RIGHTS — the icon set

   Drawn as solid shapes, not hairline strokes. A 2px line icon beside a
   3px-outlined clay button reads as borrowed from another app, which is
   what the old set did. These are built from the same vocabulary as the
   buttons: thick rounded forms, a flat dark outline, one lighter plane
   on top for depth.

   Every icon is a 24-unit square so they can be swapped without touching
   layout. `currentColor` is used only where the icon must follow the
   text it sits beside (nav, buttons); category icons carry their own
   colours so a category looks the same wherever it appears.
   ============================================================ */

(function () {

const OUT = '#16304F';   /* the one outline colour, shared with the buttons */

/* chunky: a filled shape with the house outline, drawn once. */
function ch(inner, o) {
  o = o || {};
  return '<svg class="ic" viewBox="0 0 24 24" width="' + (o.size || 22) + '" height="' + (o.size || 22) +
    '" fill="none" stroke="' + (o.stroke || OUT) + '" stroke-width="' + (o.w || 1.9) +
    '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + '</svg>';
}

const ICONS = {

  /* ---- the five library categories: filled, each in its own hue ---- */

  health: ch(
    '<rect x="3.2" y="5.6" width="17.6" height="14" rx="4.2" fill="#FFB3A7"/>' +
    '<path d="M8.4 5.6V4.4a1.6 1.6 0 0 1 1.6-1.6h4a1.6 1.6 0 0 1 1.6 1.6v1.2" fill="#FF8E7D"/>' +
    '<path d="M12 9.6v6M9 12.6h6" stroke="#A8321A" stroke-width="2.6"/>'),

  education: ch(
    '<path d="M12 3.4 22 8.2l-10 4.8L2 8.2z" fill="#8FCEF5"/>' +
    '<path d="M6.4 11.2v4.4c0 1.7 2.5 3 5.6 3s5.6-1.3 5.6-3v-4.4" fill="#BCE2FA"/>' +
    '<path d="M20.4 9.1v5.3" stroke-width="2.1"/>'),

  rights: ch(
    '<path d="M12 2.8 20 5.9v5.3c0 4.9-3.3 8.6-8 10.2-4.7-1.6-8-5.3-8-10.2V5.9z" fill="#C3E38A"/>' +
    '<path d="m8.6 12.1 2.4 2.4 4.6-4.8" stroke="#3F6314" stroke-width="2.6"/>'),

  consumer: ch(
    '<path d="M3.4 7.4h17.2l-1.5 10.3a2.4 2.4 0 0 1-2.4 2h-9.4a2.4 2.4 0 0 1-2.4-2z" fill="#BBA8EE"/>' +
    '<path d="M8.6 9.4V6.8a3.4 3.4 0 0 1 6.8 0v2.6" stroke="#51379A" stroke-width="2.2"/>'),

  agri: ch(
    '<path d="M12 20.6v-7.2" stroke-width="2.3"/>' +
    '<path d="M12 13.4C12 9.6 9 6.2 4.6 5.6c-.5 4.6 2.6 7.9 7.4 7.8z" fill="#C3E38A"/>' +
    '<path d="M12 13.4c0-3.8 3-7.2 7.4-7.8.5 4.6-2.6 7.9-7.4 7.8z" fill="#E0AE63"/>'),

  /* ---- bottom navigation: outline forms that fill when current ---- */

  navHome: ch('<path d="M3.6 10.8 12 3.6l8.4 7.2" stroke-width="2.2"/>' +
              '<path class="ic-fill" d="M5.8 9.8v9.4a1 1 0 0 0 1 1h10.4a1 1 0 0 0 1-1V9.8" stroke-width="2.2"/>', { size: 23 }),

  navBook: ch('<path class="ic-fill" d="M4 5.6A2.6 2.6 0 0 1 6.6 3H19.4a.6.6 0 0 1 .6.6v13.2H6.6A2.6 2.6 0 0 0 4 19.4z" stroke-width="2.1"/>' +
              '<path d="M4 19.4A2.6 2.6 0 0 1 6.6 16.8H20v3.6a.6.6 0 0 1-.6.6H6.6A2.6 2.6 0 0 1 4 19.4z" stroke-width="2.1"/>', { size: 23 }),

  navSaved: ch('<path class="ic-fill" d="M6.2 4.4a1.6 1.6 0 0 1 1.6-1.6h8.4a1.6 1.6 0 0 1 1.6 1.6v16.2L12 16.4l-5.8 4.2z" stroke-width="2.1"/>', { size: 23 }),

  navPhone: ch('<path class="ic-fill" d="M4.6 4.2h4L11 9.4l-2.8 1.8a11.4 11.4 0 0 0 4.6 4.6L14.6 13l5.2 2.4v4a1.2 1.2 0 0 1-1.3 1.2A16.6 16.6 0 0 1 3.4 5.5a1.2 1.2 0 0 1 1.2-1.3z" stroke-width="2.1"/>', { size: 23 }),

  /* ---- interface ---- */

  search:  ch('<circle cx="10.8" cy="10.8" r="6.6" stroke-width="2.4"/><path d="M19.6 19.6 15.6 15.6" stroke-width="2.8"/>', { size: 19, stroke: 'currentColor' }),
  back:    ch('<path d="M14.6 5.4 8 12l6.6 6.6" stroke-width="2.9"/>', { size: 17, stroke: 'currentColor' }),
  chev:    ch('<path d="M9.4 5.4 16 12l-6.6 6.6" stroke-width="2.9"/>', { size: 17, stroke: '#0E5FA8' }),
  save:    ch('<path d="M6.2 4.4a1.6 1.6 0 0 1 1.6-1.6h8.4a1.6 1.6 0 0 1 1.6 1.6v16.2L12 16.4l-5.8 4.2z" stroke-width="2.2"/>', { size: 17, stroke: 'currentColor' }),
  copy:    ch('<rect x="8.6" y="8.6" width="11.4" height="11.4" rx="3" stroke-width="2.2"/>' +
              '<path d="M5.2 15.4h-.8a1 1 0 0 1-1-1V4.6a1 1 0 0 1 1-1h9.8a1 1 0 0 1 1 1v.8" stroke-width="2.2"/>', { size: 17, stroke: 'currentColor' }),
  link:    ch('<path d="M13.4 10.6a4.4 4.4 0 0 0-6.2 0l-2.6 2.6a4.4 4.4 0 0 0 6.2 6.2l1.2-1.2" stroke-width="2.2"/>' +
              '<path d="M10.6 13.4a4.4 4.4 0 0 0 6.2 0l2.6-2.6a4.4 4.4 0 0 0-6.2-6.2l-1.2 1.2" stroke-width="2.2"/>', { size: 17, stroke: 'currentColor' }),
  phone:   ch('<path d="M4.6 4.2h4L11 9.4l-2.8 1.8a11.4 11.4 0 0 0 4.6 4.6L14.6 13l5.2 2.4v4a1.2 1.2 0 0 1-1.3 1.2A16.6 16.6 0 0 1 3.4 5.5a1.2 1.2 0 0 1 1.2-1.3z" stroke-width="2.2"/>', { size: 18, stroke: 'currentColor' }),
  spark:   ch('<path d="M12 3.2 13.8 9 19.6 10.8 13.8 12.6 12 18.4 10.2 12.6 4.4 10.8 10.2 9z" fill="#FFD45C" stroke-width="2"/>', { size: 18 }),
  quote:   ch('<path d="M4.6 14.6c0-4.6 2.3-7.6 6.2-8.8l.8 2.2c-2.3.9-3.5 2.4-3.6 4.2h2.8v6.4H4.6z" fill="#FFE59A" stroke-width="1.9"/>' +
              '<path d="M13.4 14.6c0-4.6 2.3-7.6 6.2-8.8l.8 2.2c-2.3.9-3.5 2.4-3.6 4.2H20v6.4h-6.6z" fill="#FFE59A" stroke-width="1.9"/>', { size: 18 }),
  block:   ch('<circle cx="12" cy="12" r="8.6" fill="#FFD6CE" stroke-width="2.2"/><path d="M6.4 17.6 17.6 6.4" stroke="#A8321A" stroke-width="2.6"/>', { size: 18 }),
  scroll:  ch('<rect x="4.4" y="3.6" width="15.2" height="16.8" rx="3" fill="#DCF0FD" stroke-width="2.1"/>' +
              '<path d="M8 8.4h8M8 12h8M8 15.6h5" stroke="#0A4780" stroke-width="2"/>', { size: 18 }),
  warn:    ch('<path d="M12 3.6 21.4 19.4H2.6z" fill="#FFD45C" stroke-width="2.2"/><path d="M12 9.6v4.2" stroke-width="2.4"/><circle cx="12" cy="16.6" r="1.2" fill="' + OUT + '" stroke="none"/>', { size: 20 }),
  wifi:    ch('<path d="M2.8 9.2a13 13 0 0 1 18.4 0" stroke-width="2.2"/><path d="M6.4 12.8a8 8 0 0 1 11.2 0" stroke-width="2.2"/><circle cx="12" cy="17.6" r="1.8" fill="currentColor" stroke="none"/>', { size: 16, stroke: 'currentColor' }),
  empty:   ch('<rect x="3.4" y="6.4" width="17.2" height="13.2" rx="3.4" fill="#F0F5FA" stroke-width="2.1"/>' +
              '<path d="M3.4 11.4h17.2" stroke-width="2.1"/><path d="M9.6 15.6h4.8" stroke-width="2.2"/>', { size: 34 })
};

window.JuanIcons = ICONS;

})();
