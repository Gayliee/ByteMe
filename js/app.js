/* ============================================================
   JUAN RIGHTS — app runtime
   Screens: home · results · card · sector · directory · saved
   Cards are cached to IndexedDB so they open with the signal off.
   ============================================================ */

(function () {
  const { AGENCIES, ACTS, SECTORS, EXAMPLES, VERIFIED_ON, scoreQuery, actByRA, sectorById, actsInSector } = window.JuanData;

  /* ---------------- icons (SVG only, never emoji) ---------------- */
  const ico = {
    cross:  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C0392B" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    school: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0E5FA8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-5 9 5-9 5-9-5z"/><path d="M7 11.5V16c0 1.1 2.2 2 5 2s5-.9 5-2v-4.5"/></svg>',
    shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5F8F22" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    home:   '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/></svg>',
    book:   '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 17.5h15"/></svg>',
    bookmark:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
    phone:  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1.1 1A16 16 0 0 1 4 5.1 1 1 0 0 1 5 4z"/></svg>',
    chev:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E5FA8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    back:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    save:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
    copy:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>',
    mic:    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

  /* ---------------- IndexedDB card cache ---------------- */
  const DB = (() => {
    let p = null;
    function open() {
      if (p) return p;
      p = new Promise(res => {
        if (!('indexedDB' in window)) return res(null);
        // Some embedded and private-mode contexts expose indexedDB but throw
        // SecurityError the moment you open it. Resolving null here is what
        // keeps the rest of the app working with saving quietly unavailable.
        try {
          const r = indexedDB.open('juan-rights', 1);
          r.onupgradeneeded = () => {
            if (!r.result.objectStoreNames.contains('cards')) r.result.createObjectStore('cards', { keyPath: 'ra' });
          };
          r.onsuccess = () => res(r.result);
          r.onerror = () => res(null);
          r.onblocked = () => res(null);
        } catch (e) { res(null); }
      });
      return p;
    }
    const tx = async (mode, fn) => {
      const db = await open();
      if (!db) return null;
      return new Promise(res => {
        try {
          const t = db.transaction('cards', mode);
          const req = fn(t.objectStore('cards'));
          t.oncomplete = () => res(req && req.result !== undefined ? req.result : true);
          t.onerror = () => res(null);
          t.onabort = () => res(null);
        } catch (e) { res(null); }
      });
    };
    return {
      put:  card => tx('readwrite', s => s.put(Object.assign({ cachedAt: Date.now() }, card))),
      del:  ra   => tx('readwrite', s => s.delete(ra)),
      all:  ()   => tx('readonly',  s => s.getAll()),
      get:  ra   => tx('readonly',  s => s.get(ra))
    };
  })();

  /* ---------------- app ---------------- */

  function JuanApp(mount) {
    this.el = mount;
    mount.__app = this;
    window.__juanApp = window.__juanApp || this;
    this.state = { screen: 'home', q: '', results: [], act: null, sector: null, offline: false, saved: [], back: 'home' };
    this.el.classList.add('jr-app');
    this.el.innerHTML =
      '<div class="jr-top">' +
        '<img class="jr-top__mark" src="assets/juan-sun.png" alt="">' +
        '<img class="jr-top__word" src="assets/juan-wordmark.png" alt="Juan Rights">' +
        '<span class="jr-top__spacer"></span>' +
        '<button class="jr-net" data-act="net" type="button" aria-pressed="false">' +
          '<span class="jr-net__dot"></span><span data-net-label>Online</span></button>' +
      '</div>' +
      '<div class="jr-body" data-body></div>' +
      '<div class="jr-toast" role="status" aria-live="polite" data-toast></div>' +
      '<div class="jr-confirm" data-confirm hidden>' +
        '<div class="jr-confirm__box" role="alertdialog" aria-modal="true" aria-labelledby="jr-confirm-title" aria-describedby="jr-confirm-text">' +
          '<h2 id="jr-confirm-title" data-confirm-title></h2>' +
          '<p id="jr-confirm-text">This dials a real government hotline. Only call if you actually need help. Prank or test calls to emergency lines can be penalized.</p>' +
          '<div class="jr-confirm__row">' +
            '<button class="jr-btn jr-btn--ghost jr-btn--sm" type="button" data-act="call-cancel">Cancel</button>' +
            '<button class="jr-btn jr-btn--sm" type="button" data-act="call-go">Call</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<nav class="jr-nav" aria-label="Main">' +
        navBtn('home', 'Home', ico.home) + navBtn('hub', 'Rights', ico.book) +
        navBtn('saved', 'Saved', ico.bookmark) + navBtn('dir', 'Contacts', ico.phone) +
      '</nav>';

    this.body = this.el.querySelector('[data-body]');
    this.toastEl = this.el.querySelector('[data-toast]');
    this.el.addEventListener('click', this.onClick.bind(this));
    this.el.addEventListener('input', e => { if (e.target.matches('[data-q]')) this.state.q = e.target.value; });
    this.el.addEventListener('keydown', e => { if (e.key === 'Escape') this.closeCall(); });
    this.el.querySelector('[data-confirm]').addEventListener('click', e => { if (e.target === e.currentTarget) this.closeCall(); });
    this.el.addEventListener('keydown', e => {
      if (e.target.matches('[data-q]') && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) this.search();
    });
    this.refreshSaved().then(() => this.render());
  }

  function navBtn(id, label, icon) {
    return '<button type="button" data-act="nav" data-nav="' + id + '"><span class="jr-nav__ic">' + icon + '</span>' + label + '</button>';
  }

  JuanApp.prototype.refreshSaved = async function () {
    const all = await DB.all();
    this.state.saved = (all || []).map(r => r.ra);
  };

  JuanApp.prototype.toast = function (msg) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('is-on');
    clearTimeout(this._t);
    this._t = setTimeout(() => this.toastEl.classList.remove('is-on'), 3200);
  };

  JuanApp.prototype.go = function (screen, patch) {
    Object.assign(this.state, { back: this.state.screen, screen }, patch || {});
    this.render();
    this.body.scrollTop = 0;
  };

  JuanApp.prototype.search = function (text) {
    const q = (text !== undefined ? text : this.state.q).trim();
    if (!q) { this.toast('Type what happened first.'); return; }
    this.go('results', { q, results: scoreQuery(q) });
  };

  JuanApp.prototype.onClick = async function (e) {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const a = t.dataset.act;

    if (a === 'net') {
      this.state.offline = !this.state.offline;
      this.toast(this.state.offline
        ? 'Offline. Matching and saved cards still work — only the rewriting step is skipped.'
        : 'Back online.');
      this.render();
    }
    else if (a === 'nav') {
      const n = t.dataset.nav;
      this.go(n === 'hub' ? 'hub' : n);
    }
    else if (a === 'call') this.askCall(t);
    else if (a === 'call-cancel') this.closeCall();
    else if (a === 'call-go') {
      const tel = this.pendingTel;
      this.closeCall();
      if (tel) window.location.href = 'tel:' + tel;
    }
    else if (a === 'search') this.search();
    else if (a === 'example') this.search(t.dataset.text);
    else if (a === 'sector') this.go('sector', { sector: t.dataset.sector });
    else if (a === 'open') this.go('card', { act: actByRA(t.dataset.ra) });
    else if (a === 'home') this.go('home', { q: '', results: [] });
    else if (a === 'back') this.go(this.state.back === 'card' ? 'home' : this.state.back);
    else if (a === 'save') {
      const ra = t.dataset.ra, act = actByRA(ra);
      if (this.state.saved.includes(ra)) { await DB.del(ra); this.toast('Removed from your saved cards.'); }
      else { await DB.put({ ra: act.ra, name: act.name, protects: act.protects, notCovered: act.notCovered, say: act.say, agencies: act.agencies, sectionRef: act.sectionRef, url: act.url }); this.toast('Saved to this device. It opens with no signal.'); }
      await this.refreshSaved();
      this.render();
    }
    else if (a === 'copy') {
      const act = actByRA(t.dataset.ra) || this.state.act;
      try {
        await navigator.clipboard.writeText(cardText(act));
        this.toast('Card copied. Paste it into a message to whoever needs it.');
      } catch (e) {
        // Clipboard access is refused in some embedded contexts. Say so
        // plainly rather than reporting a copy that did not happen.
        this.toast('Copying is blocked here. Select the card text by hand.');
      }
    }
  };

  /* Confirm before dialing, so a stray tap during a demo never rings a real hotline.
     Cancel has focus, so Enter or Escape backs out. */
  JuanApp.prototype.askCall = function (btn) {
    const box = this.el.querySelector('[data-confirm]');
    this.pendingTel = btn.dataset.tel;
    this.callOpener = btn;
    box.querySelector('[data-confirm-title]').textContent = 'Call ' + btn.dataset.name + ' at ' + btn.dataset.shown + '?';
    box.hidden = false;
    box.querySelector('[data-act="call-cancel"]').focus();
  };
  JuanApp.prototype.closeCall = function () {
    const box = this.el.querySelector('[data-confirm]');
    if (box.hidden) return;
    box.hidden = true;
    this.pendingTel = null;
    if (this.callOpener && this.callOpener.isConnected) this.callOpener.focus();
    this.callOpener = null;
  };

  /* ---------------- rendering ---------------- */

  JuanApp.prototype.render = function () {
    const s = this.state;
    const net = this.el.querySelector('.jr-net');
    net.classList.toggle('is-offline', s.offline);
    net.setAttribute('aria-pressed', String(s.offline));
    net.querySelector('[data-net-label]').textContent = s.offline ? 'Offline · cards only' : 'Online';

    this.el.querySelectorAll('.jr-nav button').forEach(b => {
      const map = { home: 'home', hub: 'hub', saved: 'saved', dir: 'dir' };
      const on = map[b.dataset.nav] === s.screen ||
                 (b.dataset.nav === 'hub' && (s.screen === 'sector' || s.screen === 'card')) ||
                 (b.dataset.nav === 'home' && s.screen === 'results');
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });

    const views = {
      home: this.viewHome, results: this.viewResults, card: this.viewCard,
      hub: this.viewHub, sector: this.viewSector, dir: this.viewDir, saved: this.viewSaved
    };
    this.body.innerHTML = '<div class="jr-screen">' + views[s.screen].call(this) + '</div>';
  };

  JuanApp.prototype.viewHome = function () {
    return '' +
      '<div class="jr-hello"><div class="jr-hello__av" aria-hidden="true"></div>' +
        '<div><h1>Kumusta, Juan!</h1><p>Ano ang nangyari ngayon?</p></div></div>' +
      '<div class="jr-ask">' +
        '<label for="jr-q">Your situation</label>' +
        '<textarea id="jr-q" data-q placeholder="e.g. Pinapabayad muna kami bago tingnan ang pasyente">' + esc(this.state.q) + '</textarea>' +
        '<button class="jr-btn" type="button" data-act="search">' + ico.search + 'Find the law</button>' +
        '<p style="font-size:.6875rem;color:var(--ink-faint);margin:0">Tagalog, Taglish or English. Nothing you type is stored or sent anywhere with your name on it.</p>' +
      '</div>' +
      '<div><p class="jr-eyebrow" style="margin:0 0 8px">Try one</p><div class="jr-examples">' +
        EXAMPLES.slice(0, 4).map(x =>
          '<button class="jr-example" type="button" data-act="example" data-text="' + esc(x.text) + '">“' + esc(x.text) + '”</button>'
        ).join('') +
      '</div></div>' +
      '<div><p class="jr-eyebrow" style="margin:0 0 8px">Rights hub</p>' + this.sectorTiles() + '</div>';
  };

  JuanApp.prototype.sectorTiles = function () {
    return '<div class="jr-sectors">' + SECTORS.map(s =>
      '<button class="jr-sector jr-sector--' + s.id + '" type="button" data-act="sector" data-sector="' + s.id + '">' +
        '<span class="jr-sector__ic">' + ico[s.icon] + '</span>' +
        '<span><b>' + esc(s.name) + '</b><span>' + esc(s.tl) + ' · ' + actsInSector(s.id).length + ' guides</span></span>' +
        ico.chev +
      '</button>').join('') + '</div>';
  };

  JuanApp.prototype.viewHub = function () {
    return '<div><h1 style="font-family:var(--font-display);font-size:1.4375rem;margin:0 0 4px">Rights hub</h1>' +
      '<p style="font-size:.875rem;color:var(--ink-soft);margin:0">Ten Republic Acts, in three sectors.</p></div>' +
      this.sectorTiles() +
      '<button class="jr-btn jr-btn--ghost" type="button" data-act="nav" data-nav="dir">' + ico.phone + 'Who do I talk to?</button>';
  };

  JuanApp.prototype.viewResults = function () {
    const s = this.state;
    const labels = ['Best match', 'Also possible', 'Also possible'];
    const head =
      '<button class="jr-back" type="button" data-act="home">' + ico.back + 'New search</button>' +
      '<p class="jr-said">You said: <b>“' + esc(s.q) + '”</b></p>';

    if (!s.results.length) {
      return head +
        '<div class="jr-nomatch">' +
          '<div data-juan=\'{"hold":"none","wave":false}\'></div>' +
          '<h2>We don’t have this law yet</h2>' +
          '<p>Juan Rights covers ten Republic Acts for now, and we would rather say so than hand you the wrong one. For your situation the Public Attorney’s Office can help.</p>' +
          '<button class="jr-btn jr-btn--sun jr-btn--sm" type="button" data-act="nav" data-nav="dir">Open the directory</button>' +
        '</div>';
    }

    return head + s.results.map((r, i) =>
      '<button class="jr-result' + (i === 0 ? ' jr-result--top' : '') + '" type="button" data-act="open" data-ra="' + r.act.ra + '">' +
        '<span class="jr-rank' + (i ? ' jr-rank--alt' : '') + '">' + labels[i] + ' · ' + esc(sectorById(r.act.sector).name) + '</span>' +
        '<span class="jr-result__ra">RA ' + r.act.ra + '</span>' +
        '<span class="jr-result__name">' + esc(r.act.name) + '</span>' +
        '<span class="jr-result__p">' + esc(r.act.protects) + '</span>' +
      '</button>'
    ).join('') +
    '<p class="jr-fine">Ranked by a keyword match over the ten seeded acts' +
      (s.offline ? ', running in your browser against the bundled index.' : '.') +
      ' The match picks the law; nothing here is generated.</p>';
  };

  JuanApp.prototype.viewSector = function () {
    const sec = sectorById(this.state.sector);
    return '<button class="jr-back" type="button" data-act="back">' + ico.back + 'Back</button>' +
      '<div><h1 style="font-family:var(--font-display);font-size:1.4375rem;margin:0">' + esc(sec.name) + '</h1>' +
      '<p style="font-size:.875rem;color:var(--ink-soft);margin:0">' + esc(sec.tl) + '</p></div>' +
      actsInSector(sec.id).map(a =>
        '<button class="jr-result" type="button" data-act="open" data-ra="' + a.ra + '">' +
          '<span class="jr-result__ra">RA ' + a.ra + '</span>' +
          '<span class="jr-result__name">' + esc(a.name) + '</span>' +
          '<span class="jr-result__p">' + esc(a.protects) + '</span>' +
        '</button>').join('');
  };

  JuanApp.prototype.viewCard = function () {
    const a = this.state.act || ACTS[1];
    const saved = this.state.saved.includes(a.ra);
    return '<button class="jr-back" type="button" data-act="back">' + ico.back + 'Back</button>' +
      shieldCard(a, this.state.offline) +
      '<div style="display:flex;gap:8px">' +
        '<button class="jr-btn jr-btn--sm ' + (saved ? 'jr-btn--ghost' : 'jr-btn--sun') + '" type="button" data-act="save" data-ra="' + a.ra + '" style="flex:1">' +
          ico.save + (saved ? 'Saved' : 'Save offline') + '</button>' +
        '<button class="jr-btn jr-btn--sm jr-btn--ghost" type="button" data-act="copy" data-ra="' + a.ra + '" style="flex:1">' + ico.copy + 'Copy card</button>' +
      '</div>' +
      '<div><p class="jr-eyebrow" style="margin:0 0 8px">Who do I talk to?</p>' +
        '<div style="display:grid;gap:8px">' + a.agencies.map(k => agencyRow(AGENCIES[k])).join('') + '</div></div>' +
      '<p class="jr-fine"><b>Not legal advice.</b> Juan Rights tells you what the statute says and points you to the office that enforces it. It does not predict outcomes and does not tell anyone to refuse payment or leave a hospital. For your specific case, consult PAO or a licensed lawyer.</p>';
  };

  function shieldCard(a, offline) {
    return '<article class="jr-shield">' +
      '<header class="jr-shield__head">' +
        '<div class="jr-shield__kicker">' +
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/></svg>' +
          'Know Your Shield</div>' +
        '<div class="jr-shield__ra">RA ' + a.ra + '</div>' +
        '<div class="jr-shield__name">' + esc(a.name) + '</div>' +
        '<div class="jr-shield__tl">' + esc(a.tl) + ' · ' + a.year + '</div>' +
      '</header>' +
      '<div class="jr-shield__body">' +
        '<div class="jr-block"><h3>What it protects</h3><p>' + esc(a.protects) + '</p></div>' +
        '<div class="jr-block jr-say"><h3>What you can say</h3><ul>' +
          a.say.map(l => '<li>' + esc(l) + '</li>').join('') +
        '</ul></div>' +
        '<div class="jr-block jr-not"><h3>Does not cover</h3><p>' + esc(a.notCovered) + '</p></div>' +
        '<div class="jr-block jr-quote"><h3>Operative provision · ' + esc(a.sectionRef) + '</h3>' +
          (a.provision
            ? '<p style="font-weight:700;color:var(--ink)">“' + esc(a.provision) + '”</p>'
            : '<p>Quoted text is pending the two-person legal read. Verbatim only — we do not print a provision we have not checked against the source.</p>') +
          '<a href="' + a.url + '" target="_blank" rel="noopener">Read RA ' + a.ra + ' on LawPhil →</a>' +
        '</div>' +
        '<div class="jr-meta"><span>' + (offline ? 'Opened from device cache' : 'Save it and it opens offline') + '</span>' +
          '<span>Legal read: pending</span></div>' +
      '</div></article>';
  }

  /* The Shield card as plain text, for the Copy button. Shaped to be pasted
     straight into a message: the act, the lines to say out loud, the limits,
     and the numbers to ring. Someone standing at a counter can send this to
     the relative who is actually arguing for them. */
  function cardText(a) {
    const L = ['RA ' + a.ra + ' — ' + a.name + ' (' + a.year + ')', ''];
    L.push('WHAT IT PROTECTS', a.protects, '');
    L.push('WHAT YOU CAN SAY');
    a.say.forEach(s => L.push('· ' + s));
    L.push('', 'WHAT IT DOES NOT COVER', a.notCovered, '');
    L.push('WHO TO CALL');
    a.agencies.forEach(k => { const g = AGENCIES[k]; if (g) L.push('· ' + g.short + ' — ' + g.tel); });
    L.push('', 'Source: ' + a.sectionRef + ' — ' + a.url);
    L.push('The quoted provision is pending our legal read. Not legal advice.');
    return L.join('\n');
  }

  function agencyRow(ag) {
    const dial = /^[\d()\s+-]+$/.test(ag.tel) ? ag.tel.replace(/[^\d+]/g, '') : '';
    return '<div class="jr-agency">' +
      '<span class="jr-agency__badge">' + esc(ag.code) + '</span>' +
      '<span><b>' + esc(ag.short) + '</b><span>' + esc(ag.name) + ' · ' + esc(ag.tel) + '</span></span>' +
      (dial ? '<button class="jr-agency__call" type="button" data-act="call" data-tel="' + dial + '" data-name="' + esc(ag.short) + '" data-shown="' + esc(ag.tel) + '">Call</button>'
            : '<span class="jr-agency__badge" style="background:var(--sand)">Visit</span>') +
    '</div>';
  }

  JuanApp.prototype.viewDir = function () {
    return '<div><h1 style="font-family:var(--font-display);font-size:1.4375rem;margin:0 0 4px">Who do I talk to?</h1>' +
      '<p style="font-size:.875rem;color:var(--ink-soft);margin:0">One tap to call the office that enforces the act.</p></div>' +
      '<div style="display:grid;gap:8px">' + Object.keys(AGENCIES).map(k => agencyRow(AGENCIES[k])).join('') + '</div>' +
      '<p class="jr-fine">' + (VERIFIED_ON
        ? 'Numbers verified against each agency’s own published page on ' + VERIFIED_ON + '.'
        : '<b>Not yet verified.</b> These numbers still need checking against each agency’s own published page before the demo. The verification date will be printed here once that pass is done.') +
      '</p>';
  };

  JuanApp.prototype.viewSaved = function () { return this.renderSaved(); };
  JuanApp.prototype.renderSaved = function () {
    const list = this.state.saved;
    if (!list.length) {
      return '<div class="jr-nomatch">' +
        '<div data-juan=\'{"hold":"card","wave":false}\'></div>' +
        '<h2>No saved cards yet</h2>' +
        '<p>Open any act and tap <b>Save offline</b>. The card is written to this device, so it still opens in a basement emergency room with no signal.</p>' +
        '<button class="jr-btn jr-btn--sun jr-btn--sm" type="button" data-act="nav" data-nav="hub">Browse the rights hub</button>' +
      '</div>';
    }
    return '<div><h1 style="font-family:var(--font-display);font-size:1.4375rem;margin:0 0 4px">Saved cards</h1>' +
      '<p style="font-size:.875rem;color:var(--ink-soft);margin:0">' + list.length + ' card' + (list.length > 1 ? 's' : '') + ' on this device. No account, no sync.</p></div>' +
      list.map(ra => { const a = actByRA(ra); return a ?
        '<button class="jr-result" type="button" data-act="open" data-ra="' + a.ra + '">' +
          '<span class="jr-rank jr-rank--alt">On this device</span>' +
          '<span class="jr-result__ra">RA ' + a.ra + '</span>' +
          '<span class="jr-result__name">' + esc(a.name) + '</span>' +
        '</button>' : ''; }).join('');
  };

  /* re-hydrate any Juan placeholders the screens inject */
  const origRender = JuanApp.prototype.render;
  JuanApp.prototype.render = function () {
    origRender.call(this);
    if (window.Juan) {
      this.body.querySelectorAll('[data-juan]').forEach((el, i) => {
        let o = {}; try { o = JSON.parse(el.getAttribute('data-juan') || '{}'); } catch (e) {}
        el.innerHTML = window.Juan.svg(Object.assign({ id: 'app' + i + Date.now().toString(36) }, o));
      });
    }
  };

  window.JuanApp = JuanApp;

  window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-juan-app]').forEach(el => new JuanApp(el));
  });
})();

