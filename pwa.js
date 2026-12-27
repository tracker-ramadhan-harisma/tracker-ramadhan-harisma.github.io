// Aplikasi Tracker Ramadhan HARISMA: menu per tampilan, menu bawah di HP, pasang aplikasi (PWA)
(() => {
  if (window !== top) return; // dimuat di dalam halaman lain (pengambil tugas): tidak perlu menu
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const isK = /kegiatan\.html$/.test(location.pathname);
  const PG = isK ? 'k' : 'i';
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} } };
  const loggedIn = () => { try { return !!localStorage.getItem('harisma_kode'); } catch (_) { return false; } };

  // menu utama dan sub-menu
  const M = [
    ['beranda', '🏠', 'Beranda', [['beranda', 'i', 'Ringkasan']]],
    ['keuangan', '💰', 'Keuangan', [['keuangan', 'i', '💵 Pemasukan & pengeluaran'], ['tpoc', 'i', '🪙 TPOC'], ['donatur', 'i', '🤝 Donatur']]],
    ['sekretaris', '✉️', 'Sekretaris', [['pengumuman', 'i', '📢 Pengumuman rapat'], ['rapat', 'i', '🗓️ Timeline rapat'], ['notulen', 'i', '📝 Notulensi'], ['panitia', 'i', '👥 Susunan panitia'], ['surat', 'k', '✉️ Surat'], ['lpj', 'k', '📘 LPJ']]],
    ['kegiatan', '📋', 'Kegiatan', [['kegiatan', 'i', '✅ Checklist progres'], ['pelaksanaan', 'k', '🕒 Pelaksanaan kegiatan'], ['jadwal', 'i', '👥 Jadwal petugas']]],
    ['tugas', '✅', 'Tugas saya', [['tugas', 'i', 'Tugas saya']]]
  ];
  const url = (id, p) => p === 'i' ? (id === 'beranda' ? './' : './#' + id) : 'kegiatan.html#' + id;
  const find = id => { for (const m of M) for (const t of m[3]) if (t[0] === id) return [m, t]; return null; };
  const HERE = M.flatMap(m => m[3]).filter(t => t[1] === PG).map(t => t[0]);
  const DEF = isK ? 'pelaksanaan' : 'beranda';

  const st = document.createElement('style');
  st.textContent = 'nav .pg{display:none!important}nav .subnav .w>*:not(.mm){display:none!important}nav .mm{display:flex;gap:4px;flex-wrap:wrap}nav .mm a{position:relative;color:#cfdcc8;text-decoration:none;padding:8px 14px;border-radius:10px;font:600 14px Poppins,sans-serif}nav .mm a:hover{color:#fff}nav .mm a[aria-current=page]{background:#ffffff1a;color:#d4a537}nav .mm .bb{margin-left:6px;display:inline-block;min-width:18px;height:18px;border-radius:9px;background:#d4a537;color:#123220;font:700 11px/18px Poppins,sans-serif;text-align:center;padding:0 4px}'
    + '#vtabs{display:flex;gap:8px;flex-wrap:wrap;padding-top:20px}#vtabs[hidden]{display:none}#vtabs a{display:inline-flex;align-items:center;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:7px 15px;min-height:40px;text-decoration:none;font:600 14px Poppins,sans-serif}#vtabs a:hover{border-color:var(--gold)}#vtabs a[aria-current=page]{background:var(--g);border-color:var(--g);color:#fff}'
    + '.vh{display:none!important}body.app section .sh{pointer-events:none}body.app section .sh .cv{display:none}body.app .sall{display:none!important}#pelaksanaan #tugas{display:none!important}body.app section{min-height:50vh;padding-top:24px}body.app section:not(#notulen){background:none!important}'
    + '.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}.tile{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;align-items:start;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;color:var(--ink);text-decoration:none}.tile:hover{border-color:var(--gold)}.tile i{font-style:normal;font-size:24px;grid-row:span 2;line-height:1.2}.tile b{font-size:16px}.tile span{font-size:13.5px;color:var(--mut);line-height:1.45}#beranda h2{font-size:clamp(20px,2.6vw,26px);margin:0 0 12px}'
    + '#tgOut p{margin:0 0 10px}#tgK{margin-top:14px}'
    + '#pwaBtn{flex:none;border:1px solid var(--gold);background:none;color:var(--gold);border-radius:99px;padding:5px 12px;font:600 13px Poppins,sans-serif;cursor:pointer;min-height:34px}#pwaBtn:hover{background:var(--gold);color:#1d2a20}#pwaTip{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;background:#fff;color:#1d2a20;border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px #0006;width:min(420px,92vw);font:14px/1.5 Poppins,sans-serif}#pwaTip b{display:block;margin-bottom:4px}#pwaTip button{margin-top:10px;border:0;background:#123220;color:#fff;border-radius:99px;padding:7px 16px;font:600 13px Poppins,sans-serif;cursor:pointer}'
    + '#bnav{display:none}@media(max-width:760px){nav .subnav{display:none!important}#vtabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-top:14px;padding-bottom:2px}#vtabs::-webkit-scrollbar{display:none}#vtabs a{flex:none;font-size:13px;padding:6px 12px;min-height:38px}body.app section{padding-top:18px}#pwaBtn{order:2}#bnav{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;top:auto;z-index:45;background:#123220;border-top:1px solid #ffffff22;padding:4px 4px calc(4px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px #0003}#bnav a{position:relative;display:grid;justify-items:center;align-content:center;gap:1px;padding:4px 2px;border-radius:12px;color:#cfdcc8;text-decoration:none;font:500 11px Poppins,sans-serif;min-height:50px}#bnav a .bi{font-size:19px;line-height:1.15}#bnav a[aria-current=page]{color:#d4a537;background:#ffffff14}#bnav .bb{position:absolute;top:2px;left:calc(50% + 6px);min-width:18px;height:18px;border-radius:9px;background:#d4a537;color:#123220;font:700 11px/18px Poppins,sans-serif;text-align:center;padding:0 4px}body{padding-bottom:calc(66px + env(safe-area-inset-bottom))}#pwaTip,#toast{bottom:78px!important}}@media print{#bnav,#vtabs{display:none!important}}';
  document.head.appendChild(st);
  document.body.classList.add('app');

  // menu utama: baris atas di laptop, menu bawah di HP
  const mainLinks = cls => M.map(m => `<a href="${url(m[3][0][0], m[3][0][1])}" data-m="${m[0]}">${cls ? `<span class="bi" aria-hidden="true">${m[1]}</span><span>${m[0] === 'tugas' ? 'Tugas' : m[2]}</span>` : esc(m[2])}${m[0] === 'tugas' ? '<b class="bb" hidden></b>' : ''}</a>`).join('');
  const sw = document.querySelector('nav .subnav .w');
  if (sw) { const mm = document.createElement('div'); mm.className = 'mm'; mm.setAttribute('role', 'navigation'); mm.setAttribute('aria-label', 'Menu utama'); mm.innerHTML = mainLinks(false); sw.appendChild(mm); }
  const bn = document.createElement('div');
  bn.id = 'bnav'; bn.setAttribute('role', 'navigation'); bn.setAttribute('aria-label', 'Menu aplikasi');
  bn.innerHTML = mainLinks(true);
  document.body.appendChild(bn);

  // bagian yang diatur per tampilan
  const secs = HERE.map(id => $(id)).filter(Boolean);
  const hero = isK ? [] : [document.querySelector('header.hero'), (document.querySelector('.figs') || {}).parentElement].filter(Boolean);
  const first = hero[0] || secs.slice().sort((a, b) => a.compareDocumentPosition(b) & 2 ? 1 : -1)[0];
  const vt = document.createElement('div'); vt.id = 'vtabs'; vt.className = 'w'; vt.setAttribute('role', 'navigation'); vt.setAttribute('aria-label', 'Sub-menu');
  if (first) first.parentNode.insertBefore(vt, first);

  // Beranda: kotak ringkasan
  let tiles = null;
  if (!isK) {
    const fig = (document.querySelector('.figs') || {}).parentElement;
    const b = document.createElement('section'); b.id = 'beranda';
    b.innerHTML = '<div class="w"><h2>Ringkasan</h2><div class="tiles" id="tiles"></div></div>';
    (fig || first).after(b); secs.unshift(b); tiles = b.querySelector('#tiles');
    // bagian Tugas saat belum masuk
    const tg = $('tugas');
    if (tg) {
      const box = tg.querySelector('.w');
      const k = document.createElement('div'); k.className = 'tg'; k.id = 'tgK'; k.hidden = true; box.appendChild(k);
      const o = document.createElement('section'); o.id = 'tgOut'; o.className = 'vh';
      o.innerHTML = '<div class="w"><div class="tg"><h3>✅ Tugas saya</h3><p>Masuk dengan kode panitia untuk melihat tugas sesuai peranmu.</p><button type="button" class="btn">Masuk panitia</button></div></div>';
      tg.after(o); o.querySelector('button').onclick = openLogin;
    }
  }
  function openLogin() { const lb = $('loginBtn'); if (lb) { lb.click(); scrollTo(0, 0); const k = $('kode'); k && setTimeout(() => k.focus(), 50); } }
  const ssT = id => { const e = $(id + '-ss'); return e ? e.textContent.trim() : ''; };
  function renderTiles() {
    if (!tiles) return;
    const n = count();
    const T = [
      ['./#tugas', '✅', 'Tugas saya', loggedIn() ? (n ? `${n} hal perlu dikerjakan` : 'Tidak ada yang mendesak') : 'Masuk dengan kode panitia untuk melihat tugasmu'],
      ['./#pengumuman', '📢', 'Rapat berikutnya', ssT('pengumuman')],
      ['./#keuangan', '💰', 'Keuangan', ssT('keuangan')],
      ['./#donatur', '🤝', 'Donatur', ssT('donatur')],
      ['./#kegiatan', '📋', 'Progres kegiatan', ssT('kegiatan')],
      ['kegiatan.html#surat', '✉️', 'Surat dan LPJ', 'Buat surat undangan, permohonan, dan laporan pertanggungjawaban']
    ];
    tiles.innerHTML = T.map(([h, i, t, s]) => `<a class="tile" href="${h}"><i aria-hidden="true">${i}</i><b>${esc(t)}</b><span>${esc(s || '–')}</span></a>`).join('');
  }

  // tampilkan satu bagian
  let cur = null;
  function apply(id, scroll) {
    if (!HERE.includes(id)) id = DEF;
    const f = find(id), m = f[0];
    cur = id;
    document.body.dataset.view = m[0];
    for (const s of secs) { const on = s.id === id || (id === 'tugas' && s.id === 'tgOut'); s.classList.toggle('vh', !on); if (on) s.classList.remove('sc'); }
    for (const h of hero) h.classList.toggle('vh', id !== 'beranda');
    vt.hidden = m[3].length < 2;
    vt.innerHTML = m[3].map(t => `<a href="${url(t[0], t[1])}"${t[0] === id ? ' aria-current="page"' : ''}>${esc(t[2])}</a>`).join('');
    document.querySelectorAll('a[data-m]').forEach(a => { if (a.dataset.m === m[0]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (id === 'beranda') renderTiles();
    tugasOut();
    if (id === 'tugas') renderK();
    if (scroll !== false) requestAnimationFrame(() => scrollTo(0, 0));
  }
  const fromHash = () => { const h = decodeURIComponent(location.hash.slice(1)); return HERE.includes(h) ? h : DEF; };
  window.appGo = id => {
    const f = find(id); if (!f) return;
    if (f[1][1] !== PG) { location.href = url(id, f[1][1]); return; }
    if (cur === id) { scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (id === 'beranda') history.pushState(null, '', location.pathname + location.search); else history.pushState(null, '', '#' + id);
    apply(id);
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const h = a.getAttribute('href');
    let id = null;
    if (h === './' && !isK) id = 'beranda';
    else if (!isK && /^(\.\/)?#/.test(h)) id = h.replace(/^\.\/#|^#/, '');
    else if (isK && /^(kegiatan\.html)?#/.test(h)) id = h.replace(/^kegiatan\.html#|^#/, '');
    if (id && HERE.includes(id)) { e.preventDefault(); window.appGo(id); }
  });
  addEventListener('popstate', () => apply(fromHash()));
  addEventListener('hashchange', () => { const id = fromHash(); if (id !== cur) apply(id); });
  apply(fromHash(), false);
  setTimeout(() => scrollTo(0, 0), 150);

  // Tugas: jumlah di menu, daftar dari halaman kegiatan
  function count() { return loggedIn() ? (+LS.get('tgI', 0) || 0) + (LS.get('tgK', []) || []).length : 0; }
  function badge() { const n = count(); document.querySelectorAll('.bb').forEach(b => { b.hidden = !n; b.textContent = n > 9 ? '9+' : n; }); }
  function tugasOut() { const o = $('tgOut'), t = $('tugas'); if (o && t) o.classList.toggle('vh', cur !== 'tugas' || !t.hidden); }
  function renderK() {
    const k = $('tgK'); if (!k) return;
    const L = LS.get('tgK', null);
    if (!loggedIn()) { k.hidden = true; return; }
    k.hidden = false;
    k.innerHTML = '<h3>📋 Pelaksanaan kegiatan, surat, dan LPJ</h3>' + (L == null ? '<p class="ok" style="margin:0">Memuat…</p>' : L.length ? '<ul>' + L.map(x => `<li><a href="${esc(x.u)}"><i aria-hidden="true">${esc(x.ic)}</i><span>${esc(x.t)}</span></a></li>`).join('') + '</ul>' : '<p class="ok" style="margin:0">Tidak ada yang mendesak.</p>');
  }
  let frame = null;
  function fetchK() {
    if (isK || frame || !loggedIn()) return;
    frame = document.createElement('iframe');
    frame.src = 'kegiatan.html?embed=1'; frame.title = 'Pengambil tugas'; frame.setAttribute('aria-hidden', 'true'); frame.tabIndex = -1;
    frame.style.cssText = 'position:absolute;width:1px;height:1px;border:0;left:-9999px;top:0;visibility:hidden';
    frame.onload = () => setTimeout(() => { frame && frame.remove(); frame = null; }, 25000);
    document.body.appendChild(frame);
  }
  addEventListener('message', e => { if (e.origin === location.origin && e.data && e.data.tgK) { renderK(); badge(); if (cur === 'beranda') renderTiles(); } });
  addEventListener('tugas', e => {
    if (!isK) LS.set('tgI', +e.detail || 0);
    if (!loggedIn()) { try { localStorage.removeItem('tgK'); localStorage.removeItem('tgI'); } catch (_) {} }
    badge(); tugasOut(); renderK();
    if (cur === 'beranda') renderTiles();
    if (loggedIn()) fetchK();
  });
  if (tiles) { const mo = new MutationObserver(() => { if (cur === 'beranda') renderTiles(); }); document.querySelectorAll('[id$="-ss"]').forEach(e => mo.observe(e, { childList: true, characterData: true, subtree: true })); }
  badge();

  // tombol pasang aplikasi
  if (standalone) return;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let ev = null;
  const btn = document.createElement('button');
  btn.id = 'pwaBtn'; btn.type = 'button'; btn.textContent = 'Pasang aplikasi'; btn.hidden = true;
  const top_ = document.querySelector('nav .top'), who = $('who');
  if (top_) top_.insertBefore(btn, who && who.parentNode === top_ ? who : null);
  const tip = h => {
    let t = $('pwaTip');
    if (!t) { t = document.createElement('div'); t.id = 'pwaTip'; t.setAttribute('role', 'dialog'); document.body.appendChild(t); }
    t.innerHTML = h + '<br><button type="button">Mengerti</button>'; t.hidden = false;
    t.querySelector('button').onclick = () => { t.hidden = true; };
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; btn.hidden = false; });
  addEventListener('appinstalled', () => { btn.hidden = true; ev = null; });
  if (ios) btn.hidden = false;
  btn.onclick = async () => {
    if (ev) { ev.prompt(); const r = await ev.userChoice; if (r.outcome === 'accepted') btn.hidden = true; ev = null; }
    else if (ios) tip('<b>Pasang di iPhone/iPad</b>Buka situs ini di Safari, ketuk tombol Bagikan (kotak dengan panah ke atas), lalu pilih “Tambahkan ke Layar Utama”.');
    else tip('<b>Pasang aplikasi</b>Buka menu browser (titik tiga) lalu pilih “Instal aplikasi” atau “Tambahkan ke layar utama”.');
  };
})();
