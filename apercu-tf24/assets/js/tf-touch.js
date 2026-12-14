/* Tunnel Forge — « touche perso » des réalisations : barre de progression, typographie, ambiance de couleur,
   apparitions douces et, si demandé, sélecteur « Ambiance Tunnel Forge / Ambiance d'origine ».
   Configuration : <script src="../assets/js/tf-touch.js" data-cfg='{"acc":"#…","hue":160,"head":"Bricolage Grotesque","toggle":true}'> */
(() => {
  const me = document.currentScript; let C = {};
  try { C = JSON.parse(me.dataset.cfg || '{}'); } catch (e) {}
  const d = document, root = d.documentElement, slug = location.pathname.split('/').pop().replace('.html', '');
  const KEY = 'tf-touch-' + slug;
  const css = [];
  const acc = C.acc || '#1677ff';
  /* 1. barre de progression de lecture */
  css.push(`.tft-prog{position:fixed;left:0;top:0;height:3px;width:100%;z-index:2147483646;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,${acc},${C.acc2 || acc});box-shadow:0 0 12px ${acc}66;pointer-events:none}`);
  css.push(`::selection{background:${acc};color:${C.selFg || '#fff'}}`);
  /* 2. typographie (titres) */
  const fonts = [C.head, C.body].filter(Boolean);
  if (fonts.length) {
    (C.faces || []).forEach(([fam, file, st]) => css.push(`@font-face{font-family:"${fam}";src:url(../assets/fonts/${file}.woff2) format("woff2");font-weight:100 900;font-style:${st || 'normal'};font-display:swap}`));
    const scope = C.toggle ? 'html.tft-on ' : '';
    if (C.head) css.push(`${scope}h1,${scope}h2,${scope}h3${C.headSel ? ',' + C.headSel.split(',').map(s => scope + s).join(',') : ''}{font-family:"${C.head}",${C.headFallback || 'system-ui,sans-serif'}!important;letter-spacing:${C.headLs || '-0.02em'}!important}`);
    if (C.body) css.push(`${scope}body,${scope}p,${scope}li,${scope}a,${scope}button,${scope}input{font-family:"${C.body}",system-ui,sans-serif!important}`);
  }
  /* 3. ambiance de couleur (rotation de teinte, photos et logos préservés) */
  if (C.hue) {
    const s = C.toggle ? 'html.tft-on' : 'html';
    css.push(`${s}{filter:hue-rotate(${C.hue}deg) saturate(${C.sat || 1})}`);
    css.push(`${s} img:not([data-tft-keep]),${s} video,${s} iframe,${s} model-viewer,${s} .tfx-bar,${s} .tfx-foot,${s} .tft-sw{filter:saturate(${(1 / (C.sat || 1)).toFixed(3)}) hue-rotate(${-C.hue}deg)}`);
  }
  /* 4. apparitions douces (sections sans animation) */
  if (C.reveal !== false) {
    css.push(`.tft-rv{opacity:0;transform:translateY(26px);transition:opacity .8s cubic-bezier(.2,.8,.2,1),transform .8s cubic-bezier(.2,.8,.2,1)}.tft-rv.in{opacity:1;transform:none}`);
  }
  if (C.css) css.push(C.css);
  const st = d.createElement('style'); st.id = 'tf-touch'; st.textContent = css.join('\n'); d.head.appendChild(st);

  const ready = () => {
    const bar = d.createElement('i'); bar.className = 'tft-prog'; bar.setAttribute('aria-hidden', 'true'); d.body.appendChild(bar);
    const upd = () => { const h = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    if (C.keep) d.querySelectorAll(C.keep).forEach(i => i.setAttribute('data-tft-keep', ''));
    if (C.reveal !== false && 'IntersectionObserver' in window) {
      const sel = C.revealSel || 'section h2, section h3, section img';
      const els = [...d.querySelectorAll(sel)].filter(e => { const r = e.getBoundingClientRect(); return r.top > innerHeight && !e.closest('[style*="opacity"],[data-aos],.aos-init,[class*="reveal"],header,nav,.tfx-bar,.tfx-foot') && getComputedStyle(e).opacity === '1'; }).slice(0, 80);
      els.forEach(e => e.classList.add('tft-rv'));
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -6% 0px' });
      els.forEach(e => io.observe(e));
    }
    if (C.toggle) {
      const on = (localStorage.getItem(KEY) || 'tf') === 'tf';
      root.classList.toggle('tft-on', on);
      const sw = d.createElement('div'); sw.className = 'tft-sw'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Ambiance de la page');
      sw.innerHTML = `<button type="button" data-v="tf" aria-pressed="${on}"><i style="background:${C.swatch || acc}"></i>${C.labelTf || 'Nouvelle ambiance'}</button><button type="button" data-v="og" aria-pressed="${!on}"><i style="background:${C.swatchOg || '#9de673'}"></i>${C.labelOg || 'Ambiance d’origine'}</button>`;
      const s2 = d.createElement('style');
      s2.textContent = `.tft-sw{position:fixed;right:16px;bottom:84px;z-index:2147483645;display:flex;gap:4px;padding:5px;border-radius:999px;background:rgba(10,14,24,.86);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.14);box-shadow:0 14px 34px -12px rgba(0,0,0,.5);font:600 12.5px/1 system-ui,sans-serif}
.tft-sw button{all:unset;cursor:pointer;display:flex;align-items:center;gap:7px;padding:9px 12px;border-radius:999px;color:rgba(255,255,255,.72);transition:background .25s,color .25s}
.tft-sw button[aria-pressed=true]{background:#fff;color:#0a0e18}.tft-sw button:focus-visible{outline:2px solid ${acc};outline-offset:2px}
.tft-sw i{width:14px;height:14px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)}
html{transition:filter .5s ease}@media (max-width:600px){.tft-sw{right:50%;transform:translateX(50%);bottom:74px}.tft-sw button{padding:8px 10px}}`;
      d.head.appendChild(s2); d.body.appendChild(sw);
      sw.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v;
        root.classList.toggle('tft-on', v === 'tf'); localStorage.setItem(KEY, v);
        sw.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      });
    }
  };
  d.readyState === 'loading' ? d.addEventListener('DOMContentLoaded', ready) : ready();
  /* 9. liens internes de démonstration : jamais de page 404 */
  const toast = t => { let n = d.querySelector('.tft-toast'); if (!n) { n = d.createElement('div'); n.className = 'tft-toast'; n.setAttribute('role', 'status'); d.body.appendChild(n); const st = d.createElement('style'); st.textContent = `.tft-toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,20px);opacity:0;z-index:2147483647;max-width:min(92vw,420px);padding:12px 18px;border-radius:14px;background:rgba(10,14,28,.92);color:#fff;font:600 14px/1.4 system-ui,sans-serif;box-shadow:0 18px 40px -12px rgba(0,0,0,.5);transition:opacity .25s,transform .25s cubic-bezier(.22,1,.36,1);pointer-events:none;text-align:center}.tft-toast.on{opacity:1;transform:translate(-50%,0)}`; d.head.appendChild(st); } n.textContent = t; n.classList.add('on'); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove('on'), 2600); };
  const deadLink = href => {
    if (!href) return false; href = href.trim();
    if (/^(#|mailto:|tel:|sms:|javascript:|https?:|\/\/|\.\.\/)/i.test(href)) return false;
    const path = href.split(/[?#]/)[0];
    if (/\.(html?|pdf|png|jpe?g|webp|svg|mp4|zip)$/i.test(path) || /(^|\/)m\/[^/]+\/assets\//.test(path)) return false;
    return true;
  };
  window.TFTouchNav = href => { if (href && !deadLink(href)) { location.href = href; return; } toast('Page de démonstration : cette rubrique n’est pas incluse dans l’aperçu.'); };
  d.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target === '_blank') return;
    const h = a.getAttribute('href'); if (!deadLink(h)) return;
    e.preventDefault(); e.stopPropagation(); window.TFTouchNav(h);
  }, true);
})();
