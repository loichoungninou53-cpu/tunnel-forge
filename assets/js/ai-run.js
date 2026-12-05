/* icônes génériques : longueur normalisée pour l'animation de tracé */
document.querySelectorAll('svg.ai-gen').forEach((s, i) => { s.style.animationDelay = (-(i * .53) % 3.2).toFixed(2) + 's'; s.querySelectorAll('path,line,polyline,polygon,circle,rect,ellipse').forEach(p => { p.setAttribute('pathLength', '1'); p.style.animationDelay = s.style.animationDelay; }); });
/* ===== Icônes animées AnimateIcons (MIT) : vraies animations par icône, en boucle sans survol ni tap ===== */
(() => {
  const L = window.TFAI; if (!L) return;
  const players = [];
  document.querySelectorAll('svg[data-ai]').forEach(old => {
    const data = L.icons[old.getAttribute('data-ai')]; if (!data) return;
    const svg = L.renderIcon(data, 24, document);
    ['class', 'aria-hidden', 'role', 'aria-label', 'style'].forEach(a => { const v = old.getAttribute(a); if (v !== null) svg.setAttribute(a, v); });
    svg.classList.add('aic');
    const w = old.getAttribute('width'), h = old.getAttribute('height');
    if (w || h) { svg.setAttribute('width', w || h); svg.setAttribute('height', h || w); }
    else if (!old.getAttribute('class')) { const r = old.getBoundingClientRect(); if (r.width) { svg.setAttribute('width', Math.round(r.width)); svg.setAttribute('height', Math.round(r.height || r.width)); } }
    else { svg.removeAttribute('width'); svg.removeAttribute('height'); }
    const st = old.getAttribute('stroke'); if (st && st !== 'currentColor' && st !== 'none') svg.style.color = st;
    const sw = old.getAttribute('stroke-width'); if (sw) svg.setAttribute('stroke-width', sw);
    old.replaceWith(svg);
    players.push({ svg, p: L.play(svg, data, { duration: 1 }) });
  });
  if (!players.length) return;
  // l'animation est décorative : on la joue même si le téléphone limite les animations
  const mm = window.matchMedia.bind(window);
  const start = p => { window.matchMedia = q => /reduced-motion/.test(q) ? { matches: false, addEventListener() {}, removeEventListener() {} } : mm(q); try { p.start(); } finally { window.matchMedia = mm; } };
  const vis = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => {
    const it = e.target.__ai; if (!it) return;
    if (e.isIntersecting) { if (!vis.has(it)) { vis.add(it); setTimeout(() => start(it.p), 150 + Math.random() * 400); } }
    else { vis.delete(it); it.p.stop(); }
  }), { threshold: .3 });
  players.forEach(it => { it.svg.__ai = it; io.observe(it.svg); });
  const host = it => it.svg.closest('article,a,button,li,.band3__item,.mpanel,.dct__card') || it.svg;
  players.forEach(it => host(it).addEventListener('pointerenter', () => start(it.p)));
  // boucle : chaque icône visible rejoue son animation toutes les ~2,6 s (décalées)
  let tick = 0;
  setInterval(() => {
    if (document.hidden) return; tick++;
    [...vis].forEach((it, i) => {
      if ((i + tick) % 2) return;
      it.p.stop(); setTimeout(() => start(it.p), 420 + (i % 5) * 120);
    });
  }, 1400);
})();

