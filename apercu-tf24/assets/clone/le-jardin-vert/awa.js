/* Chez Awa — animations complétées par Tunnel Forge (scène 3D au défilement + apparitions) */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  /* 1. scène « menu 3D » : la planche tomahawk tourne au rythme du défilement */
  const sec = document.querySelector('section[class*="h-[300vh]"]');
  const STILL = /[?&]still\b/.test(location.search);
  if (sec && STILL) { sec.style.height = '100svh'; sec.firstElementChild.style.position = 'relative'; }
  if (STILL) { const st = document.createElement('style'); st.textContent = '.tfx-bar{display:none!important}'; document.head.appendChild(st);
    setTimeout(() => document.querySelectorAll('body *').forEach(e => { const c = getComputedStyle(e); if (c.position === 'fixed' && e.getBoundingClientRect().top > innerHeight * .5) e.style.display = 'none'; }), 1500); }
  let skip = new Set();
  if (sec) {
    const sticky = sec.firstElementChild;
    const cover = [...sticky.children].find(d => d.style && d.style.backgroundColor && d.style.opacity === '1');
    const mv = sec.querySelector('model-viewer');
    if (mv) { mv.setAttribute('reveal', 'auto'); mv.removeAttribute('min-camera-orbit'); mv.removeAttribute('max-camera-orbit');
      const show = () => { try { mv.dismissPoster && mv.dismissPoster(); } catch (e) {} };
      mv.addEventListener('load', show); if (mv.loaded) show(); customElements.whenDefined('model-viewer').then(() => setTimeout(show, 300)); }
    const hid = [...sec.querySelectorAll('[style*="opacity: 0"]')].filter(e => !String(e.className).includes('z-[5]'));
    hid.forEach(e => skip.add(e));
    const wrap = mv && mv.parentElement;
    const texts = [...sticky.children].filter(c => String(c.className).includes('bottom-14')).map(c => c.firstElementChild).filter(Boolean);
    texts.forEach(t => { skip.add(t); const k = hid.indexOf(t); if (k > -1) hid.splice(k, 1); t.style.transition = 'opacity .25s linear'; });
    const upd = () => {
      const r = sec.getBoundingClientRect(), p = STILL ? .38 : clamp(-r.top / Math.max(1, r.height - innerHeight));
      if (cover) cover.style.opacity = String(clamp(1 - p * 6));
      if (mv && !RM) mv.setAttribute('camera-orbit', `${(-25 + p * 320).toFixed(1)}deg ${(76 - p * 14).toFixed(1)}deg ${(118 - p * 12).toFixed(1)}%`);
      if (wrap && innerWidth >= 900 && !RM) {
        const a = clamp((p - .14) * 6) * clamp((.6 - p) * 6), b = clamp((p - .6) * 6);
        const dx = (a - b) * 21, sc = 1 - (a + b) * .2;
        wrap.style.transform = `translateX(${dx.toFixed(2)}vw) scale(${sc.toFixed(3)})`;
      }
      texts.forEach((t, i) => {
        const o = i === 0 ? clamp((p - .18) * 7) * clamp((.56 - p) * 7) : clamp((p - .62) * 7);
        t.style.opacity = o; t.style.transform = `translateY(${((1 - o) * 24).toFixed(1)}px)`; t.parentElement.style.pointerEvents = o > .5 ? 'auto' : 'none';
      });
      hid.forEach((e, i) => { const o = RM ? 1 : clamp((p - .12 - i * .1) * 5); e.style.opacity = o; if (e.dataset.t0 === undefined) e.dataset.t0 = e.style.transform || ''; const t0 = e.dataset.t0;
        if (/translateY\(30px\)/.test(t0)) e.style.transform = t0.replace('translateY(30px)', `translateY(${((1 - o) * 30).toFixed(1)}px)`); });
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }
  /* 2. éléments figés à opacity 0 lors de la capture : on les fait apparaître au défilement */
  const frozen = [...document.querySelectorAll('[style*="opacity: 0"],[style*="opacity:0"]')].filter(e =>
    !skip.has(e) && !/scale\(0\.0|right bottom/.test(e.getAttribute('style')) && !String(e.className).includes('z-[5]') && !e.closest('[class*="fixed"]'));
  /* 3. apparitions douces sur les titres, cartes et visuels */
  const extra = RM ? [] : [...document.querySelectorAll('main h2, main section h3, main section img:not([class*="absolute"]), main section [class*="rounded-2xl"], main section [class*="rounded-3xl"]')]
    .filter(e => !skip.has(e) && !e.closest('section[class*="h-[300vh]"]') && !e.closest('header') && e.getBoundingClientRect().top > innerHeight);
  extra.forEach(e => { e.style.opacity = '0'; e.style.transform = 'translateY(22px)'; e.style.transition = 'opacity .7s cubic-bezier(.2,.8,.2,1), transform .7s cubic-bezier(.2,.8,.2,1)'; });
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; const e = en.target; io.unobserve(e);
    const sib = e.parentElement ? [...e.parentElement.children].indexOf(e) : 0;
    e.style.transitionDelay = Math.min(sib, 6) * 70 + 'ms';
    e.style.transition = e.style.transition || 'opacity .7s cubic-bezier(.2,.8,.2,1), transform .7s cubic-bezier(.2,.8,.2,1)';
    e.style.opacity = '1'; if (/translate/.test(e.style.transform)) e.style.transform = 'none';
  }), { rootMargin: '0px 0px -8% 0px' });
  frozen.forEach(e => { if (RM) { e.style.opacity = '1'; e.style.transform = 'none'; } else io.observe(e); });
  extra.forEach(e => io.observe(e));
  /* 4. compteurs : 30, 2 271, 117 594 */
  if (!RM) document.querySelectorAll('main p, main span, main div').forEach(el => {
    if (el.children.length || !/^\s*\d[\d\s\u202f\u00a0]{1,8}\s*$/.test(el.textContent)) return;
    const n = parseInt(el.textContent.replace(/\D/g, ''), 10); if (!(n >= 10) || n > 999999) return;
    const fmt = v => Math.round(v).toLocaleString('fr-FR');
    const o = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; o.disconnect(); const t0 = performance.now();
      const step = t => { const k = clamp((t - t0) / 1400); el.textContent = fmt(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
    o.observe(el);
  });
})();
