/* Tunnel Forge — project pages interactions */
(() => {
  const d = document, root = d.documentElement; root.classList.remove('no-js');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  let lenis = null;
  if (!RM && window.Lenis) {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = d.querySelector(a.getAttribute('href')); if (!t) return; e.preventDefault();
    lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  }));
  const nav = $('.pnav');
  const onS = () => { nav && nav.classList.toggle('is-stuck', scrollY > 60); };
  addEventListener('scroll', onS, { passive: true }); onS();

  /* reveal */
  const rs = $$('.r');
  if (RM || !('IntersectionObserver' in window)) rs.forEach(n => n.classList.add('is-in'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .06 }); rs.forEach(n => io.observe(n)); }

  /* hero entrance + parallax */
  if (window.gsap && !RM) {
    gsap.from('.phero__copy > *', { y: 30, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out' });
    gsap.from('.phero__media', { y: 50, opacity: 0, scale: .96, duration: 1.4, ease: 'power3.out', delay: .2 });
    gsap.from('.floaty', { y: 20, opacity: 0, duration: .9, stagger: .15, delay: .9, ease: 'power3.out' });
    $$('.floaty').forEach((f, i) => gsap.to(f, { y: i % 2 ? 10 : -10, duration: 3 + i * .4, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
    if (window.ScrollTrigger) $$('[data-par]').forEach(el => gsap.to(el, { yPercent: +el.dataset.par, ease: 'none', scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true } }));
  }
  /* tilt */
  if (matchMedia('(pointer:fine)').matches && !RM) $$('[data-tilt]').forEach(w => {
    const t = w.querySelector('.frame3d') || w;
    w.addEventListener('mousemove', e => { const r = w.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; t.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`; });
    w.addEventListener('mouseleave', () => t.style.transform = '');
  });

  /* counters */
  $$('[data-count]').forEach(el => {
    const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    const fmt = v => pre + v.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    if (RM || !('IntersectionObserver' in window)) { el.textContent = fmt(end); return; }
    el.textContent = fmt(0);
    const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); const t0 = performance.now(), D = 1800;
      const step = t => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(end * e); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, { threshold: .5 });
    io.observe(el);
  });

  /* timeline progress */
  $$('.tl').forEach(tl => {
    const fill = $('.tl__fill', tl), its = $$('.tl__it', tl);
    const u = () => { const r = tl.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .65 - r.top) / r.height));
      fill && fill.style.setProperty('--p', RM ? 1 : p); its.forEach(it => { const ir = it.getBoundingClientRect(); it.classList.toggle('is-on', RM || ir.top < innerHeight * .65); }); };
    addEventListener('scroll', u, { passive: true }); u();
  });

  /* tabs */
  $$('[role="tablist"]').forEach(tl => {
    const tabs = $$('[role="tab"]', tl);
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => sel(i));
      t.addEventListener('keydown', e => { if (e.key === 'ArrowRight') sel((i + 1) % tabs.length, true); if (e.key === 'ArrowLeft') sel((i - 1 + tabs.length) % tabs.length, true); });
    });
    function sel(i, f) { tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; const p = d.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = i !== j; }); f && tabs[i].focus(); }
  });

  /* youtube facade */
  $$('.vid[data-yt]').forEach(v => {
    const b = $('button', v); b && b.addEventListener('click', () => {
      v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0" title="${v.dataset.title || 'Vidéo'}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    });
  });
  /* mp4 facade */
  $$('.vid[data-mp4]').forEach(v => {
    const b = $('button', v); b && b.addEventListener('click', () => {
      v.innerHTML = `<video src="${v.dataset.mp4}" controls autoplay playsinline style="width:100%;height:100%;object-fit:cover"></video>`;
    });
  });

  /* compare */
  $$('.compare').forEach(c => { const i = $('input', c); const u = () => c.style.setProperty('--x', i.value + '%'); i.addEventListener('input', u); u(); });

  /* FAQ single-open */
  $$('.pqa').forEach(q => q.addEventListener('toggle', () => { if (q.open) $$('.pqa').forEach(o => o !== q && (o.open = false)); }));

  /* monthly/annual toggle */
  $$('[data-billing]').forEach(sw => sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-checked') !== 'true'; sw.setAttribute('aria-checked', String(on));
    $$('[data-m]').forEach(el => el.textContent = on ? el.dataset.y : el.dataset.m);
    $$('[data-per]').forEach(el => el.textContent = on ? '/ an' : '/ mois');
  }));

  window.TFP = { lenis, $, $$, RM };
})();
