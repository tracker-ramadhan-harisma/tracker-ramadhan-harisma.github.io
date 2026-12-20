// Aplikasi Tracker Ramadhan HARISMA: pasang aplikasi (PWA) dan menu bawah di HP
(() => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const isK = /kegiatan\.html$/.test(location.pathname);
  const st = document.createElement('style');
  st.textContent = '#pwaBtn{flex:none;border:1px solid var(--gold);background:none;color:var(--gold);border-radius:99px;padding:5px 12px;font:600 13px Poppins,sans-serif;cursor:pointer;min-height:34px}#pwaBtn:hover{background:var(--gold);color:#1d2a20}#pwaTip{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;background:#fff;color:#1d2a20;border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px #0006;width:min(420px,92vw);font:14px/1.5 Poppins,sans-serif}#pwaTip b{display:block;margin-bottom:4px}#pwaTip button{margin-top:10px;border:0;background:#123220;color:#fff;border-radius:99px;padding:7px 16px;font:600 13px Poppins,sans-serif;cursor:pointer}'
    + '#bnav{display:none}@media(max-width:760px){#pwaBtn{order:2}#bnav{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;top:auto;z-index:45;background:#123220;border-top:1px solid #ffffff22;padding:4px 4px calc(4px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px #0003}#bnav a{position:relative;display:grid;justify-items:center;align-content:center;gap:1px;padding:4px 2px;border-radius:12px;color:#cfdcc8;text-decoration:none;font:500 11px Poppins,sans-serif;min-height:50px}#bnav a .bi{font-size:19px;line-height:1.15}#bnav a[aria-current=page]{color:#d4a537;background:#ffffff14}#bnav .bb{position:absolute;top:2px;left:calc(50% + 6px);min-width:18px;height:18px;border-radius:9px;background:#d4a537;color:#123220;font:700 11px/18px Poppins,sans-serif;text-align:center;padding:0 4px}body{padding-bottom:calc(66px + env(safe-area-inset-bottom))}nav .pg{display:none!important}#pwaTip,#toast{bottom:78px!important}}@media print{#bnav{display:none!important}}';
  document.head.appendChild(st);

  // menu bawah
  const bn = document.createElement('div');
  bn.id = 'bnav'; bn.setAttribute('role', 'navigation'); bn.setAttribute('aria-label', 'Menu aplikasi');
  const I = [['./', '🏠', 'Beranda', !isK], ['./#keuangan', '💰', 'Keuangan', false], ['./#donatur', '🤝', 'Donatur', false], ['kegiatan.html', '📋', 'Kegiatan', isK], ['#tugas', '✅', 'Tugas', false]];
  bn.innerHTML = I.map(([h, i, l, a]) => `<a href="${h}"${a ? ' aria-current="page"' : ''}><span class="bi" aria-hidden="true">${i}</span><span>${l}</span>${h === '#tugas' ? '<b class="bb" hidden></b>' : ''}</a>`).join('');
  document.body.appendChild(bn);
  bn.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    const h = a.getAttribute('href');
    if (h === '#tugas') {
      e.preventDefault();
      const t = document.getElementById('tugas');
      if (t && !t.hidden) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else { const lb = document.getElementById('loginBtn'); if (lb) { lb.click(); scrollTo(0, 0); const k = document.getElementById('kode'); k && k.focus(); } }
      return;
    }
    if (!isK && h.startsWith('./#')) {
      e.preventDefault();
      const id = h.slice(3);
      if (location.hash === '#' + id) { const s = document.getElementById(id); s && s.scrollIntoView({ behavior: 'smooth' }); }
      else location.hash = id;
    } else if (!isK && h === './') {
      e.preventDefault(); history.replaceState(null, '', location.pathname); scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  addEventListener('tugas', e => { const b = bn.querySelector('.bb'), n = +e.detail || 0; b.hidden = !n; b.textContent = n > 9 ? '9+' : n; });

  // tombol pasang aplikasi
  if (standalone) return;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let ev = null;
  const btn = document.createElement('button');
  btn.id = 'pwaBtn'; btn.type = 'button'; btn.textContent = 'Pasang aplikasi'; btn.hidden = true;
  const top = document.querySelector('nav .top'), who = document.getElementById('who');
  if (top) top.insertBefore(btn, who && who.parentNode === top ? who : null);
  const tip = h => {
    let t = document.getElementById('pwaTip');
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
