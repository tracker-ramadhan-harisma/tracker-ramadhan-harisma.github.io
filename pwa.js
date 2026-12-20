// Pasang aplikasi (PWA) Tracker Ramadhan HARISMA
(() => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let ev = null;
  const st = document.createElement('style');
  st.textContent = '#pwaBtn{flex:none;border:1px solid var(--gold);background:none;color:var(--gold);border-radius:99px;padding:5px 12px;font:600 13px Poppins,sans-serif;cursor:pointer;min-height:34px}#pwaBtn:hover{background:var(--gold);color:#1d2a20}@media(max-width:760px){#pwaBtn{order:2}}#pwaTip{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;background:#fff;color:#1d2a20;border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px #0006;width:min(420px,92vw);font:14px/1.5 Poppins,sans-serif}#pwaTip b{display:block;margin-bottom:4px}#pwaTip button{margin-top:10px;border:0;background:#123220;color:#fff;border-radius:99px;padding:7px 16px;font:600 13px Poppins,sans-serif;cursor:pointer}';
  document.head.appendChild(st);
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
