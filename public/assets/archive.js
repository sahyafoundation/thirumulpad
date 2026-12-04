(function () {
  const A = (window.ARCHIVE || []).slice();
  const B = window.ASSET_BASE || '';
  const I = window.I18N, T = I.t;
  const MONTHS = ['january','february','march','april','may','june','july','august','september','october','november','december'];
  const monthNum = m => { if (!m) return 0; const k = m.toLowerCase().slice(0, 3); const i = MONTHS.findIndex(x => x.startsWith(k)); return i + 1; };
  A.forEach(d => {
    d._m = monthNum(d.month);
    d._pub = I.pub(d.pub);
    d._month = I.month(d.month);
    d._text = [d.title, d.pub, d._pub, d.publisher, d.year, d.month, d._month, d.me, I.month(d.me), d.id, d.by].join(' ').toLowerCase();
    d._label = [d._month, d.year].filter(Boolean).join(' ') || (I.month(d.me) || T.undated);
  });
  A.sort((a, b) => a._pub.localeCompare(b._pub) || (a.year || 9999) - (b.year || 9999) || a._m - b._m);

  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const state = { q: '', pub: '', decade: '', scope: 'digitised', view: 'covers' };
  let current = [];

  // mobile menu
  const mb = document.querySelector('.menu-btn'), mm = document.getElementById('mmenu');
  mb && mb.addEventListener('click', () => { const o = mm.dataset.open !== 'true'; mm.dataset.open = o; mb.setAttribute('aria-expanded', o); });

  // stats
  const dig = A.filter(d => d.status === 'digitised');
  const years = A.map(d => d.year).filter(Boolean);
  $('#stats').innerHTML = [
    [A.length, T.issuesScanned], [dig.length, T.coversOnline],
    [A.reduce((s, d) => s + (d.pages || 0), 0).toLocaleString(T.numLocale), T.pagesScanned],
    [A.filter(d => d.drive || d.folder).length, T.readable],
    [new Set(A.map(d => d.pub)).size, T.publications],
    [years.length ? `${Math.min(...years)}–${Math.max(...years)}` : '', T.yearsCovered]
  ].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('');

  // decades
  const decs = [...new Set(years.map(y => Math.floor(y / 10) * 10))].sort();
  $('#decade').innerHTML = `<option value="">${T.allYears}</option>` + decs.map(d => `<option value="${d}">${T.decade(d)}</option>`).join('') + `<option value="none">${T.undated}</option>`;

  function inScope(d) { return state.scope === 'all' || d.status === 'digitised'; }
  function matches(d, ignorePub) {
    if (!inScope(d)) return false;
    if (!ignorePub && state.pub && d.pub !== state.pub) return false;
    if (state.decade === 'none' && d.year) return false;
    if (state.decade && state.decade !== 'none' && (!d.year || Math.floor(d.year / 10) * 10 !== +state.decade)) return false;
    if (state.q) return state.q.split(/\s+/).every(w => d._text.includes(w));
    return true;
  }

  function renderChips() {
    const counts = {};
    A.filter(d => matches(d, true)).forEach(d => counts[d.pub] = (counts[d.pub] || 0) + 1);
    const pubs = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || I.pub(a).localeCompare(I.pub(b)));
    if (state.pub && !counts[state.pub]) pubs.unshift(state.pub);
    const total = Object.values(counts).reduce((s, n) => s + n, 0);
    $('#chips').innerHTML = `<button class="chip" data-pub="" aria-pressed="${!state.pub}">${T.all}<em>${total}</em></button>` +
      pubs.map(p => `<button class="chip" data-pub="${esc(p)}" aria-pressed="${state.pub === p}">${esc(I.pub(p))}<em>${counts[p] || 0}</em></button>`).join('');
  }

  function cardHTML(d, i) {
    const cap = `<div class="cap"><b>${esc(d._pub)}</b><span>${esc(d._label)}${d.pages ? ' · ' + d.pages + ' ' + T.pages : ''}${d.drive ? ' · ' + T.pdf : d.folder ? ' · ' + T.scans : ''}</span></div>`;
    if (d.cover) {
      return `<button class="card" data-i="${i}" aria-label="${esc(d.title)}"><div class="img"><img src="${B}assets/covers/thumbs/${d.cover.id}.jpg" width="${d.cover.w}" height="${d.cover.h}" alt="${esc(T.coverOf(d.title))}" loading="lazy"></div>${cap}</button>`;
    }
    return `<button class="card text" data-i="${i}" aria-label="${esc(d.title)}"><div class="img"><small>${T.coverToCome}</small><b>${esc(d._pub)}</b><span>${esc(d.year || d.me || '')}</span></div>${cap}</button>`;
  }

  function render() {
    current = A.filter(d => matches(d));
    renderChips();
    $('#count').textContent = current.length ? T.count(current.length, state.pub ? I.pub(state.pub) : '', state.scope) : '';
    const res = $('#results');
    if (!current.length) {
      res.innerHTML = `<p class="empty">${T.none}${state.scope === 'digitised' ? T.tryAll : ''}</p>`;
      return;
    }
    if (state.view === 'covers') {
      res.innerHTML = `<div class="grid">${current.map(cardHTML).join('')}</div>`;
    } else {
      const groups = {};
      current.forEach((d, i) => (groups[d._pub] = groups[d._pub] || []).push([d, i]));
      res.innerHTML = '<div class="catalogue">' + Object.keys(groups).sort((a, b) => a.localeCompare(b)).map(p => `
        <div class="cat-group"><h3>${esc(p)} <small>${groups[p].length}</small></h3>
        ${groups[p].map(([d, i]) => `<button class="cat-row" data-i="${i}">
          ${d.cover ? `<span class="thumb"><img src="${B}assets/covers/thumbs/${d.cover.id}.jpg" alt="" loading="lazy"></span>` : `<span class="thumb none">${esc(String(d.year || '').slice(2) || '–')}</span>`}
          <span><b>${esc(d._label)}</b><span>${esc([d.publisher, d.pages ? d.pages + ' ' + T.pagesWord : ''].filter(Boolean).join(' · '))}</span></span>
          <span class="badge ${d.status}">${d.status === 'digitised' ? T.coverOnline : T.listed}</span></button>`).join('')}</div>`).join('') + '</div>';
    }
  }

  // events
  let t;
  $('#q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value.trim().toLowerCase(); render(); }, 150); });
  $('#decade').addEventListener('change', e => { state.decade = e.target.value; render(); });
  document.querySelectorAll('[data-scope]').forEach(b => b.addEventListener('click', () => {
    state.scope = b.dataset.scope;
    document.querySelectorAll('[data-scope]').forEach(x => x.setAttribute('aria-pressed', x === b)); render();
  }));
  document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => {
    state.view = b.dataset.view;
    document.querySelectorAll('[data-view]').forEach(x => x.setAttribute('aria-pressed', x === b)); render();
  }));
  $('#chips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; state.pub = c.dataset.pub; render(); });
  $('#results').addEventListener('click', e => { const c = e.target.closest('[data-i]'); if (c) open(+c.dataset.i); });

  // viewer
  const dlg = $('#viewer'); let idx = -1;
  function open(i) {
    idx = i; const d = current[i]; if (!d) return;
    $('#v-pub').textContent = d._pub;
    $('#v-title').textContent = d._label;
    $('#v-pic').innerHTML = d.cover
      ? `<img src="${B}assets/covers/full/${d.cover.id}.jpg" alt="${esc(T.coverOf(d.title))}">`
      : `<div class="noimg">${T.noImg}</div>`;
    const rows = [
      [T.f.title, d.title], [T.f.publisher, d.publisher], [T.f.date, [d._month, d.year].filter(Boolean).join(' ')],
      [T.f.me, I.month(d.me)], [T.f.pages, d.pages],
      [T.f.scanned, [d.by, d.scanned].filter(Boolean).join(', ')], [T.f.id, d.id]
    ].filter(r => r[1]);
    $('#v-dl').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('');
    $('#v-open').innerHTML = d.drive
      ? `<a class="btn solid" href="${esc(d.drive)}" target="_blank" rel="noopener">${T.readPdf}</a>`
      : d.folder
        ? `<a class="btn solid" href="${esc(d.folder)}" target="_blank" rel="noopener">${T.viewScans}</a>`
        : `<p class="note">${T.pdfSoon}</p>`;
    $('#v-prev').disabled = i <= 0; $('#v-next').disabled = i >= current.length - 1;
    if (!dlg.open) dlg.showModal();
    history.replaceState(null, '', '#' + d.id);
  }
  function close() { dlg.close(); }
  dlg.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
  $('#v-close').addEventListener('click', close);
  $('#v-prev').addEventListener('click', () => open(idx - 1));
  $('#v-next').addEventListener('click', () => open(idx + 1));
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' && idx > 0) open(idx - 1); if (e.key === 'ArrowRight' && idx < current.length - 1) open(idx + 1); });
  let sx = null;
  dlg.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 60) { if (dx < 0 && idx < current.length - 1) open(idx + 1); if (dx > 0 && idx > 0) open(idx - 1); }
  });

  render();

  // deep link: archive.html#TRA-0012
  const h = decodeURIComponent(location.hash.slice(1));
  if (h) {
    const d = A.find(x => x.id === h);
    if (d) { if (d.status !== 'digitised') { state.scope = 'all'; document.querySelectorAll('[data-scope]').forEach(x => x.setAttribute('aria-pressed', x.dataset.scope === 'all')); render(); }
      const i = current.indexOf(d); if (i >= 0) open(i); }
  }
})();
