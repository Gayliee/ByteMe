/* ============================================================
   JUAN RIGHTS — app runtime

   Screens
     open     the title screen, the first thing anyone sees
     home     ask in your own words
     results  what the matcher found
     card     Know Your Shield, the full card for a written act
     hub      the library, five categories
     cat      one category's acts
     brief    a library act that has no full card yet
     dir      who to call
     saved    cards kept on this device

   The whole app sits on one illustrated scene that never moves between
   screens, so changing screens feels like turning over a panel in the
   same place rather than loading a new page.

   Cards are cached to IndexedDB so they open with the signal off.
   ============================================================ */

(function () {
  const { AGENCIES, ACTS, EXAMPLES, VERIFIED_ON, scoreQuery, actByRA } = window.JuanData;
  const { LIB_CATS, LIB_COUNT, libCat, libByRA, libSearch } = window.JuanLibrary;
  const ico = window.JuanIcons;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

  /* The ten written acts predate the library and use the older three-way
     sector split. This is the only place the two vocabularies meet. */
  const SECTOR_TO_CAT = { health: 'health', education: 'education', safety: 'rights' };
  const fullCardsIn = cat => ACTS.filter(a => SECTOR_TO_CAT[a.sector] === cat);
  const hasFullCard = ra => !!actByRA(ra);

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
    this.state = {
      screen: 'open', q: '', results: [], act: null, cat: null, brief: null,
      offline: false, saved: [], back: 'home', libQ: ''
    };
    this.el.classList.add('jr-app');

    this.el.innerHTML =
      /* the scene: one fixed illustrated place behind every screen */
      '<div class="jr-scene" aria-hidden="true">' +
        '<span class="jr-cloud jr-cloud--1"></span>' +
        '<span class="jr-cloud jr-cloud--2"></span>' +
        '<span class="jr-cloud jr-cloud--3"></span>' +
      '</div>' +

      '<div class="jr-top" data-top>' +
        '<img class="jr-top__mark" src="assets/juan-sun.png" alt="" width="34" height="34">' +
        '<img class="jr-top__word" src="assets/juan-wordmark.png" alt="Juan Rights" width="120" height="17">' +
        '<span class="jr-top__spacer"></span>' +
        '<button class="jr-net" type="button" data-act="net" aria-pressed="false">' +
          '<span class="jr-net__dot"></span><span data-net-label>Online</span>' +
        '</button>' +
      '</div>' +

      '<div class="jr-body" data-body></div>' +
      '<div class="jr-toast" role="status" aria-live="polite" data-toast></div>' +

      /* Call confirmation. Written by a teammate and kept as built: it is the
         one thing in here that stops a real government hotline ringing by
         accident. */
      '<div class="jr-confirm" data-confirm hidden>' +
        '<div class="jr-confirm__box" role="alertdialog" aria-modal="true" aria-labelledby="jr-confirm-title" aria-describedby="jr-confirm-text">' +
          '<span class="jr-confirm__ic" aria-hidden="true">' + ico.warn + '</span>' +
          '<h2 id="jr-confirm-title" data-confirm-title></h2>' +
          '<p id="jr-confirm-text">This dials a real government hotline. Only call if you actually need help. Prank or test calls to emergency lines can be penalized.</p>' +
          '<div class="jr-confirm__row">' +
            '<button class="jr-btn jr-btn--ghost jr-btn--sm" type="button" data-act="call-cancel">Cancel</button>' +
            '<button class="jr-btn jr-btn--sm" type="button" data-act="call-go">Call</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<nav class="jr-nav" aria-label="Main" data-nav-bar>' +
        navBtn('home', 'Ask', ico.navHome) + navBtn('hub', 'Laws', ico.navBook) +
        navBtn('saved', 'Saved', ico.navSaved) + navBtn('dir', 'Contacts', ico.navPhone) +
      '</nav>';

    this.body = this.el.querySelector('[data-body]');
    this.toastEl = this.el.querySelector('[data-toast]');
    this.el.addEventListener('click', this.onClick.bind(this));
    this.el.addEventListener('input', e => {
      if (e.target.matches('[data-q]')) this.state.q = e.target.value;
      if (e.target.matches('[data-libq]')) { this.state.libQ = e.target.value; this.renderLibResults(); }
    });
    this.el.addEventListener('keydown', e => { if (e.key === 'Escape') this.closeCall(); });
    this.el.querySelector('[data-confirm]').addEventListener('click', e => {
      if (e.target === e.currentTarget) this.closeCall();
    });
    this.el.addEventListener('keydown', e => {
      if (e.target.matches('[data-q]') && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) this.search();
    });

    this.refreshSaved().then(() => this.render());
  }

  function navBtn(id, label, icon) {
    return '<button type="button" data-act="nav" data-nav="' + id + '">' +
      '<span class="jr-nav__ic">' + icon + '</span><span class="jr-nav__lb">' + label + '</span></button>';
  }

  JuanApp.prototype.refreshSaved = async function () {
    const all = await DB.all();
    this.state.saved = (all || []).map(r => r.ra);
  };

  JuanApp.prototype.toast = function (msg) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('is-on');
    clearTimeout(this._t);
    this._t = setTimeout(() => this.toastEl.classList.remove('is-on'), 3400);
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

  /* ---------------- events ---------------- */

  JuanApp.prototype.onClick = async function (e) {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const a = t.dataset.act;

    if (a === 'enter') this.go('home');
    else if (a === 'net') {
      this.state.offline = !this.state.offline;
      this.toast(this.state.offline
        ? 'Offline. Matching and saved cards still work, only the rewriting step is skipped.'
        : 'Back online.');
      this.render();
    }
    else if (a === 'nav') this.go(t.dataset.nav);
    else if (a === 'call') this.askCall(t);
    else if (a === 'call-cancel') this.closeCall();
    else if (a === 'call-go') {
      const tel = this.pendingTel;
      this.closeCall();
      if (tel) window.location.href = 'tel:' + tel;
    }
    else if (a === 'search') this.search();
    else if (a === 'example') this.search(t.dataset.text);
    else if (a === 'cat') this.go('cat', { cat: libCat(t.dataset.cat) });
    else if (a === 'open') this.go('card', { act: actByRA(t.dataset.ra) });
    else if (a === 'brief') {
      const ra = t.dataset.ra;
      if (hasFullCard(ra)) this.go('card', { act: actByRA(ra) });
      else this.go('brief', { brief: libByRA(ra) });
    }
    else if (a === 'home') this.go('home', { q: '', results: [] });
    else if (a === 'back') this.go(this.state.back === 'card' ? 'home' : this.state.back);
    else if (a === 'save') {
      const ra = t.dataset.ra, act = actByRA(ra);
      if (this.state.saved.includes(ra)) { await DB.del(ra); this.toast('Removed from your saved cards.'); }
      else {
        await DB.put({ ra: act.ra, name: act.name, protects: act.protects, notCovered: act.notCovered,
                       say: act.say, agencies: act.agencies, sectionRef: act.sectionRef, url: act.url });
        this.toast('Saved to this device. It opens with no signal.');
      }
      await this.refreshSaved();
      this.render();
    }
    else if (a === 'copy') {
      const act = actByRA(t.dataset.ra) || this.state.act;
      try {
        await navigator.clipboard.writeText(cardText(act));
        this.toast('Card copied. Paste it into a message to whoever needs it.');
      } catch (err) {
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
    const title = this.el.querySelector('[data-top]');
    const nav = this.el.querySelector('[data-nav-bar]');
    const opening = s.screen === 'open';

    this.el.classList.toggle('is-opening', opening);
    title.hidden = opening;
    nav.hidden = opening;

    const net = this.el.querySelector('.jr-net');
    net.classList.toggle('is-offline', s.offline);
    net.setAttribute('aria-pressed', String(s.offline));
    net.querySelector('[data-net-label]').textContent = s.offline ? 'Offline' : 'Online';

    nav.querySelectorAll('button').forEach(b => {
      const n = b.dataset.nav;
      const on = n === s.screen ||
                 (n === 'hub'  && (s.screen === 'cat' || s.screen === 'card' || s.screen === 'brief')) ||
                 (n === 'home' && s.screen === 'results');
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });

    const views = {
      open: this.viewOpen, home: this.viewHome, results: this.viewResults, card: this.viewCard,
      hub: this.viewHub, cat: this.viewCat, brief: this.viewBrief, dir: this.viewDir, saved: this.viewSaved
    };

    this.body.innerHTML = '<div class="jr-screen' + (opening ? ' jr-screen--open' : '') + '">' +
      views[s.screen].call(this) + '</div>';

    /* One entrance per navigation, and it is the screen that moves, not
       every element on it. Children only stagger where the screen is a
       list, and the stagger is capped so the last row never waits. */
    const screen = this.body.firstChild;
    screen.classList.add('is-in');
    screen.querySelectorAll('[data-stagger] > *').forEach((el, i) => {
      el.style.setProperty('--i', Math.min(i, 7));
    });

    window.Juan && window.Juan.hydrate && window.Juan.hydrate(this.body);
  };

  /* ---------------- the title screen ---------------- */

  JuanApp.prototype.viewOpen = function () {
    return '' +
      '<div class="jr-open">' +
        '<div class="jr-open__head">' +
          '<img class="jr-open__word" src="assets/juan-wordmark.png" alt="Juan Rights" width="300" height="43">' +
          '<p class="jr-ribbon">Your rights, in your words,<br><b>right when you need them.</b></p>' +
        '</div>' +

        '<div class="jr-open__stage">' +
          sunRays() +
          '<div class="jr-open__juan" data-juan=\'{"hold":"card","wave":true,"id":"open"}\'></div>' +
        '</div>' +

        '<div class="jr-open__foot">' +
          '<p class="jr-open__cry">Know your rights,<br><span>wherever you are.</span></p>' +
          '<button class="jr-btn jr-btn--lg jr-btn--sun" type="button" data-act="enter">Use Juan Rights</button>' +
          '<p class="jr-open__fine">' + LIB_COUNT + ' Republic Acts, offline-ready. Not legal advice.</p>' +
          '<img class="jr-open__by" src="assets/byteme.webp" alt="Byte Me" width="122" height="38">' +
        '</div>' +
      '</div>';
  };

  /* The Philippine sun from the poster, drawn rather than shipped as an
     image so it can turn behind Juan without a second file. Eight long
     rays and eight short ones at 22.5 degrees off them, which is what
     makes it read as the sun on the flag and not as scattered arrows. */
  function sunRays() {
    const ray = (len, w) =>
      '<path d="M100 100 L' + (100 - w) + ' ' + (100 - len) + ' L100 ' + (100 - len - 7) +
      ' L' + (100 + w) + ' ' + (100 - len) + ' Z"/>';
    let out = '';
    for (let i = 0; i < 8; i++) out += '<g transform="rotate(' + (i * 45) + ' 100 100)">' + ray(76, 11) + '</g>';
    for (let i = 0; i < 8; i++) out += '<g transform="rotate(' + (i * 45 + 22.5) + ' 100 100)">' + ray(54, 8) + '</g>';
    return '<svg class="jr-rays" viewBox="0 0 200 200" aria-hidden="true" fill="#FFC629">' + out + '</svg>';
  }

  /* ---------------- ask ---------------- */

  JuanApp.prototype.viewHome = function () {
    return '' +
      '<div class="jr-hello">' +
        '<div class="jr-hello__av" aria-hidden="true"></div>' +
        '<div><h1>Kumusta!</h1><p>Ano ang nangyari ngayon?</p></div>' +
      '</div>' +

      '<div class="jr-panel jr-ask">' +
        '<label for="jr-q">Tell me what happened</label>' +
        '<textarea id="jr-q" data-q rows="3" placeholder="Hal. pinapabayad muna kami bago tingnan ang pasyente">' + esc(this.state.q) + '</textarea>' +
        '<button class="jr-btn jr-btn--sun" type="button" data-act="search">' + ico.search + 'Find the law</button>' +
        '<p class="jr-fine jr-fine--tight">Tagalog, Taglish or English. Nothing you type leaves this phone.</p>' +
      '</div>' +

      '<section class="jr-sec">' +
        '<h2 class="jr-h2">' + ico.spark + 'Try one of these</h2>' +
        '<div class="jr-examples" data-stagger>' +
          EXAMPLES.slice(0, 4).map(x =>
            '<button class="jr-example" type="button" data-act="example" data-text="' + esc(x.text) + '">' +
              esc(x.text) + '</button>').join('') +
        '</div>' +
      '</section>' +

      '<section class="jr-sec">' +
        '<h2 class="jr-h2">' + ico.navBook + 'Or browse by topic</h2>' +
        this.catTiles(true) +
      '</section>';
  };

  JuanApp.prototype.catTiles = function (compact) {
    return '<div class="jr-tiles' + (compact ? ' jr-tiles--2' : '') + '" data-stagger>' + LIB_CATS.map(c => {
      const full = fullCardsIn(c.id).length;
      return '<button class="jr-tile" data-hue="' + c.hue + '" type="button" data-act="cat" data-cat="' + c.id + '">' +
        '<span class="jr-tile__ic">' + ico[c.icon] + '</span>' +
        '<span class="jr-tile__name">' + esc(c.name) + '</span>' +
        '<span class="jr-tile__meta">' + c.acts.length + ' laws' + (full ? ', ' + full + ' with cards' : '') + '</span>' +
      '</button>';
    }).join('') + '</div>';
  };

  /* ---------------- results ---------------- */

  JuanApp.prototype.viewResults = function () {
    const s = this.state;
    const head =
      backBtn('New search', 'home') +
      '<p class="jr-said">You said<b>' + esc(s.q) + '</b></p>';

    if (!s.results.length) {
      return head +
        '<div class="jr-panel jr-blank">' +
          '<span class="jr-blank__ic" aria-hidden="true">' + ico.empty + '</span>' +
          '<h2>No match yet</h2>' +
          '<p>Only ten acts have a full card so far. Try naming the place and the problem, like “ospital, ayaw gamutin” or “school, binu-bully”.</p>' +
          '<button class="jr-btn jr-btn--ghost" type="button" data-act="nav" data-nav="hub">' + ico.navBook + 'Browse all ' + LIB_COUNT + ' laws</button>' +
        '</div>';
    }

    const labels = ['Closest match', 'Also possible', 'Also possible'];
    return head + '<div class="jr-results" data-stagger>' + s.results.map((r, i) => {
      const cat = libCat(SECTOR_TO_CAT[r.act.sector]);
      return '<button class="jr-result" type="button" data-act="open" data-ra="' + r.act.ra + '"' +
        (i === 0 ? ' data-top-match' : '') + '>' +
        '<span class="jr-result__rank" data-hue="' + (cat ? cat.hue : 'sky') + '">' + esc(labels[i] || 'Also possible') + '</span>' +
        '<span class="jr-result__ra">RA ' + esc(r.act.ra) + '</span>' +
        '<span class="jr-result__name">' + esc(r.act.name) + '</span>' +
        '<span class="jr-result__why">matched on ' + esc(r.hits.slice(0, 3).join(', ')) + '</span>' +
      '</button>';
    }).join('') + '</div>' +
    '<p class="jr-fine">Matching happens on this phone, by keyword. It narrows the law down, it does not decide your case.</p>';
  };

  /* ---------------- the library ---------------- */

  JuanApp.prototype.viewHub = function () {
    return '' +
      '<div class="jr-head">' +
        '<h1>The law library</h1>' +
        '<p>' + LIB_COUNT + ' Republic Acts across five topics.</p>' +
      '</div>' +
      '<div class="jr-panel jr-find">' +
        '<label for="jr-lib">Search the library</label>' +
        '<div class="jr-find__row">' + ico.search +
          '<input id="jr-lib" data-libq type="search" autocomplete="off" placeholder="Act number, or a word in the title" value="' + esc(this.state.libQ) + '">' +
        '</div>' +
        '<div data-lib-results></div>' +
      '</div>' +
      this.catTiles(false) +
      '<button class="jr-btn jr-btn--ghost" type="button" data-act="nav" data-nav="dir">' + ico.phone + 'Who do I talk to?</button>';
  };

  /* Library search redraws only its own results, so typing never rebuilds
     the screen under the keyboard. */
  JuanApp.prototype.renderLibResults = function () {
    const box = this.el.querySelector('[data-lib-results]');
    if (!box) return;
    const q = this.state.libQ.trim();
    if (q.length < 2) { box.innerHTML = ''; return; }
    const hits = libSearch(q);
    box.innerHTML = hits.length
      ? '<div class="jr-rows jr-rows--flush">' + hits.map(actRow).join('') + '</div>'
      : '<p class="jr-fine jr-fine--tight">Nothing matches “' + esc(q) + '”.</p>';
  };

  JuanApp.prototype.viewCat = function () {
    const c = this.state.cat;
    if (!c) return this.viewHub();
    return '' +
      backBtn('Library', 'hub') +
      '<div class="jr-cathead" data-hue="' + c.hue + '">' +
        '<span class="jr-cathead__ic">' + ico[c.icon] + '</span>' +
        '<div><h1>' + esc(c.name) + '</h1><p>' + esc(c.tl) + '</p></div>' +
      '</div>' +
      '<p class="jr-lede">' + esc(c.blurb) + '</p>' +
      '<div class="jr-rows" data-stagger>' + c.acts.map(actRow).join('') + '</div>';
  };

  /* One row shape for every act in the library, anywhere it appears. */
  function actRow(a) {
    const full = hasFullCard(a.ra);
    return '<button class="jr-row' + (full ? ' is-full' : '') + '" type="button" data-act="brief" data-ra="' + a.ra + '">' +
      '<span class="jr-row__ra">' + esc(a.ra) + '</span>' +
      '<span class="jr-row__main">' +
        '<b>' + esc(a.title) + '</b>' +
        '<span class="jr-row__sub">' + a.year + (full ? ' · full card' : '') + '</span>' +
      '</span>' +
      '<span class="jr-row__go">' + ico.chev + '</span>' +
    '</button>';
  }

  JuanApp.prototype.viewBrief = function () {
    const b = this.state.brief;
    if (!b) return this.viewHub();
    const c = libCat(b.cat);
    return '' +
      backBtn(c ? c.name : 'Library', 'cat') +
      '<article class="jr-panel jr-brief" data-hue="' + (c ? c.hue : 'sky') + '">' +
        '<p class="jr-brief__ra">RA ' + esc(b.ra) + '</p>' +
        '<h1>' + esc(b.title) + '</h1>' +
        '<p class="jr-brief__year">Enacted ' + b.year + '</p>' +
        '<p class="jr-brief__does">' + esc(b.does) + '</p>' +
      '</article>' +
      '<div class="jr-panel jr-pending">' +
        '<h2 class="jr-h2">' + ico.scroll + 'No full card yet</h2>' +
        '<p>This act has a summary, not a Know Your Shield card. The cards carry the exact lines you can say out loud and the limits of the act, and they are written one at a time against the official text.</p>' +
        '<a class="jr-btn jr-btn--ghost" href="https://lawphil.net/" target="_blank" rel="noopener">' + ico.link + 'Find it on LawPhil</a>' +
      '</div>';
  };

  /* ---------------- the Know Your Shield card ---------------- */

  JuanApp.prototype.viewCard = function () {
    const a = this.state.act || ACTS[1];
    const saved = this.state.saved.includes(a.ra);
    return '' +
      backBtn('Back', null) +
      shieldCard(a, this.state.offline) +
      '<div class="jr-cardbtns">' +
        '<button class="jr-btn jr-btn--sm ' + (saved ? 'jr-btn--ghost' : 'jr-btn--sun') + '" type="button" data-act="save" data-ra="' + a.ra + '">' +
          ico.save + (saved ? 'Saved' : 'Save offline') + '</button>' +
        '<button class="jr-btn jr-btn--sm jr-btn--ghost" type="button" data-act="copy" data-ra="' + a.ra + '">' +
          ico.copy + 'Copy card</button>' +
      '</div>' +
      '<section class="jr-sec">' +
        '<h2 class="jr-h2">' + ico.phone + 'Who do I talk to?</h2>' +
        '<div class="jr-rows jr-rows--flush">' + a.agencies.map(k => agencyRow(AGENCIES[k])).join('') + '</div>' +
      '</section>' +
      '<p class="jr-fine"><b>Not legal advice.</b> Juan Rights tells you what the statute says and points you to the office that enforces it. It does not predict outcomes and does not tell anyone to refuse payment or leave a hospital. For your specific case, consult PAO or a licensed lawyer.</p>';
  };

  function shieldCard(a, offline) {
    const c = libCat(SECTOR_TO_CAT[a.sector]);
    return '<article class="jr-shield" data-hue="' + (c ? c.hue : 'sky') + '">' +
      '<header class="jr-shield__head">' +
        '<span class="jr-shield__badge">' + ico.rights + 'Know your shield</span>' +
        '<p class="jr-shield__ra">RA ' + esc(a.ra) + '</p>' +
        '<h1>' + esc(a.name) + '</h1>' +
        '<p class="jr-shield__tl">' + esc(a.tl) + ' · ' + a.year + '</p>' +
      '</header>' +
      '<div class="jr-shield__body">' +
        '<div class="jr-block">' +
          '<h2>' + ico.rights + 'What it protects</h2>' +
          '<p>' + esc(a.protects) + '</p>' +
        '</div>' +
        '<div class="jr-block jr-block--say">' +
          '<h2>' + ico.quote + 'What you can say</h2>' +
          '<ul>' + a.say.map(l => '<li>' + esc(l) + '</li>').join('') + '</ul>' +
        '</div>' +
        '<div class="jr-block jr-block--not">' +
          '<h2>' + ico.block + 'What it does not cover</h2>' +
          '<p>' + esc(a.notCovered) + '</p>' +
        '</div>' +
        '<div class="jr-block jr-block--quote">' +
          '<h2>' + ico.scroll + 'Operative provision, ' + esc(a.sectionRef) + '</h2>' +
          (a.provision
            ? '<p class="jr-quoted">“' + esc(a.provision) + '”</p>'
            : '<p>Pending our two-person legal read. We quote a provision only after both of us have checked it against the official text, so nothing invented ever appears here.</p>') +
          '<a href="' + a.url + '" target="_blank" rel="noopener">' + ico.link + 'Read RA ' + esc(a.ra) + ' on LawPhil</a>' +
        '</div>' +
      '</div>' +
      '<footer class="jr-shield__foot">' +
        '<span>' + (offline ? 'Opened from this device' : 'Save it and it opens offline') + '</span>' +
        '<span>Legal read pending</span>' +
      '</footer>' +
    '</article>';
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

  /* ---------------- contacts ---------------- */

  function agencyRow(ag) {
    const dial = /^[\d()\s+-]+$/.test(ag.tel) ? ag.tel.replace(/[^\d+]/g, '') : '';
    return '<div class="jr-agency">' +
      '<span class="jr-agency__badge">' + esc(ag.code) + '</span>' +
      '<span class="jr-agency__main"><b>' + esc(ag.short) + '</b>' +
        '<span>' + esc(ag.name) + '</span>' +
        '<span class="jr-agency__tel">' + esc(ag.tel) + '</span></span>' +
      (dial
        ? '<button class="jr-agency__call" type="button" data-act="call" data-tel="' + dial +
          '" data-name="' + esc(ag.short) + '" data-shown="' + esc(ag.tel) + '">' + ico.phone + '<span>Call</span></button>'
        : '<span class="jr-agency__visit">Visit</span>') +
    '</div>';
  }

  JuanApp.prototype.viewDir = function () {
    return '' +
      '<div class="jr-head"><h1>Who do I talk to?</h1><p>The office that enforces each act.</p></div>' +
      '<div class="jr-rows jr-rows--flush" data-stagger>' +
        Object.keys(AGENCIES).map(k => agencyRow(AGENCIES[k])).join('') +
      '</div>' +
      '<p class="jr-fine">' + (VERIFIED_ON
        ? 'Numbers verified against each agency’s own published page on ' + VERIFIED_ON + '.'
        : '<b>Not yet verified.</b> These numbers still need checking against each agency’s own published page. The date of that check will appear here once it is done.') +
      '</p>';
  };

  /* ---------------- saved ---------------- */

  JuanApp.prototype.viewSaved = function () {
    const s = this.state;
    const head = '<div class="jr-head"><h1>Saved cards</h1><p>' +
      (s.saved.length
        ? s.saved.length + ' on this device. No account, no sync.'
        : 'Nothing saved yet.') + '</p></div>';

    if (!s.saved.length) {
      return head +
        '<div class="jr-panel jr-blank">' +
          '<span class="jr-blank__ic" aria-hidden="true">' + ico.empty + '</span>' +
          '<h2>Save a card before you need it</h2>' +
          '<p>A saved card opens with no signal, which is the point. Open any law with a full card and tap Save offline.</p>' +
          '<button class="jr-btn jr-btn--sun" type="button" data-act="nav" data-nav="hub">' + ico.navBook + 'Open the library</button>' +
        '</div>';
    }

    return head + '<div class="jr-rows" data-stagger>' + s.saved.map(ra => {
      const a = actByRA(ra);
      if (!a) return '';
      const c = libCat(SECTOR_TO_CAT[a.sector]);
      return '<button class="jr-row is-full" data-hue="' + (c ? c.hue : 'sky') + '" type="button" data-act="open" data-ra="' + a.ra + '">' +
        '<span class="jr-row__ra">' + esc(a.ra) + '</span>' +
        '<span class="jr-row__main"><b>' + esc(a.name) + '</b>' +
          '<span class="jr-row__sub">Ready offline</span></span>' +
        '<span class="jr-row__go">' + ico.chev + '</span>' +
      '</button>';
    }).join('') + '</div>';
  };

  /* ---------------- shared bits ---------------- */

  function backBtn(label, to) {
    return '<button class="jr-back" type="button" data-act="' + (to ? 'nav' : 'back') + '"' +
      (to ? ' data-nav="' + to + '"' : '') + '>' + ico.back + esc(label) + '</button>';
  }

  /* ---------------- boot ---------------- */

  window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-juan-app]').forEach(el => new JuanApp(el));
  });
})();
