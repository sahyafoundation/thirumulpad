(function () {
  const A = window.ARCHIVE || [];
  const B = window.ASSET_BASE || '';
  const I = window.I18N, T = I.t;
  const withCover = A.filter(d => d.cover);

  // mobile menu
  const btn = document.querySelector('.menu-btn'), menu = document.getElementById('mmenu');
  if (btn && menu) {
    btn.addEventListener('click', () => {
      const open = menu.dataset.open !== 'true';
      menu.dataset.open = open; btn.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.dataset.open = 'false'; btn.setAttribute('aria-expanded', 'false'); } });
  }

  // works tabs
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', x === t));
    document.querySelectorAll('#works-list li').forEach(li => { li.hidden = li.dataset.cat !== t.dataset.cat; });
  }));

  // spread covers so the same publication does not sit side by side
  function spread(list) {
    const groups = {};
    list.forEach(d => (groups[d.pub] = groups[d.pub] || []).push(d));
    const keys = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);
    const out = [];
    while (out.length < list.length) keys.forEach(k => { if (groups[k].length) out.push(groups[k].shift()); });
    return out;
  }
  const mixed = spread(withCover.slice());
  const label = d => [I.pub(d.pub), I.month(d.month), d.year].filter(Boolean).join(' ');

  // ribbon (duplicated for a seamless loop)
  const ribbon = document.getElementById('ribbon');
  if (ribbon && mixed.length) {
    const html = mixed.map(d => `<a href="archive.html#${d.id}" title="${label(d)}"><img src="${B}assets/covers/thumbs/${d.cover.id}.jpg" alt="${T.cover}: ${label(d)}" width="${d.cover.w}" height="${d.cover.h}" loading="lazy"></a>`).join('');
    ribbon.innerHTML = html + html.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ');
  }

  // collage
  const collage = document.getElementById('collage');
  if (collage) {
    collage.innerHTML = mixed.slice(0, 12).map(d =>
      `<a href="archive.html#${d.id}" title="${label(d)}"><img src="${B}assets/covers/thumbs/${d.cover.id}.jpg" alt="${T.cover}: ${label(d)}" loading="lazy"></a>`).join('');
  }

  // teaser stats
  const st = document.getElementById('teaser-stats');
  if (st && A.length) {
    const pubs = new Set(A.map(d => d.pub)).size;
    const pages = A.reduce((s, d) => s + (d.pages || 0), 0);
    st.innerHTML = `<div><b>${A.length}</b><span>${T.issuesScanned}</span></div><div><b>${A.filter(d => d.drive || d.folder).length}</b><span>${T.readable}</span></div><div><b>${pages.toLocaleString(T.numLocale)}</b><span>${T.pagesScanned}</span></div><div><b>${pubs}</b><span>${T.publications}</span></div>`;
  }
})();
