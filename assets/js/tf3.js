/* Tunnel Forge v2 — interactions */
(() => {
  const d = document, root = d.documentElement;
  root.classList.remove('no-js');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const EMAIL = 'loichoungninou53@gmail.com';

  /* year */
  $$('[data-year]').forEach(n => n.textContent = new Date().getFullYear());

  /* smooth scroll (Lenis) + GSAP */
  let lenis = null;
  if (!RM && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true }); window.TFL = lenis;
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    }
  }
  /* anchors */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = d.querySelector(id); if (!t) return;
    e.preventDefault(); closeMenu();
    if (lenis) lenis.scrollTo(t, { offset: -76 }); else t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    history.replaceState(null, '', id);
  }));

  /* header */
  const hdr = $('.hdr');
  const onScroll = () => {
    const y = window.scrollY;
    hdr && hdr.classList.toggle('is-compact', y > 40);
    const tt = $('.to-top'); tt && tt.classList.toggle('is-on', y > 900);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* mobile menu */
  const burger = $('.burger');
  function closeMenu() { root.classList.remove('menu-open'); burger && burger.setAttribute('aria-expanded', 'false'); lenis && lenis.start(); }
  burger && burger.addEventListener('click', () => {
    const open = !root.classList.contains('menu-open');
    root.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', String(open));
    lenis && (open ? lenis.stop() : lenis.start());
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* active nav */
  const navLinks = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    const map = new Map(navLinks.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { navLinks.forEach(a => a.classList.remove('is-active')); const a = map.get(en.target.id); a && a.classList.add('is-active'); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((a, id) => { const s = d.getElementById(id); s && io.observe(s); });
  }

  /* reveals */
  const rvs = $$('.rv');
  if (RM || !('IntersectionObserver' in window)) rvs.forEach(n => n.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rvs.forEach(n => io.observe(n));
  }

  /* hero mascot: entrance + depth */
  const mascot = $('.mascot'), stage = $('.hero__stage');
  if (mascot && window.gsap && !RM) {
    gsap.fromTo(mascot, { y: 60, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: 1.6, ease: 'power3.out', delay: .15 });
    gsap.from('.mascot__halo', { opacity: 0, scale: .8, duration: 2, ease: 'power2.out' });
    gsap.from('.float-card', { y: 24, opacity: 0, duration: 1, stagger: .15, delay: .8, ease: 'power3.out' });
    gsap.from('.mock-mini', { opacity: 0, x: (i) => i ? 40 : -40, duration: 1.4, delay: .4, ease: 'power3.out' });
    gsap.from('.hero__copy > *', { y: 26, opacity: 0, duration: 1, stagger: .09, ease: 'power3.out' });
    if (window.ScrollTrigger) {
      gsap.to(mascot, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.mock-mini--1', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.mock-mini--2', { yPercent: 25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
    if (matchMedia('(pointer:fine)').matches && stage) {
      const qx = gsap.quickTo(mascot, 'x', { duration: 1.2, ease: 'power3.out' }), qr = gsap.quickTo(mascot, 'rotationY', { duration: 1.2, ease: 'power3.out' });
      const hx = gsap.quickTo('.mascot__halo', 'x', { duration: 1.6, ease: 'power3.out' });
      $('.hero').addEventListener('mousemove', e => { const r = innerWidth / 2, k = (e.clientX - r) / r; qx(k * -14); qr(k * 4); hx(k * 22); });
    }
    gsap.to('.float-card--a', { y: -10, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.float-card--b', { y: 10, duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }
  /* why section mascot parallax */
  if (window.gsap && window.ScrollTrigger && !RM && $('.why__mascot')) {
    gsap.fromTo('.why__mascot', { yPercent: 12 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.why__visual', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* method progress */
  const method = $('.method');
  if (method) {
    const steps = $$('.step', method), line = $('.method__line', method);
    const upd = () => {
      const r = method.getBoundingClientRect(), vh = innerHeight;
      const p = Math.max(0, Math.min(1, (vh * .75 - r.top) / (r.height + vh * .2)));
      line && line.style.setProperty('--p', RM ? 1 : p.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle('is-on', RM || p >= (i / steps.length) + .02));
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  /* portfolio filters */
  const chips = $$('.chip[data-filter]'), works = $$('.work');
  chips.forEach(c => c.addEventListener('click', () => {
    const f = c.dataset.filter;
    chips.forEach(x => x.setAttribute('aria-pressed', String(x === c)));
    works.forEach(w => {
      const show = 'empty' in w.dataset ? f === 'local' : (f === 'all' || (w.dataset.cat || '').split('|').includes(f));
      w.hidden = !show; w.classList.toggle('is-hidden', !show);
      if (show) w.classList.add('is-in');
    });
    window.ScrollTrigger && ScrollTrigger.refresh();
  }));
  /* tilt */
  if (matchMedia('(pointer:fine)').matches && !RM) {
    works.forEach(w => {
      w.addEventListener('mousemove', e => {
        const r = w.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        w.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
      });
      w.addEventListener('mouseleave', () => w.style.transform = '');
    });
  }

  /* FAQ — single open + smooth height */
  $$('.qa').forEach(q => q.addEventListener('toggle', () => {
    if (q.open) $$('.qa').forEach(o => { if (o !== q) o.open = false; });
    window.ScrollTrigger && ScrollTrigger.refresh();
  }));

  /* sparkline draw */
  $$('svg.spark path.ln').forEach(p => {
    if (RM || !('IntersectionObserver' in window)) return;
    const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { p.style.transition = 'stroke-dashoffset 2s cubic-bezier(.22,.8,.24,1)'; p.style.strokeDashoffset = 0; io.disconnect(); } }, { threshold: .4 });
    io.observe(p);
  });

  /* ---------- calendar ---------- */
  const cal = $('.cal');
  let pick = { date: null, slot: null };
  if (cal) {
    const daysEl = $('.cal__days', cal), monthEl = $('.cal__month', cal), slotsEl = $('.slots', cal), pickEl = $('.cal__pick b', cal);
    const prev = $('[data-cal="prev"]', cal), next = $('[data-cal="next"]', cal);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const maxD = new Date(today); maxD.setDate(maxD.getDate() + 45);
    let view = new Date(today.getFullYear(), today.getMonth(), 1);
    const fmtM = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' });
    const fmtD = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    const SLOTS = ['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00'];
    const SAT = ['09:00', '10:00', '11:00', '12:00'];
    const render = () => {
      monthEl.textContent = fmtM.format(view);
      daysEl.innerHTML = '';
      const first = (view.getDay() + 6) % 7, n = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      for (let i = 0; i < first; i++) daysEl.appendChild(d.createElement('span'));
      for (let i = 1; i <= n; i++) {
        const dt = new Date(view.getFullYear(), view.getMonth(), i), b = d.createElement('button');
        b.type = 'button'; b.textContent = i;
        const off = dt <= today || dt > maxD || dt.getDay() === 0;
        b.disabled = off;
        b.setAttribute('aria-label', fmtD.format(dt) + (off ? ' — indisponible' : ''));
        if (+dt === +today) b.classList.add('is-today');
        b.setAttribute('aria-pressed', String(pick.date && +pick.date === +dt));
        b.addEventListener('click', () => { pick.date = dt; pick.slot = null; render(); renderSlots(); upd(); });
        daysEl.appendChild(b);
      }
      prev.disabled = view <= new Date(today.getFullYear(), today.getMonth(), 1);
      next.disabled = new Date(view.getFullYear(), view.getMonth() + 1, 1) > maxD;
    };
    const renderSlots = () => {
      slotsEl.innerHTML = '';
      if (!pick.date) { slotsEl.innerHTML = '<div class="slots__empty">Choisissez d’abord une date.</div>'; return; }
      (pick.date.getDay() === 6 ? SAT : SLOTS).forEach(s => {
        const b = d.createElement('button'); b.type = 'button'; b.textContent = s.replace(':', ' h ');
        b.setAttribute('aria-pressed', String(pick.slot === s));
        b.addEventListener('click', () => { pick.slot = s; renderSlots(); upd(); });
        slotsEl.appendChild(b);
      });
    };
    const upd = () => {
      const v = pick.date ? (fmtD.format(pick.date) + (pick.slot ? ' à ' + pick.slot.replace(':', ' h ') + ' (heure du Bénin, GMT+1)' : ' — choisissez un horaire')) : 'Aucun créneau sélectionné (facultatif)';
      pickEl.textContent = v;
      const h = $('#f-slot'); if (h) h.value = pick.date && pick.slot ? v : '';
    };
    prev.addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); render(); });
    next.addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); render(); });
    render(); renderSlots(); upd();
  }

  /* ---------- forms ---------- */
  const rules = {
    required: v => v.trim().length > 0,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    min20: v => v.trim().length >= 20
  };
  $$('form[data-tf-form]').forEach(form => {
    const btn = $('button[type="submit"]', form), wrap = form.closest('.form');
    const validate = (field) => {
      const inp = $('input,select,textarea', field); if (!inp) return true;
      const checks = (field.dataset.rules || '').split(' ').filter(Boolean);
      let ok = true;
      if (inp.type === 'radio') ok = !checks.includes('required') || !!$('input:checked', field);
      else for (const c of checks) { if (c === 'email' && !inp.value.trim() && !checks.includes('required')) continue; if (!rules[c](inp.value)) { ok = false; break; } }
      field.classList.toggle('has-error', !ok);
      $$('input,select,textarea', field).forEach(i => i.setAttribute('aria-invalid', String(!ok)));
      return ok;
    };
    $$('.field[data-rules]', form).forEach(f => {
      $$('input,select,textarea', f).forEach(i => {
        i.addEventListener('blur', () => { if (f.classList.contains('has-error') || i.value) validate(f); });
        i.addEventListener('input', () => f.classList.contains('has-error') && validate(f));
        i.addEventListener('change', () => f.classList.contains('has-error') && validate(f));
      });
    });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const fields = $$('.field[data-rules]', form);
      const bad = fields.filter(f => !validate(f));
      if (bad.length) { const i = $('input,select,textarea', bad[0]); i && i.focus(); return; }
      if ($('.hp input', form) && $('.hp input', form).value) return; // honeypot
      const data = Object.fromEntries(new FormData(form).entries());
      delete data._honey;
      const subject = form.dataset.subject || 'Nouvelle demande — Tunnel Forge';
      btn.classList.add('is-loading'); btn.disabled = true;
      let sent = false;
      try {
        const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 12000);
        const r = await fetch('https://formsubmit.co/ajax/' + EMAIL, {
          method: 'POST', signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, _subject: subject, _template: 'table', _captcha: 'false' })
        });
        clearTimeout(to);
        const j = await r.json().catch(() => ({}));
        sent = r.ok && (j.success === true || j.success === 'true');
      } catch (_) { sent = false; }
      btn.classList.remove('is-loading'); btn.disabled = false;
      const okBox = $('.form__ok', wrap);
      if (sent) {
        $('[data-ok-title]', okBox).textContent = 'Demande envoyée.';
        $('[data-ok-text]', okBox).textContent = 'Merci ' + (data.nom || '').split(' ')[0] + '. Votre message est bien parti. Nous vous répondrons par email pour échanger sur votre projet et ses prochaines étapes.';
        $('[data-ok-mail]', okBox).hidden = true; const wa0 = $('[data-ok-wa]', okBox); if (wa0) wa0.hidden = true;
      } else {
        const body = Object.entries(data).filter(([k, v]) => v && !k.startsWith('_')).map(([k, v]) => `${k.charAt(0).toUpperCase() + k.slice(1)} : ${v}`).join('\n');
        const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        $('[data-ok-title]', okBox).textContent = 'Votre message est prêt.';
        $('[data-ok-text]', okBox).textContent = 'L’envoi direct n’a pas pu aboutir depuis ce navigateur. Cliquez ci-dessous : votre messagerie (ou WhatsApp) s’ouvrira avec votre demande déjà rédigée, adressée à Loïc.';
        const m = $('[data-ok-mail]', okBox); m.hidden = false; m.href = href;
        const wa = $('[data-ok-wa]', okBox); if (wa) { wa.hidden = false; wa.href = wa.href.split('?')[0] + '?text=' + encodeURIComponent(subject + '\n\n' + body); }
      }
      wrap.classList.add('is-sent');
      okBox.setAttribute('tabindex', '-1'); okBox.focus({ preventScroll: true });
      if (lenis) lenis.scrollTo(wrap, { offset: -110 }); else wrap.scrollIntoView({ block: 'start' });
    });
    const again = $('[data-ok-again]', wrap);
    again && again.addEventListener('click', () => { form.reset(); wrap.classList.remove('is-sent'); });
  });

  /* service preselect from offers */
  $$('[data-service]').forEach(b => b.addEventListener('click', () => {
    const s = d.getElementById('f-service'); if (s) s.value = b.dataset.service;
  }));
})();

/* Tunnel Forge v3 — interactions supplémentaires (Track 8)
   Motion : ease-out, durées UI courtes, transform/opacity uniquement, tout coupé si prefers-reduced-motion. */
(() => {
  const d = document, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];

  /* ---------- rotation des outils dans le H1 ---------- */
  const rot = $('.rot');
  if (rot) {
    const items = $$('.rot__i', rot), label = $('.rot__label', rot);
    let i = 0; items[0] && items[0].classList.add('is-on');
    if (label && items[0]) label.textContent = items[0].dataset.name;
    if (!RM && items.length > 1) {
      setInterval(() => {
        if (d.hidden) return;
        const cur = items[i]; i = (i + 1) % items.length; const nxt = items[i];
        cur.classList.remove('is-on'); cur.classList.add('is-out');
        nxt.classList.remove('is-out'); nxt.classList.add('is-on');
        setTimeout(() => cur.classList.remove('is-out'), 520);
        if (label) setTimeout(() => { label.textContent = nxt.dataset.name; }, 260);
      }, 1900);
    }
  }

  /* ---------- étincelles du hero (canvas léger, pause hors écran) ---------- */
  const cv = $('.hero3__sparks');
  if (cv && !RM) {
    const ctx = cv.getContext('2d'); let W, H, dpr, P = [], run = true;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const N = innerWidth < 760 ? 26 : 70;
    const mk = () => ({ x: W * Math.random(), y: H * (.1 + Math.random() * .9), r: Math.random() * 1.6 + .4, vy: -(Math.random() * .35 + .12), vx: (Math.random() - .5) * .15, a: Math.random() * .6 + .2, t: Math.random() * 6.28 });
    size(); for (let k = 0; k < N; k++) P.push(mk());
    addEventListener('resize', size);
    const io = new IntersectionObserver(e => { run = e[0].isIntersecting; if (run) requestAnimationFrame(loop); });
    io.observe(cv);
    function loop() {
      if (!run) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of P) {
        p.x += p.vx; p.y += p.vy; p.t += .03;
        if (p.y < -10) Object.assign(p, mk(), { y: H + 10 });
        const al = p.a * (.6 + .4 * Math.sin(p.t));
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = `rgba(150,205,255,${al})`; ctx.shadowColor = 'rgba(85,184,255,.9)'; ctx.shadowBlur = 8; ctx.fill();
      }
      requestAnimationFrame(loop);
    }
  }

  /* ---------- hero : entrée + mascotte qui se redresse au scroll ---------- */
  const show = $('.hero3__show');
  if (show && window.gsap && !RM) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero3__title .ln', { y: 40, opacity: 0, filter: 'blur(8px)', duration: 1, stagger: .1 })
      .from(['.hero3__txt', '.hero3__cta', '.hero3__proof'], { y: 22, opacity: 0, duration: .8, stagger: .08 }, '-=.6')
      .from('.hero3__stage', { y: 60, opacity: 0, duration: 1.3, clearProps: 'transform' }, '-=.7')
      .from('.ribbon', { yPercent: 140, opacity: 0, duration: 1, stagger: .1 }, '-=1');
    if (window.ScrollTrigger) {
      gsap.fromTo(show, { '--tilt': innerWidth < 760 ? '5deg' : '9deg', '--sc': .97 }, { '--tilt': '0deg', '--sc': 1, ease: 'none',
        scrollTrigger: { trigger: '.hero3__stage', start: 'top 92%', end: 'top 25%', scrub: .6 } });
      gsap.to('.hero3__bg .b3', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.hero3', start: 'top top', end: 'bottom top', scrub: true } });
    }
    if (FINE) {
      const qx = gsap.quickTo(show, 'rotationY', { duration: 1.2, ease: 'power3.out' });
      $('.hero3').addEventListener('pointermove', e => qx((e.clientX / innerWidth - .5) * 6));
      $('.hero3').addEventListener('pointerleave', () => qx(0));
    }
  } else if (show) show.style.setProperty('--tilt', '0deg'), show.style.setProperty('--sc', 1);

  /* ---------- pilule de navigation ---------- */
  const nav = $('.nav3'), pill = $('.nav3__pill');
  if (nav && pill) {
    const go = a => { if (!a) { pill.style.opacity = 0; return; } pill.style.opacity = 1; pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; };
    const active = () => go($('a.is-active', nav));
    $$('a', nav).forEach(a => a.addEventListener('mouseenter', () => go(a)));
    nav.addEventListener('mouseleave', active);
    new MutationObserver(active).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- spotlight au curseur ---------- */
  if (FINE) {
    $$('.spot').forEach(el => el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }));
    const glow = $('.cursor-glow');
    if (glow && !RM) {
      let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, on = false;
      addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; if (!on) { on = true; glow.classList.add('on'); tick(); } }, { passive: true });
      d.addEventListener('pointerleave', () => { glow.classList.remove('on'); });
      function tick() { x += (tx - x) * .14; y += (ty - y) * .14; glow.style.transform = `translate3d(${x}px,${y}px,0)`; requestAnimationFrame(tick); }
    }
  }

  /* ---------- onglets méthode (ARIA + clavier + lecture auto) ---------- */
  const mt = $('.mtabs');
  if (mt) {
    const tabs = $$('[role=tab]', mt), panels = $$('[role=tabpanel]', mt); let cur = 0, timer = null, inView = false;
    const sel = (i, focus) => {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach((t, k) => { const on = k === cur; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      panels.forEach((p, k) => p.hidden = k !== cur);
      // relance l'animation de la barre
      const bar = $('.mtab__bar i', tabs[cur]); if (bar) { bar.style.animation = 'none'; bar.offsetWidth; bar.style.animation = ''; }
      if (focus) tabs[cur].focus();
    };
    const auto = () => { clearInterval(timer); if (!RM && inView && !mt.classList.contains('paused')) timer = setInterval(() => sel(cur + 1), 6000); };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { sel(i); mt.classList.add('paused'); clearInterval(timer); });
      t.addEventListener('keydown', e => {
        const k = e.key; let n = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = cur + 1; else if (k === 'ArrowLeft' || k === 'ArrowUp') n = cur - 1; else if (k === 'Home') n = 0; else if (k === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); mt.classList.add('paused'); clearInterval(timer); sel(n, true); }
      });
    });
    if (RM) mt.classList.add('paused');
    new IntersectionObserver(e => { inView = e[0].isIntersecting; if (inView) { sel(cur); auto(); } else clearInterval(timer); }, { threshold: .35 }).observe(mt);
    mt.addEventListener('mouseenter', () => { mt.classList.add('paused'); clearInterval(timer); });
  }

  /* ---------- vidéos : lecture uniquement à l'écran ---------- */
  const vids = $$('video[data-autoplay]');
  if (vids.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      const v = en.target;
      if (en.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; if (!RM) { const p = v.play(); p && p.catch(() => {}); } }
      else v.pause();
    }), { rootMargin: '200px 0px', threshold: .01 });
    vids.forEach(v => io.observe(v));
  }

  /* ---------- compteurs (valeurs réelles, simple animation d'apparition) ---------- */
  const cnt = $$('[data-count]');
  if (cnt.length && !RM && 'IntersectionObserver' in window) {
    const fmt = (n, dec) => n.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }).replace(/\u202f|\u00a0/g, ' ');
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; io.unobserve(en.target);
      const el = en.target, end = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', dec = (el.dataset.count.split('.')[1] || '').length, final = el.textContent;
      const t0 = performance.now(), dur = 1400;
      const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(end * e, dec) + suf; if (p < 1) requestAnimationFrame(step); else el.textContent = final; };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    cnt.forEach(n => io.observe(n));
  }

  /* ---------- défilement des captures : durée selon la hauteur ---------- */
  $$('.work3__view img').forEach(img => {
    const set = () => { const h = img.naturalHeight / img.naturalWidth * img.clientWidth; if (h) img.style.setProperty('--dur', Math.max(6, Math.min(28, h / 260)).toFixed(1) + 's'); };
    img.complete ? set() : img.addEventListener('load', set);
  });

  /* ---------- signature du fondateur ---------- */
  const q = $('.fd3__quote');
  if (q) { if (RM) q.classList.add('is-in'); else new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { q.classList.add('is-in'); o.disconnect(); } }, { threshold: .5 }).observe(q); }

  /* ---------- fondateur : révélation en plusieurs temps ---------- */
  const fdg = $('.fdg');
  if (fdg && window.gsap && window.ScrollTrigger && !RM) {
    fdg.classList.remove('rv'); fdg.classList.add('is-in');
    const tl = gsap.timeline({ scrollTrigger: { trigger: fdg, start: 'top 75%' }, defaults: { ease: 'power3.out' } });
    tl.from('.fdg__sq--3', { scale: .7, opacity: 0, rotate: 12, duration: 1 })
      .from('.fdg__sq--2', { scale: .75, opacity: 0, rotate: -10, duration: 1 }, '-=.8')
      .fromTo('.fdg__sq--1', { clipPath: 'inset(100% 0 0 0 round 32px)' }, { clipPath: 'inset(0% 0 0 0 round 32px)', duration: 1, ease: 'expo.out' }, '-=.7')
      .fromTo('.fdg__photo', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'expo.out' }, '-=.6')
      .from('.fdg__photo img', { yPercent: 18, scale: 1.08, duration: 1.4 }, '<')
      .fromTo('.fdg__scan', { top: '-22%', opacity: 1 }, { top: '100%', opacity: 0, duration: 1.3, ease: 'power2.inOut', immediateRender: false }, '-=1')
      .from('.fdg__lab', { opacity: 0, scale: .6, duration: .55, stagger: .07, ease: 'back.out(1.8)' }, '-=.9')
      .from('.fdg__tag', { y: 20, opacity: 0, duration: .7 }, '-=.5');
    if (FINE) {
      const rx = gsap.quickTo(fdg, 'rotationY', { duration: 1, ease: 'power3.out' }), ry = gsap.quickTo(fdg, 'rotationX', { duration: 1, ease: 'power3.out' });
      fdg.addEventListener('pointermove', e => { const r = fdg.getBoundingClientRect(); rx(((e.clientX - r.left) / r.width - .5) * 8); ry(-((e.clientY - r.top) / r.height - .5) * 6); });
      fdg.addEventListener('pointerleave', () => { rx(0); ry(0); });
    }
  }
  /* ---------- étiquettes du fondateur : légère orbite au scroll ---------- */
  if (window.gsap && window.ScrollTrigger && !RM) {
    gsap.fromTo('.fdg__orbit', { '--o': '-14deg' }, { '--o': '14deg', ease: 'none', scrollTrigger: { trigger: '.fd3', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.fdg__sq--3', { '--r': '6deg' }, { '--r': '-6deg', ease: 'none', scrollTrigger: { trigger: '.fd3', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.fdg__sq--2', { '--r': '-8deg' }, { '--r': '2deg', ease: 'none', scrollTrigger: { trigger: '.fd3', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.cta3__mascot', { yPercent: 14 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.cta3', start: 'top bottom', end: 'bottom top', scrub: true } });
  }
})();

/* ---------------- compagnon « Forge » ---------------- */
(() => {
  const m = document.getElementById('mochi'); if (!m) return;
  const RM = false; /* Forge reste animé partout (ordinateur, mobile, mode économie) : demande explicite */
  const btn = m.querySelector('.mochi__btn'), bub = m.querySelector('.mochi__bubble'), txt = m.querySelector('.mochi__txt'), acts = m.querySelector('.mochi__acts');
  const rig = m.querySelector('.mochi__rig'), head = m.querySelector('.mochi__head');
  const KEY = 'tf-forge'; let store = {}; try { store = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
  let hideT = 0, lastSay = 0, busy = false;
  const go = id => { const el = document.querySelector(id); if (!el) return; window.TFL ? TFL.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); };
  const A = {
    projets: ['Voir les réalisations', () => go('#projets')],
    contact: ['Parler de mon projet', () => { go('#contact'); setTimeout(() => point('#contact form button[type=submit], #contact .btn--primary'), 900); }, 'pri'],
    formules: ['Les formules', () => go('#formules')],
    methode: ['La méthode', () => go('#methode')],
    hide: ['Me cacher', () => mini(true)],
  };
  function close() { if (bub.hidden) return; bub.classList.add('out'); btn.setAttribute('aria-expanded', 'false'); setTimeout(() => { bub.hidden = true; bub.classList.remove('out'); }, 200); }
  function say(html, actions = [], ms = 6500) {
    if (store.mini) return;
    clearTimeout(hideT); txt.innerHTML = html; acts.innerHTML = '';
    actions.forEach(k => { const [l, f, c] = A[k]; const b = document.createElement('button'); b.type = 'button'; b.textContent = l; if (c) b.className = c; b.addEventListener('click', () => { close(); f(); }); acts.appendChild(b); });
    bub.hidden = false; bub.classList.remove('out'); bub.style.animation = 'none'; bub.offsetWidth; bub.style.animation = '';
    btn.setAttribute('aria-expanded', 'true'); lastSay = Date.now(); hop();
    if (ms) hideT = setTimeout(close, ms);
  }
  function hop() {
    if (RM || !window.gsap) return;
    gsap.fromTo(rig, { y: 0 }, { y: -14, duration: .22, ease: 'power2.out', yoyo: true, repeat: 1, clearProps: 'y' });
  }
  function look(deg) { m.style.setProperty('--look', Math.max(-12, Math.min(12, deg)) + 'deg'); }
  function point(sel) {
    const el = document.querySelector(sel); if (!el) return;
    const r = el.getBoundingClientRect(), h = head.getBoundingClientRect();
    look(Math.atan2(r.top + r.height / 2 - (h.top + h.height * .35), r.left + r.width / 2 - (h.left + h.width / 2)) * 180 / Math.PI * .25);
    el.classList.remove('mo-pulse'); void el.offsetWidth; el.classList.add('mo-pulse');
    setTimeout(() => el.classList.remove('mo-pulse'), 4300);
  }
  function mini(on) {
    store.mini = on; save(); m.classList.toggle('mini', on); close();
    btn.setAttribute('aria-label', on ? 'Faire revenir Forge, votre guide' : 'Forge, votre guide sur le site : ouvrir le menu');
  }
  /* clignements */
  const blink = () => { m.classList.add('blink'); setTimeout(() => m.classList.remove('blink'), 130); if (Math.random() < .2) setTimeout(() => { m.classList.add('blink'); setTimeout(() => m.classList.remove('blink'), 120); }, 260); setTimeout(blink, 2200 + Math.random() * 3800); };
  /* regard : suit le pointeur quand il est proche */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let raf = 0;
    addEventListener('pointermove', e => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const h = head.getBoundingClientRect(); const dx = e.clientX - (h.left + h.width / 2), dy = e.clientY - (h.top + h.height * .35); if (Math.hypot(dx, dy) < 620) look(Math.atan2(dy, Math.abs(dx) + 200) * 180 / Math.PI * .5 * Math.sign(dx || 1)); else look(0); }); }, { passive: true });
  }
  /* inclinaison selon la vitesse de défilement */
  let ly = scrollY, lt = 0, st = 0;
  addEventListener('scroll', () => {
    const now = performance.now(), v = (scrollY - ly) / Math.max(16, now - lt); ly = scrollY; lt = now;
    if (!RM) m.style.setProperty('--lean', Math.max(-7, Math.min(7, v * 4)) + 'deg');
    clearTimeout(st); st = setTimeout(() => m.style.setProperty('--lean', '0deg'), 160);
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 40 && !store.bye) { store.bye = 1; say('Merci pour la visite ! Une question sur votre projet ? Loïc répond par e-mail.', ['contact'], 7000); }
  }, { passive: true });
  /* conseils contextuels : une fois par section, jamais deux bulles trop rapprochées */
  const TIPS = {
    probleme: ['Un beau site ne suffit pas : il faut un <b>parcours</b> qui mène à l’action.'],
    expertises: ['Quatre expertises, à combiner <b>selon votre étape</b>.', ['formules']],
    resultats: ['Des chiffres <b>réels</b>, tels qu’ils apparaissent dans les tableaux de bord.'],
    projets: ['Cliquez sur un projet : chaque page est <b>vraiment navigable</b>.'],
    methode: ['Une méthode claire, <b>étape par étape</b>, de l’audit à la mise en ligne.'],
    'a-propos': ['Voici <b>Loïc</b>, le fondateur du studio.'],
    formules: ['Les prix sont indiqués <b>« à partir de »</b> : chaque projet est chiffré sur mesure.', ['contact']],
    faq: ['Une question ? Les réponses sont <b>juste ici</b>.'],
    contact: ['Décrivez votre projet en quelques lignes : <b>Loïc vous répond par e-mail</b>.'],
  };
  const seen = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => {
    const id = e.target.id; if (!e.isIntersecting || seen.has(id) || store.mini || m.dataset.state !== 'on') return;
    if (window.TFG && TFG.owns(id)) return;
    if (Date.now() - lastSay < 9000 || !bub.hidden) return;
    seen.add(id); const [t, a = []] = TIPS[id]; say(t, a, 5200);
    if (id === 'contact') setTimeout(() => point('#contact form button[type=submit], #contact .btn--primary'), 400);
    if (id === 'formules') setTimeout(() => point('#formules .btn--primary'), 400);
  }), { threshold: .35 });
  /* interactions */
  btn.addEventListener('click', () => {
    if (store.mini) { mini(false); say('Me revoilà ! Où voulez-vous aller ?', ['projets', 'contact', 'formules'], 0); return; }
    if (!bub.hidden && !acts.children.length) { close(); }
    else if (!bub.hidden) close();
    else say('Où voulez-vous aller ?', ['projets', 'avis', 'formules', 'contact', 'chat', 'hide'], 0);
  });
  m.querySelector('.mochi__x').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('pointerdown', e => { if (!m.contains(e.target) && !bub.hidden && !acts.children.length) close(); });
  window.TFMochi = { say, close, point, look, hop, mini, m, bub, btn, A, get store() { return store; } };
  /* entrée */
  const start = () => {
    m.dataset.state = 'on'; if (store.mini) m.classList.add('mini');
    if (!RM && window.gsap) gsap.from(rig, { yPercent: 120, rotate: -12, duration: .9, ease: 'back.out(1.6)' });
    setTimeout(blink, 1500);
    Object.keys(TIPS).forEach(id => { const s = document.getElementById(id); s && io.observe(s); });
    if (!store.mini) setTimeout(() => {
      if (store.met) say('Re-bonjour ! Contents de vous revoir sur le site.', ['projets', 'contact'], 5200);
      else { store.met = 1; save(); say('Salut ! Moi c’est <b>Forge</b>, la mascotte de Tunnel Forge. Je vous fais visiter ?', ['projets', 'contact'], 8000); }
      point('.hero3 .btn--primary');
    }, RM ? 300 : 1100);
  };
  if (document.readyState === 'complete') setTimeout(start, 900); else addEventListener('load', () => setTimeout(start, 900));
})();

/* ===== Réalisations v4 : vitrine (onglets accessibles + défilement auto) ===== */
(() => {
  const sp = document.querySelector('[data-spot]'); if (!sp) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tabs = [...sp.querySelectorAll('[role=tab]')], panels = [...sp.querySelectorAll('[role=tabpanel]')];
  const list = sp.querySelector('.sp__list');
  let cur = 0, timer = null, paused = false, seen = false;
  const DUR = 10000;
  const sel = (i, focus) => {
    cur = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === cur)); t.tabIndex = k === cur ? 0 : -1; });
    panels.forEach((p, k) => { p.hidden = k !== cur; if (k === cur) { p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); } });
    const t = tabs[cur];
    // garde l'onglet actif visible dans la liste sans faire défiler la page
    const lr = list.getBoundingClientRect(), tr = t.getBoundingClientRect();
    if (list.scrollHeight > list.clientHeight + 2) list.scrollTo({ top: list.scrollTop + (tr.top - lr.top) - lr.height / 2 + tr.height / 2, behavior: RM ? 'auto' : 'smooth' });
    if (list.scrollWidth > list.clientWidth + 2) list.scrollTo({ left: list.scrollLeft + (tr.left - lr.left) - 8, behavior: RM ? 'auto' : 'smooth' });
    if (focus) t.focus({ preventScroll: true });
    restart();
  };
  const restart = () => {
    clearTimeout(timer); if (RM || !seen) return;
    sp.classList.remove('is-auto'); void sp.offsetWidth; sp.classList.add('is-auto');
    let left = DUR, start = performance.now();
    const tick = () => { timer = setTimeout(() => { if (paused) { tick(); return; } left -= performance.now() - start; start = performance.now(); if (left <= 0) sel(cur + 1); else tick(); }, 250); };
    tick();
  };
  sp.style.setProperty('--spd', DUR / 1000 + 's');
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => sel(i));
    t.addEventListener('keydown', e => {
      const k = e.key; let n = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') n = cur + 1; else if (k === 'ArrowUp' || k === 'ArrowLeft') n = cur - 1; else if (k === 'Home') n = 0; else if (k === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); sel(n, true); }
    });
  });
  const pause = v => { paused = v; sp.classList.toggle('is-paused', v); };
  sp.addEventListener('pointerenter', () => pause(true)); sp.addEventListener('pointerleave', () => pause(false));
  sp.addEventListener('focusin', () => pause(true)); sp.addEventListener('focusout', e => { if (!sp.contains(e.relatedTarget)) pause(false); });
  document.addEventListener('visibilitychange', () => pause(document.hidden));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => es.forEach(e => { const was = seen; seen = e.isIntersecting; if (seen && !was) restart(); if (!seen) { clearTimeout(timer); sp.classList.remove('is-auto'); } }), { threshold: .35 }).observe(sp);
  }
})();

/* Track 10 : cartes de réalisations — défilement auto quand elles sont visibles (mobile) */
(() => {
  const cards = document.querySelectorAll('.work3'); if (!cards.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-live', e.isIntersecting)), { threshold: .35 });
  cards.forEach(c => io.observe(c));
})();

/* ===== Track 10 B : Forge, guide volant (se pose sur les cartes, montre où cliquer) ===== */
(() => {
  const M = window.TFMochi; if (!M) return;
  const m = M.m, RM = false;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const C = window.TF_CONTACT = Object.assign({ li: 'https://www.linkedin.com/in/lo%C3%AFc-houngninou-596573392', wa: '2290144704154', mail: 'loichoungninou53@gmail.com' }, window.TF_CONTACT || {});
  const canFly = () => innerWidth >= 300; const MOB = () => innerWidth < 900;
  const ICON = {
    li: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.21-3.6.94.96-3.5-.23-.36a9.45 9.45 0 0 1-1.45-5.04c0-5.23 4.26-9.49 9.5-9.49a9.43 9.43 0 0 1 9.49 9.5c0 5.23-4.26 9.49-9.47 9.49zm8.08-17.57A11.35 11.35 0 0 0 12.04.5C5.74.5.62 5.62.62 11.92c0 2.01.53 3.98 1.53 5.71L.5 23.5l6.02-1.58a11.4 11.4 0 0 0 5.46 1.39h.01c6.29 0 11.42-5.12 11.42-11.42 0-3.05-1.19-5.92-3.29-8.07z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m22 7-8.99 5.73a2 2 0 0 1-2.02 0L2 7M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>'
  };
  const waLink = () => C.wa ? 'https://wa.me/' + String(C.wa).replace(/\D/g, '') + '?text=' + encodeURIComponent('Bonjour Loïc, je viens du site Tunnel Forge et j’aimerais parler de mon projet.') : '';
  const stickers = () => '<span class="mo-stk">'
    + `<a class="mo-stk__i mo-stk--li" href="${C.li}" target="_blank" rel="noopener">${ICON.li}<span>LinkedIn</span></a>`
    + (C.wa ? `<a class="mo-stk__i mo-stk--wa" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa}<span>WhatsApp</span></a>` : '')
    + `<a class="mo-stk__i mo-stk--ml" href="mailto:${C.mail}?subject=${encodeURIComponent('Projet — Tunnel Forge')}">${ICON.mail}<span>E-mail</span></a></span>`;
  M.A.chat = ['Discuter en direct', () => setTimeout(() => M.say('Le plus rapide : écrivez directement à <b>Loïc</b>. Il répond lui-même.' + stickers(), [], 0), 60), 'pri'];
  M.A.devis = ['Demander un devis', () => { const b = $('#formules .offer--feat .btn'); b ? b.click() : $('#contact') && $('#contact').scrollIntoView({ behavior: 'smooth' }); }, 'pri'];
  M.A.next = ['Suivante →', () => tourStep(true)];
  M.A.stop = ['J’ai compris', () => { tour.on = false; perch($('#formules .offer--feat'), .82); }];

  /* ---------- moteur de vol ---------- */
  let dock = { l: 16, t: 0, w: 118, h: 180 };
  const measure = () => { const t = m.style.transform; m.style.transform = 'none'; const r = m.getBoundingClientRect(); m.style.transform = t; dock = { l: r.left, t: r.top, w: r.width, h: r.height }; };
  let pos = { x: 0, y: 0, s: 1 }, from = null, t0 = 0, dur = 0, target = null, raf = 0, lastSpark = 0, tilt = 0;
  const goalOf = tg => {
    if (!tg || !tg.el || !canFly()) return { x: 0, y: 0, s: 1 };
    const r = tg.el.getBoundingClientRect(), s = MOB() ? Math.min(tg.s || .78, .66) : (tg.s || .78);
    let ax = r.left + r.width * (tg.fx ?? .9), ay = r.top + (tg.dy ?? 10);
    ax = Math.max(dock.w * s / 2 + 10, Math.min(innerWidth - dock.w * s / 2 - 10, ax));
    ay = Math.max(dock.h * s + 76, Math.min(innerHeight - 8, ay));
    return { x: ax - (dock.l + dock.w / 2), y: ay - (dock.t + dock.h), s };
  };
  const visible = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.bottom > 90 && r.top < innerHeight - 60 && r.width > 0; };
  const spark = () => {
    const r = m.getBoundingClientRect(), d = document.createElement('i');
    d.className = 'mo-spark'; d.style.left = (r.left + r.width * (.35 + Math.random() * .3)) + 'px'; d.style.top = (r.top + r.height * .82) + 'px';
    d.style.setProperty('--dx', (Math.random() * 30 - 15) + 'px'); d.style.setProperty('--sz', (4 + Math.random() * 6) + 'px');
    document.body.appendChild(d); setTimeout(() => d.remove(), 900);
  };
  const frame = now => {
    raf = 0;
    if (target && target.el && !visible(target.el)) setTarget(null);
    const g = goalOf(target);
    let x = g.x, y = g.y, s = g.s, flying = false;
    if (from) {
      const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const arc = Math.sin(Math.PI * k) * Math.min(160, 60 + Math.hypot(g.x - from.x, g.y - from.y) * .18);
      x = from.x + (g.x - from.x) * e; y = from.y + (g.y - from.y) * e - arc; s = from.s + (g.s - from.s) * e;
      const vx = x - pos.x; tilt += (Math.max(-16, Math.min(16, vx * 1.6)) - tilt) * .2;
      flying = k < 1;
      if (flying && now - lastSpark > 38) { lastSpark = now; spark(); }
      if (!flying) { from = null; m.classList.remove('is-flying'); landed(); }
    } else tilt *= .85;
    pos = { x, y, s };
    m.style.setProperty('--s', s.toFixed(3));
    m.style.transform = (Math.abs(x) + Math.abs(y) < .5 && Math.abs(s - 1) < .01 && Math.abs(tilt) < .2) ? '' : `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${tilt.toFixed(2)}deg) scale(${s.toFixed(3)})`;
    m.classList.toggle('is-perched', !!(target && target.el) && !flying);
    m.classList.toggle('flip', dock.l + dock.w / 2 + x + 320 > innerWidth);
    arrowTick();
    if (from || target || Math.abs(tilt) > .2 || arrow.until > now) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  let onLand = null;
  function landed() { M.hop(); if (onLand) { const f = onLand; onLand = null; f(); } }
  function setTarget(tg, cb) {
    const same = tg && target && tg.el === target.el;
    if (same) { if (cb) cb(); return; }
    if (!canFly()) { target = null; if (cb) cb(); kick(); return; }
    if (!tg && !target && !from) { if (cb) cb(); return; }
    from = { ...pos }; const g = goalOf(tg); const dist = Math.hypot(g.x - from.x, g.y - from.y);
    dur = Math.max(650, Math.min(1400, dist * 1.25)); t0 = performance.now();
    target = tg; onLand = cb || null; m.classList.add('is-flying'); M.close(); kick();
  }
  const perch = (el, fx = .9, cb, s) => el ? setTarget({ el, fx, s }, cb) : setTarget(null, cb);

  /* ---------- flèche dessinée vers l'élément à cliquer ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'mo-arrow'); svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = '<defs><marker id="mo-ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#55B8FF"/></marker></defs><path class="mo-arrow__p" marker-end="url(#mo-ah)"/><circle class="mo-arrow__c" r="20"/>';
  document.body.appendChild(svg);
  const ap = svg.querySelector('path'), ac = svg.querySelector('circle');
  const arrow = { el: null, until: 0 };
  function pointAt(el, ms = 4200) {
    if (!el) return; arrow.el = el; arrow.until = performance.now() + ms;
    el.classList.remove('mo-pulse'); void el.offsetWidth; el.classList.add('mo-pulse'); setTimeout(() => el.classList.remove('mo-pulse'), 4300);
    svg.classList.remove('on'); void svg.offsetWidth; svg.classList.add('on'); kick();
  }
  function arrowTick() {
    const now = performance.now();
    if (!arrow.el || now > arrow.until || !visible(arrow.el)) { if (svg.classList.contains('on')) svg.classList.remove('on'); return; }
    const a = m.getBoundingClientRect(), b = arrow.el.getBoundingClientRect();
    const left = b.left + b.width / 2 < a.left + a.width / 2;
    const x1 = left ? a.left + a.width * .2 : a.right - a.width * .2, y1 = a.top + a.height * .45;
    const x2 = Math.max(b.left + 6, Math.min(b.right - 6, x1)), y2c = b.top + b.height / 2;
    const tx = b.left + b.width / 2, ty = y2c;
    const ex = tx + (x1 - tx) * .0, dx = tx - x1, dy = ty - y1, d = Math.hypot(dx, dy) || 1;
    const endX = tx - dx / d * Math.min(34, b.width / 2 + 6), endY = ty - dy / d * Math.min(34, b.height / 2 + 6);
    const cx = (x1 + endX) / 2 - dy * .25, cy = (y1 + endY) / 2 + dx * .25 * (left ? -1 : 1) * -1;
    ap.setAttribute('d', `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`);
    ac.setAttribute('cx', tx.toFixed(1)); ac.setAttribute('cy', ty.toFixed(1)); ac.setAttribute('r', Math.min(46, Math.max(18, Math.min(b.width, b.height) * .6)).toFixed(1));
    void x2; void ex;
  }

  /* ---------- reflet sur les cartes ---------- */
  function sheen(el, read) {
    if (!el) return; let s = el.querySelector(':scope > .mo-sheen');
    if (!s) { s = document.createElement('span'); s.className = 'mo-sheen'; s.setAttribute('aria-hidden', 'true'); el.appendChild(s); if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; }
    s.classList.remove('on'); void s.offsetWidth; s.classList.add('on');
    if (read) { $$('.mo-read').forEach(x => x !== el && x.classList.remove('mo-read')); el.classList.add('mo-read'); }
  }

  /* ---------- scènes ---------- */
  const once = new Set(); const first = k => !once.has(k) && once.add(k);
  let scene = null;
  const tour = { on: false, i: 0, t: 0, done: false };
  const offerTxt = o => { const no = $('.offer__no', o)?.textContent.trim() || '', h = $('h3', o)?.textContent.trim() || '', pr = $('.offer__price b', o)?.textContent.trim() || '', fo = $('.offer__for', o)?.textContent.trim() || ''; return `<small class="mo-k">${no}</small><b>${h}</b> — à partir de <b class="mo-price">${pr}</b>.<br>${fo}`; };
  function tourStep(manual) {
    clearTimeout(tour.t); const offers = $$('#formules .offer'); if (!offers.length) return;
    if (tour.i >= offers.length) { tour.on = false; tour.done = true; const f = $('#formules .offer--feat') || offers[0]; perch(f, .82, () => { sheen(f, true); M.say('Pour vendre en ligne de bout en bout, la <b>Conversion Funnel</b> est le point de départ le plus complet. Chaque prix est ensuite ajusté à votre projet.', ['devis', 'chat'], 9000); pointAt($('.btn', f)); }); return; }
    const o = offers[tour.i++]; tour.on = true;
    perch(o, .84, () => { sheen(o, true); M.say(offerTxt(o), tour.i < offers.length ? ['next', 'stop'] : ['stop'], 0); if (!manual || true) tour.t = setTimeout(() => tour.on && scene === 'formules' && tourStep(), 4600); });
    if (!canFly()) { sheen(o, true); M.say(offerTxt(o), tour.i < offers.length ? ['next', 'stop'] : ['stop'], 0); tour.t = setTimeout(() => tour.on && scene === 'formules' && tourStep(), 4600); }
  }
  const S = {
    projets: {
      tick() {
        const sp = $('#projets .sp'), mid = innerHeight * .5;
        const r = sp && sp.getBoundingClientRect();
        if (r && r.top < mid && r.bottom > mid * .8) {
          const stage = $('#projets .sp__panel:not([hidden]) .sp__desk') || $('#projets .sp__main');
          perch(null, 0, () => { /* reste au dock : ne couvre jamais le rideau avant/après */
            if (first('sp')) { M.say('Chaque aperçu <b>défile tout seul</b>. Changez de projet ' + (innerWidth >= 900 ? 'à gauche' : 'juste au-dessus') + ', puis ouvrez la page complète : elle est vraiment navigable.', [], 6500); pointAt($('#projets .sp__panel:not([hidden]) .sp__cta')); }
          });
          return;
        }
        const cards = $$('#projets .work3'); const hov = cards.find(c => c.matches(':hover'));
        const c = hov || cards.find(c => { const q = c.getBoundingClientRect(); return q.top > 40 && q.top < innerHeight * .55 && q.bottom > 320; });
        if (c) perch(c, .86, () => { if (first('grid')) { M.say('Survolez une carte : le site <b>défile</b>. Un clic ouvre la réalisation.', [], 5200); pointAt($('.work3__go', c) || c); } });
        else perch(null);
      }
    },
    formules: {
      enter() {
        const offers = $$('#formules .offer'); offers.forEach((o, i) => setTimeout(() => sheen(o), 140 * i));
        if (!tour.done && !tour.on) { tour.i = 0; setTimeout(() => scene === 'formules' && tourStep(), 500); }
        else perch($('#formules .offer--feat'), .82);
      },
      tick() { if (!tour.on && tour.done) perch($('#formules .offer--feat'), .82); },
      leave() { tour.on = false; clearTimeout(tour.t); $$('.mo-read').forEach(x => x.classList.remove('mo-read')); }
    },
    contact: {
      enter() {
        if (first('chat')) setTimeout(() => scene === 'contact' && !formTouched && M.say('Deux options : le formulaire ci-contre, ou un message direct à <b>Loïc</b>.' + stickers(), [], 9000), 900);
      },
      tick() {
        const cal = $('#contact .cal'), mid = innerHeight * .55, r = cal && cal.getBoundingClientRect();
        if (r && r.top < mid && r.bottom > innerHeight * .3) {
          perch(cal, .93, () => { if (!pickedDate && first('cal')) askDate(); });
          return;
        }
        perch($('#contact .form'), .95);
      }
    }
  };
  /* formulaire guidé */
  let formTouched = false, pickedDate = false;
  const HINT = {
    nom: 'Votre <b>nom et prénom</b>, pour que Loïc sache à qui il répond.',
    email: 'L’adresse où vous recevrez <b>la réponse</b>. Vérifiez-la bien.',
    entreprise: 'Le nom de votre <b>activité</b> (même si elle démarre).',
    service: 'Pas certain ? Choisissez <b>« Autre »</b>, on en parlera ensemble.',
    budget: 'Une <b>fourchette</b> suffit : rien n’est engagé à ce stade.',
    description: 'Votre objectif, ce que vous avez déjà, vos délais. <b>Trois phrases</b> suffisent.'
  };
  function askDate() {
    M.say('Dernière étape (facultative) : <b>choisissez une date</b> dans le calendrier, puis un horaire pour un appel de 30 minutes.', [], 7000);
    pointAt($('#contact .cal__days button:not([disabled])'));
  }
  const form = $('#contact form');
  if (form) {
    form.addEventListener('focusin', e => {
      const n = e.target.name; if (!HINT[n] || scene !== 'contact') return; formTouched = true;
      const k = 'h-' + n; if (!first(k)) return; M.say(HINT[n], [], 4800);
    });
    form.addEventListener('focusout', e => { if (e.target.name === 'description' && e.target.value.trim().length >= 20 && !pickedDate && first('to-cal')) { const cal = $('#contact .cal'); cal && cal.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); setTimeout(askDate, 900); } });
    form.addEventListener('click', e => {
      if (e.target.closest('.cal__days button:not([disabled])')) { pickedDate = true; setTimeout(() => { M.say('Parfait ! Choisissez maintenant <b>un horaire</b>.', [], 4500); pointAt($('#contact .slots button')); }, 120); }
      else if (e.target.closest('.slots button')) { setTimeout(() => { M.say('Créneau noté. Il ne reste qu’à <b>envoyer</b> votre demande.', [], 5000); pointAt($('#contact form [type=submit]')); }, 120); }
    });
  }

  /* ---------- orchestration ---------- */
  const OWN = new Set(['projets', 'formules', 'contact']);
  window.TFG = { owns: id => OWN.has(id), perch, pointAt, sheen };
  const pick = () => {
    const mid = innerHeight * .5;
    for (const id of OWN) { const s = document.getElementById(id); if (!s) continue; const r = s.getBoundingClientRect(); if (r.top < mid && r.bottom > mid) return id; }
    return null;
  };
  let tq = 0;
  const update = () => {
    tq = 0; if (m.dataset.state !== 'on' || M.store.mini || document.body.classList.contains('menu-open')) { if (target) setTarget(null); return; }
    const id = pick();
    if (id !== scene) { const o = S[scene]; o && o.leave && o.leave(); scene = id; const n = S[id]; n && n.enter && n.enter(); if (!id) setTarget(null); }
    const n = S[scene]; n && n.tick && n.tick();
  };
  const sched = () => { if (!tq) tq = setTimeout(update, 140); };
  addEventListener('scroll', sched, { passive: true });
  addEventListener('resize', () => { const t = target; target = null; m.style.transform = ''; pos = { x: 0, y: 0, s: 1 }; measure(); if (t) setTarget(t); sched(); });
  $$('#projets .work3').forEach(c => c.addEventListener('pointerenter', () => { if (scene === 'projets' && canFly()) perch(c, .86); }));
  const sp = $('#projets .sp'); if (sp) new MutationObserver(() => { if (scene === 'projets' && target && target.el && target.el.closest('.sp')) { const st = $('#projets .sp__panel:not([hidden]) .sp__desk'); st && setTarget({ el: st, fx: .97 }); } }).observe(sp, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
  m.querySelector('.mochi__btn').addEventListener('click', () => { if (target) { setTimeout(() => {}, 0); } });
  const boot = () => { if (m.dataset.state !== 'on') return setTimeout(boot, 400); measure(); update(); };
  if (document.readyState === 'complete') setTimeout(boot, 1500); else addEventListener('load', () => setTimeout(boot, 1500));
})();

/* ===== Track 10 C : devise selon le pays + devis pré-rempli ===== */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sec = $('#formules'); if (!sec) return;
  const EMAIL = 'loichoungninou53@gmail.com';
  const XOF_EUR = 655.957, EUR_USD = 1.10; /* parité fixe FCFA/€ ; taux €/$ indicatif */
  const CUR = { XOF: 'FCFA', EUR: 'EUR (€)', USD: 'USD ($)' };
  const round5 = v => Math.round(v / 5) * 5;
  const conv = (xof, c) => c === 'XOF' ? xof : c === 'EUR' ? round5(xof / XOF_EUR) : round5(xof / XOF_EUR * EUR_USD);
  const fmt = (xof, c) => c === 'XOF' ? new Intl.NumberFormat('fr-FR').format(xof).replace(/\u202f|\u00a0/g, ' ') + ' FCFA'
    : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: c, maximumFractionDigits: 0 }).format(conv(xof, c)).replace(/\u202f|\u00a0/g, ' ');
  const detect = () => {
    let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    const lang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    if (/^Africa\//.test(tz)) return 'XOF';
    if (/^Europe\/|^Atlantic\/(Canary|Madeira|Azores)|^Indian\/(Reunion|Mayotte)|^America\/(Guadeloupe|Martinique|Cayenne)/.test(tz)) return 'EUR';
    if (/^America\/|^Pacific\/Honolulu|^US\//.test(tz)) return 'USD';
    if (/-(BJ|CI|SN|TG|BF|ML|NE|CM|GA|CG|TD|CF|GQ|GN)$/i.test(lang)) return 'XOF';
    if (/-(FR|BE|LU|DE|ES|IT|PT|NL|AT|IE|FI|GR|MC)$/i.test(lang)) return 'EUR';
    if (/-US$/i.test(lang)) return 'USD';
    return 'EUR';
  };
  let cur; try { cur = localStorage.getItem('tf-cur'); } catch (e) {}
  const auto = detect(); if (!CUR[cur]) cur = auto;
  /* prix d'origine en FCFA */
  const prices = $$('.offer__price b', sec); prices.forEach(b => { b.dataset.xof = parseInt(b.textContent.replace(/\D/g, ''), 10) || 0; });
  /* sélecteur */
  const sw = document.createElement('div'); sw.className = 'cur';
  sw.innerHTML = '<span class="cur__l" id="cur-l">Afficher les prix en</span><div class="cur__seg" role="radiogroup" aria-labelledby="cur-l">'
    + Object.keys(CUR).map(k => `<button type="button" role="radio" data-cur="${k}">${CUR[k]}</button>`).join('') + '<i class="cur__thumb" aria-hidden="true"></i></div><span class="cur__auto" aria-live="polite"></span>';
  const head = $('.sec-head', sec); head && head.insertAdjacentElement('afterend', sw);
  const note = document.createElement('p'); note.className = 'cur__note';
  const nt = $('.offers-note div', sec); nt && nt.appendChild(note);
  const budget = $$('#contact .pills input[name=budget]');
  const RANGES = [[0, 200000], [200000, 350000], [350000, 650000], [650000, 0]];
  const apply = (c, user) => {
    cur = c; if (user) { try { localStorage.setItem('tf-cur', c); } catch (e) {} }
    const P = window.TF_PROMO;
    prices.forEach(b => {
      const x = +b.dataset.xof;
      if (P && P.pct) { const v = Math.round(x * (1 - P.pct / 100) / 1000) * 1000; b.innerHTML = `<s>${fmt(x, c)}</s> ${fmt(v, c)}`; b.setAttribute('aria-label', `${fmt(v, c)} au lieu de ${fmt(x, c)}`); }
      else b.textContent = fmt(x, c);
      b.classList.remove('cur-flip'); void b.offsetWidth; b.classList.add('cur-flip'); });
    const btns = $$('[data-cur]', sw); btns.forEach(b => { const on = b.dataset.cur === c; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    const i = Object.keys(CUR).indexOf(c); sw.style.setProperty('--i', i);
    $('.cur__auto', sw).textContent = c === auto ? 'Détecté selon votre région' : '';
    note.textContent = c === 'XOF' ? '' : `Montants en ${c === 'EUR' ? 'euros' : 'dollars'} indicatifs, convertis depuis le franc CFA (1 € = 655,957 FCFA${c === 'USD' ? ', 1 € ≈ 1,10 $' : ''}) et arrondis. Le devis précise le montant exact.`;
    budget.forEach((inp, k) => { const r = RANGES[k]; if (!r) return; const lab = !r[0] ? 'Moins de ' + fmt(r[1], c) : !r[1] ? 'Plus de ' + fmt(r[0], c) : fmt(r[0], c).replace(/ (FCFA|€|\$US|\$)$/, '') + ' – ' + fmt(r[1], c); inp.value = lab; const sp = inp.nextElementSibling; if (sp) sp.textContent = lab; });
    document.dispatchEvent(new CustomEvent('tf:currency', { detail: c }));
  };
  sw.addEventListener('click', e => { const b = e.target.closest('[data-cur]'); b && apply(b.dataset.cur, true); });
  sw.addEventListener('keydown', e => { if (!/Arrow(Left|Right)/.test(e.key)) return; const k = Object.keys(CUR); const n = k[(k.indexOf(cur) + (e.key === 'ArrowRight' ? 1 : k.length - 1)) % k.length]; apply(n, true); $(`[data-cur="${n}"]`, sw).focus(); e.preventDefault(); });
  apply(cur);
  window.TFCur = { get: () => cur, fmt, refresh: () => apply(cur) };

  /* ---------- devis ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dlg = document.createElement('dialog'); dlg.className = 'qd'; dlg.setAttribute('aria-labelledby', 'qd-t');
  dlg.innerHTML = `<form method="dialog" class="qd__in" novalidate>
<button class="qd__x" value="cancel" aria-label="Fermer">×</button>
<p class="qd__k">DEVIS PRÉ-CONFIGURÉ</p><h3 id="qd-t">Votre devis <span class="serif">en 1 minute.</span></h3>
<p class="qd__sub">Vos informations remplissent le devis automatiquement. Téléchargez-le, puis envoyez-le à Loïc pour confirmer le périmètre.</p>
<div class="qd__offer"><span data-q="no"></span><b data-q="name"></b><span class="qd__pr">à partir de <b data-q="price"></b></span></div>
<div class="qd__g">
<label>Nom complet<input name="nom" autocomplete="name" required placeholder="Votre nom et prénom"></label>
<label>E-mail<input name="email" type="email" autocomplete="email" required placeholder="vous@exemple.com"></label>
<label>Entreprise / activité<input name="ent" autocomplete="organization" placeholder="Votre activité"></label>
<label>Pays<input name="pays" autocomplete="country-name" placeholder="Bénin, France…"></label>
<label class="qd__full">Options souhaitées<span class="qd__opts"></span></label>
<label class="qd__full">Précisions (facultatif)<textarea name="msg" rows="3" placeholder="Délais, pages, outils (systeme.io, WordPress…)"></textarea></label>
</div>
<p class="qd__err" role="alert" hidden>Indiquez au moins votre nom et une adresse e-mail valide.</p>
<div class="qd__acts"><button type="button" class="btn btn--primary" data-qa="pdf">Télécharger le devis (PDF)</button><button type="button" class="btn btn--line" data-qa="mail">Envoyer à Loïc</button><button type="button" class="btn btn--line qd__wa" data-qa="wa">WhatsApp</button><button type="button" class="qd__lnk" data-qa="html">ou télécharger en .html</button></div>
<p class="qd__fine">Devis indicatif, valable 30 jours, sans engagement. Le montant final est confirmé après un échange sur votre projet. Votre demande est transmise directement à Loïc (${EMAIL}) ; vous gardez votre exemplaire en PDF.</p>
</form>`;
  document.body.appendChild(dlg);
  const F = $('form', dlg); let offer = null, qn = '';
  const open = card => {
    offer = { no: $('.offer__no', card).textContent.trim(), name: $('h3', card).textContent.trim(), xof: +$('.offer__price b', card).dataset.xof, items: $$('li span', card).map(s => s.textContent.trim().replace(/\.$/, '')), svc: $('[data-service]', card)?.dataset.service || '' };
    $('[data-q=no]', dlg).textContent = offer.no; $('[data-q=name]', dlg).textContent = offer.name; $('[data-q=price]', dlg).textContent = fmt(net(), cur);
    $('.qd__opts', dlg).innerHTML = offer.items.map((t, i) => `<label class="qd__opt"><input type="checkbox" name="opt" value="${esc(t)}" checked><span>${esc(t)}</span></label>`).join('');
    const cf = id => ($('#' + id) || {}).value || '';
    F.nom.value ||= cf('f-nom'); F.email.value ||= cf('f-email'); F.ent.value ||= cf('f-ent');
    if (!F.pays.value) F.pays.value = cur === 'XOF' ? 'Bénin' : '';
    const d = new Date(); qn = 'TF-' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(Math.floor(1000 + Math.random() * 9000));
    $('.qd__err', dlg).hidden = true;
    dlg.showModal(); setTimeout(() => (F.nom.value ? F.email : F.nom).focus(), 60);
    if (window.TFMochi && !window.TFMochi.store.mini) window.TFMochi.say('Je remplis le devis avec vous : <b>nom, e-mail</b>, puis téléchargez-le.', [], 5000);
  };
  const valid = () => { const ok = F.nom.value.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(F.email.value.trim()); $('.qd__err', dlg).hidden = ok; if (!ok) (F.nom.value.trim().length > 1 ? F.email : F.nom).focus(); return ok; };
  const data = () => ({ nom: F.nom.value.trim(), email: F.email.value.trim(), ent: F.ent.value.trim(), pays: F.pays.value.trim(), msg: F.msg.value.trim(), opts: $$('input[name=opt]:checked', F).map(i => i.value) });
  const quoteHTML = q => {
    const d = new Date(), v = new Date(d); v.setDate(v.getDate() + 30);
    const df = x => x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    const alt = cur === 'XOF' ? '' : `<p class="m">Équivalent : ${fmt(offer.xof, 'XOF')} (conversion indicative).</p>`;
    return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Devis ${qn} — Tunnel Forge</title><style>
@page{size:A4;margin:16mm}*{box-sizing:border-box}body{margin:0;font:14px/1.55 "Manrope",system-ui,-apple-system,"Segoe UI",sans-serif;color:#0b1b33;background:#eef3fb}
.p{max-width:800px;margin:24px auto;background:#fff;padding:44px 48px;border-radius:14px;box-shadow:0 20px 60px -30px rgba(11,27,51,.35)}
.h{display:flex;justify-content:space-between;gap:20px;align-items:flex-start;border-bottom:2px solid #0b1b33;padding-bottom:22px}
.lg{display:flex;gap:12px;align-items:center}.lg i{width:42px;height:42px;border-radius:11px;background:#1677ff;display:grid;place-items:center}.lg b{display:block;font-size:17px;letter-spacing:.12em}.lg small{font-size:10px;letter-spacing:.14em;color:#5b6b85}
h1{font-size:30px;margin:0;letter-spacing:-.02em;text-align:right}h1 span{display:block;font-size:12px;letter-spacing:.14em;color:#1677ff;font-weight:700}
.g{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:26px 0}.g div{background:#f5f8fd;border-radius:10px;padding:14px 16px}.g small{display:block;font-size:10.5px;letter-spacing:.14em;color:#5b6b85;font-weight:700;margin-bottom:4px}
table{width:100%;border-collapse:collapse;margin-top:6px}th{font-size:10.5px;letter-spacing:.14em;color:#5b6b85;text-align:left;border-bottom:1px solid #d9e2ef;padding:10px 0}td{padding:12px 0;border-bottom:1px solid #eef2f8;vertical-align:top}td:last-child,th:last-child{text-align:right;white-space:nowrap}
ul{margin:6px 0 0;padding-left:18px;color:#33445f}.t{display:flex;justify-content:flex-end;margin-top:18px}.t div{background:#0b1b33;color:#fff;border-radius:12px;padding:16px 22px;min-width:280px}.t small{display:block;color:#9fb3cf;font-size:11px;letter-spacing:.12em}.t b{font-size:24px}
.m{color:#5b6b85;font-size:12.5px;margin:6px 0 0}.n{margin-top:26px;padding:14px 16px;border:1px dashed #b9c7dc;border-radius:10px;font-size:12.5px;color:#33445f}.f{margin-top:26px;font-size:12px;color:#5b6b85;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
@media print{body{background:#fff}.p{box-shadow:none;margin:0;max-width:none;padding:0}}</style></head><body><div class="p">
<div class="h"><div class="lg"><i><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><rect x="2" y="2.5" width="20" height="4.6" rx="2.3"/><rect x="5.4" y="9.3" width="13.2" height="4.6" rx="2.3"/><rect x="8.8" y="16.1" width="6.4" height="4.6" rx="2.3"/></svg></i><span><b>TUNNEL FORGE</b><small>DIGITAL GROWTH &amp; CONVERSION STUDIO</small></span></div><h1><span>DEVIS INDICATIF</span>${qn}</h1></div>
<div class="g"><div><small>ÉMIS PAR</small><b>Tunnel Forge — Loïc Houngninou</b><br>Cotonou, Bénin<br>${EMAIL}</div><div><small>POUR</small><b>${esc(q.nom)}</b>${q.ent ? '<br>' + esc(q.ent) : ''}<br>${esc(q.email)}${q.pays ? '<br>' + esc(q.pays) : ''}</div>
<div><small>DATE</small>${df(d)}</div><div><small>VALIDITÉ</small>Jusqu’au ${df(v)}</div></div>
<table><thead><tr><th>PRESTATION</th><th>MONTANT</th></tr></thead><tbody><tr><td><b>${esc(offer.no)} · ${esc(offer.name)}</b>${q.opts.length ? '<ul>' + q.opts.map(o => '<li>' + esc(o) + '</li>').join('') + '</ul>' : ''}</td><td>à partir de<br><b>${fmt(offer.xof, cur)}</b></td></tr></tbody></table>
${promoRow()}<div class="t"><div><small>TOTAL INDICATIF (À PARTIR DE)</small><b>${fmt(net(), cur)}</b></div></div>${alt}
${q.msg ? `<div class="n"><b>Précisions du client :</b><br>${esc(q.msg).replace(/\n/g, '<br>')}</div>` : ''}
<div class="n">Ce devis est une base de travail : le montant final dépend du périmètre (nombre de pages, contenus, intégrations). L’hébergement, le nom de domaine, les abonnements logiciels et les dépenses publicitaires sont précisés séparément. Aucun engagement avant validation écrite des deux parties.</div>
<div class="f"><span>Tunnel Forge · ${EMAIL}</span><span>Devis généré depuis le site le ${df(d)}</span></div></div></body></html>`;
  };
  window.TFQuote = { preview: () => quoteHTML(data()) };
  const net = () => { const P = window.TF_PROMO; return P && P.pct ? Math.round(offer.xof * (1 - P.pct / 100) / 1000) * 1000 : offer.xof; };
  const promoRow = () => { const P = window.TF_PROMO; return P && P.pct ? `<table><tbody><tr><td>${esc(P.t)} (−${P.pct} %)</td><td>− ${fmt(offer.xof - net(), cur)}</td></tr></tbody></table>` : ''; };
  const sent = new Set();
  const qText = q => `Référence : ${qn}\nOffre : ${offer.no} · ${offer.name}\nÀ partir de : ${fmt(net(), cur)}${window.TF_PROMO ? ' (' + window.TF_PROMO.t + ' −' + window.TF_PROMO.pct + ' % déduits, au lieu de ' + fmt(offer.xof, cur) + ')' : ''}${cur === 'XOF' ? '' : ' — soit ' + fmt(net(), 'XOF')}\nOptions : ${q.opts.join(', ') || '—'}\nNom : ${q.nom}\nE-mail : ${q.email}\nEntreprise : ${q.ent || '—'}\nPays : ${q.pays || '—'}\nPrécisions : ${q.msg || '—'}`;
  /* envoi automatique à Loïc (FormSubmit) — une fois par devis */
  const sendLoic = async q => {
    if (sent.has(qn)) return true;
    try {
      const r = await fetch('https://formsubmit.co/ajax/' + EMAIL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: `Devis ${qn} — ${offer.name} — ${q.nom}`, _template: 'table', _replyto: q.email, _captcha: 'false', reference: qn, offre: `${offer.no} · ${offer.name}`, montant: fmt(net(), cur), promo: window.TF_PROMO ? `${window.TF_PROMO.t} −${window.TF_PROMO.pct} %` : '—', options: q.opts.join(', ') || '—', nom: q.nom, email: q.email, entreprise: q.ent || '—', pays: q.pays || '—', precisions: q.msg || '—' }) });
      const j = await r.json().catch(() => ({})); const ok = r.ok && String(j.success) !== 'false'; if (ok) sent.add(qn); return ok;
    } catch (e) { return false; }
  };
  const status = (t, ok) => { let n = $('.qd__st', dlg); if (!n) { n = document.createElement('p'); n.className = 'qd__st'; n.setAttribute('role', 'status'); $('.qd__acts', dlg).after(n); } n.textContent = t; n.dataset.ok = ok ? '1' : '0'; };
  /* vrai fichier PDF (jsPDF, chargé à la demande) — fonctionne aussi sur mobile */
  const loadPDF = () => window.jspdf ? Promise.resolve(window.jspdf) : new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = (document.querySelector('script[src*="assets/js/tf3.js"]')?.src || '').replace(/assets\/js\/tf3\.js.*$/, '') + 'assets/vendor/jspdf.umd.min.js'; sc.onload = () => window.jspdf ? res(window.jspdf) : rej(); sc.onerror = rej; document.head.appendChild(sc); });
  const pdfTxt = t => String(t).replace(/[\u202f\u00a0]/g, ' ').replace(/\u2212/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"');
  const buildPDF = (J, q) => {
    const doc = new J.jsPDF({ unit: 'mm', format: 'a4' }), W = 210, M = 18, T = (t, x, y, o) => doc.text(pdfTxt(t), x, y, o);
    const d = new Date(), v = new Date(d); v.setDate(v.getDate() + 30);
    const df = x => x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    const NAVY = [11, 27, 51], BLUE = [22, 119, 255], GREY = [91, 107, 133];
    doc.setFillColor(...BLUE); doc.roundedRect(M, 16, 13, 13, 3, 3, 'F'); doc.setFillColor(255, 255, 255);
    doc.roundedRect(M + 2.6, 18.6, 7.8, 1.9, .9, .9, 'F'); doc.roundedRect(M + 3.9, 21.4, 5.2, 1.9, .9, .9, 'F'); doc.roundedRect(M + 5.2, 24.2, 2.6, 1.9, .9, .9, 'F');
    doc.setTextColor(...NAVY); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); T('TUNNEL FORGE', M + 17, 21.5);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(7); doc.setTextColor(...GREY); T('DIGITAL GROWTH & CONVERSION STUDIO', M + 17, 26);
    doc.setFontSize(8); doc.setTextColor(...BLUE); doc.setFont('helvetica', 'bold'); T('DEVIS INDICATIF', W - M, 19, { align: 'right' });
    doc.setTextColor(...NAVY); doc.setFontSize(17); T(qn, W - M, 27, { align: 'right' });
    doc.setDrawColor(...NAVY); doc.setLineWidth(.6); doc.line(M, 34, W - M, 34);
    const box = (x, y, w, h, lab, lines) => { doc.setFillColor(245, 248, 253); doc.roundedRect(x, y, w, h, 2.5, 2.5, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(7); doc.setTextColor(...GREY); T(lab, x + 5, y + 6.5); doc.setTextColor(...NAVY); doc.setFontSize(9.5); lines.forEach((l, i) => { doc.setFont('helvetica', i === 0 ? 'bold' : 'normal'); T(l, x + 5, y + 12 + i * 4.8); }); };
    const cw = (W - 2 * M - 6) / 2;
    box(M, 40, cw, 34, 'ÉMIS PAR', ['Tunnel Forge — Loïc Houngninou', 'Cotonou, Bénin', EMAIL]);
    box(M + cw + 6, 40, cw, 34, 'POUR', [q.nom, q.ent, q.email, q.pays].filter(Boolean).slice(0, 4));
    box(M, 78, cw, 17, 'DATE', [df(d)]); box(M + cw + 6, 78, cw, 17, 'VALIDITÉ', ['Jusqu\'au ' + df(v)]);
    let y = 106; doc.setFont('helvetica', 'bold'); doc.setFontSize(7); doc.setTextColor(...GREY); T('PRESTATION', M, y); T('MONTANT', W - M, y, { align: 'right' });
    doc.setDrawColor(217, 226, 239); doc.setLineWidth(.3); doc.line(M, y + 2.5, W - M, y + 2.5); y += 9;
    doc.setTextColor(...NAVY); doc.setFontSize(11); T(offer.no + ' · ' + offer.name, M, y); doc.setFontSize(8); doc.setFont('helvetica', 'normal'); doc.setTextColor(...GREY); T('à partir de', W - M, y - 1, { align: 'right' });
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...NAVY); T(fmt(offer.xof, cur), W - M, y + 4.5, { align: 'right' });
    y += 6; doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(51, 68, 95);
    q.opts.forEach(o => { const ls = doc.splitTextToSize(pdfTxt(o), 120); doc.setFillColor(...BLUE); doc.circle(M + 1.5, y - 1.1, .7, 'F'); doc.text(ls, M + 5, y); y += ls.length * 4.6; });
    y += 2; doc.line(M, y, W - M, y); y += 7;
    const P = window.TF_PROMO;
    if (P && P.pct) { doc.setFontSize(9.5); doc.setTextColor(...BLUE); doc.setFont('helvetica', 'bold'); T(P.t + ' (-' + P.pct + ' %)', M, y); T('- ' + fmt(offer.xof - net(), cur), W - M, y, { align: 'right' }); y += 8; }
    doc.setFillColor(...NAVY); doc.roundedRect(W - M - 82, y, 82, 20, 3, 3, 'F'); doc.setTextColor(159, 179, 207); doc.setFontSize(7); T('TOTAL INDICATIF (À PARTIR DE)', W - M - 77, y + 7);
    doc.setTextColor(255, 255, 255); doc.setFontSize(15); T(fmt(net(), cur), W - M - 77, y + 15); y += 26;
    if (cur !== 'XOF') { doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(...GREY); T('Équivalent : ' + fmt(net(), 'XOF') + ' (conversion indicative).', W - M, y, { align: 'right' }); y += 7; }
    const note = (title, body) => { doc.setFont('helvetica', 'normal'); doc.setFontSize(9); const ls = doc.splitTextToSize(pdfTxt(body), W - 2 * M - 10); const h = ls.length * 4.4 + (title ? 11 : 7); doc.setDrawColor(185, 199, 220); doc.setLineDashPattern([1.2, 1], 0); doc.roundedRect(M, y, W - 2 * M, h, 2.5, 2.5, 'S'); doc.setLineDashPattern([], 0); doc.setTextColor(51, 68, 95); let yy = y + 6; if (title) { doc.setFont('helvetica', 'bold'); T(title, M + 5, yy); yy += 5; doc.setFont('helvetica', 'normal'); } doc.text(ls, M + 5, yy); y += h + 5; };
    if (q.msg) note('Précisions du client :', q.msg);
    note('', 'Ce devis est une base de travail : le montant final dépend du périmètre (nombre de pages, contenus, intégrations). L\'hébergement, le nom de domaine, les abonnements logiciels et les dépenses publicitaires sont précisés séparément. Aucun engagement avant validation écrite des deux parties.');
    doc.setFontSize(8); doc.setTextColor(...GREY); T('Tunnel Forge · ' + EMAIL + ' · WhatsApp +229 01 44 70 41 54', M, 284); T('Devis généré depuis le site le ' + df(d), W - M, 284, { align: 'right' });
    return doc;
  };
  const doPDF = async () => { if (!valid()) return; const q0 = data();
    sendLoic(q0).then(ok => status(ok ? 'Devis téléchargé, et transmis à Loïc. Il vous répond sous 24 h ouvrées.' : 'Devis téléchargé. Pensez à l’envoyer à Loïc (bouton « Envoyer à Loïc » ou WhatsApp).', ok));
    try { const J = await loadPDF(); buildPDF(J, q0).save(`Devis-${qn}-Tunnel-Forge.pdf`); }
    catch (e) { const ifr = document.createElement('iframe'); ifr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(ifr); ifr.srcdoc = quoteHTML(q0); ifr.onload = () => { try { ifr.contentWindow.focus(); ifr.contentWindow.print(); } catch (_) { doHTML(); } setTimeout(() => ifr.remove(), 60000); }; } };
  const doHTML = () => { if (!valid()) return; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([quoteHTML(data())], { type: 'text/html' })); a.download = `Devis-${qn}-Tunnel-Forge.html`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); };
  const doMail = async () => { if (!valid()) return; const q = data();
    status('Envoi en cours…', true);
    if (await sendLoic(q)) { status('C’est envoyé ! Loïc a reçu votre devis ' + qn + ' et vous répond sous 24 h ouvrées.', true); return; }
    status('Envoi direct impossible : votre messagerie s’ouvre avec le devis prérempli.', false);
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Demande de devis ' + qn + ' — ' + offer.name + ' — ' + q.nom)}&body=${encodeURIComponent('Bonjour Loïc,\n\nVoici ma demande de devis.\n\n' + qText(q))}`; };
  const doWA = () => { if (!valid()) return; const q = data(); sendLoic(q); const w = (window.TF_CONTACT && TF_CONTACT.wa) || '2290144704154';
    window.open(`https://wa.me/${w}?text=${encodeURIComponent('Bonjour Loïc, voici ma demande de devis depuis le site Tunnel Forge :\n\n' + qText(q))}`, '_blank', 'noopener'); };
  dlg.addEventListener('click', e => { const a = e.target.closest('[data-qa]'); if (a) { e.preventDefault(); ({ pdf: doPDF, html: doHTML, mail: doMail, wa: doWA })[a.dataset.qa](); } else if (e.target === dlg) dlg.close(); });
  $$('.offer [data-service]', sec).forEach(b => b.addEventListener('click', e => { if (typeof dlg.showModal !== 'function') return; e.preventDefault(); const s = document.getElementById('f-service'); if (s) s.value = b.dataset.service; open(b.closest('.offer')); }));
  document.addEventListener('tf:currency', () => { if (dlg.open && offer) $('[data-q=price]', dlg).textContent = fmt(net(), cur); });
})();

/* ===== H. Témoignages vidéo + échange direct ===== */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const d = $('.tvd'), box = d && $('.tvd__box', d);
  if (d) {
    let last = null;
    const close = () => { box.innerHTML = ''; d.open && d.close(); last && last.focus(); };
    $$('[data-tv]').forEach(b => b.addEventListener('click', () => {
      last = b; box.innerHTML = `<iframe src="https://fast.wistia.net/embed/iframe/${b.dataset.tv}?autoPlay=true&playerColor=1677ff" title="Témoignage vidéo d'un client" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
      d.showModal ? d.showModal() : d.setAttribute('open', '');
    }));
    $('.tvd__x', d).addEventListener('click', close);
    d.addEventListener('click', e => { if (e.target === d) close(); });
    d.addEventListener('close', () => { box.innerHTML = ''; });
  }
  const card = $('.dct__card');
  if (card) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { card.classList.add('is-in'); o.disconnect(); } }), { threshold: .35 }).observe(card);
  const wa = $('[data-wa-missing]');
  if (wa) wa.addEventListener('click', e => { e.preventDefault(); const c = $('#contact'); c && c.scrollIntoView({ behavior: 'smooth' }); });

  /* mascotte : attire l'attention sur les témoignages et sur l'échange direct */
  const M = window.TFMochi, G = window.TFG; if (!M || !G) return;
  M.A.avis = ['Voir les projets & engagements', () => { const s = $('#temoignages'); s && s.scrollIntoView({ behavior: 'smooth' }); }];
  const done = new Set(); let busy = 0;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting || done.has(e.target.id)) return;
    const m = M.m; if (!m || m.dataset.state !== 'on' || (M.store && M.store.mini)) return;
    done.add(e.target.id); clearTimeout(busy);
    if (e.target.id === 'temoignages') {
      busy = setTimeout(() => {
        const vis = $$('#temoignages .av:not([aria-hidden])').find(v => { const r = v.getBoundingClientRect(); return r.left > 40 && r.right < innerWidth - 40; });
        $$('#temoignages .av').forEach((v, i) => i < 8 && setTimeout(() => G.sheen(v), 90 * i));
        M.say('Chaque carte = <b>un projet en ligne</b> ou un engagement concret. Touchez un nom pour ouvrir la page.', ['contact'], 8000);
        vis && G.pointAt(vis);
      }, 500);
    } else if (e.target.id === 'discuter') {
      busy = setTimeout(() => { M.say('Le plus rapide pour démarrer : <b>un message direct</b> à Loïc.', ['contact'], 6500); G.pointAt($('#discuter .dct__wa')); }, 600);
    }
  }), { threshold: .4 });
  ['temoignages', 'discuter'].forEach(id => { const s = document.getElementById(id); s && io.observe(s); });
})();


/* ===== I. Forge vivant sur mobile : petites actions quand il attend + réagit au défilement ===== */
(() => {
  const M = window.TFMochi; if (!M || !M.m) return;
  const m = M.m, rig = m.querySelector('.mochi__rig');
  const acts = ['wave', 'hop', 'look', 'spin', 'wave'];
  let last = Date.now(), i = 0;
  const busy = () => m.classList.contains('is-flying') || !M.bub.hidden || (M.store && M.store.mini) || document.hidden;
  setInterval(() => {
    if (busy() || Date.now() - last < 6500) return;
    last = Date.now(); const a = acts[i++ % acts.length];
    if (a === 'hop') M.hop();
    else if (a === 'look') { M.look(-10); setTimeout(() => M.look(10), 600); setTimeout(() => M.look(0), 1300); }
    else { m.classList.remove('mo-wave', 'mo-spin'); void m.offsetWidth; m.classList.add(a === 'wave' ? 'mo-wave' : 'mo-spin'); setTimeout(() => m.classList.remove('mo-wave', 'mo-spin'), 1500); }
  }, 1200);
  /* inclinaison selon la vitesse de défilement (tactile) */
  let ly = scrollY, lt = performance.now(), tm = 0;
  addEventListener('scroll', () => {
    const now = performance.now(), v = (scrollY - ly) / Math.max(16, now - lt); ly = scrollY; lt = now;
    m.style.setProperty('--lean', Math.max(-9, Math.min(9, -v * 6)).toFixed(2) + 'deg'); m.classList.add('mo-scroll');
    clearTimeout(tm); tm = setTimeout(() => { m.style.setProperty('--lean', '0deg'); m.classList.remove('mo-scroll'); }, 180);
    last = Date.now() - 3000;
  }, { passive: true });
  void rig;
})();

/* ===== Tarifs : points du carrousel mobile ===== */
(() => {
  const off = document.querySelector('#formules .offers'); if (!off) return;
  const cards = [...off.querySelectorAll('.offer')]; if (cards.length < 2) return;
  const dots = document.createElement('div'); dots.className = 'of-dots'; dots.setAttribute('role', 'tablist'); dots.setAttribute('aria-label', 'Choisir une formule');
  dots.innerHTML = cards.map((c, i) => `<button type="button" aria-label="Formule ${i + 1}" aria-current="${i === 0}"></button>`).join('');
  off.after(dots);
  const bs = [...dots.children];
  bs.forEach((b, i) => b.addEventListener('click', () => off.scrollTo({ left: cards[i].offsetLeft - (off.clientWidth - cards[i].offsetWidth) / 2, behavior: 'smooth' })));
  let t; off.addEventListener('scroll', () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => { const mid = off.scrollLeft + off.clientWidth / 2; let k = 0, best = 1e9; cards.forEach((c, i) => { const dd = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (dd < best) { best = dd; k = i; } }); bs.forEach((b, i) => b.setAttribute('aria-current', String(i === k))); }); }, { passive: true });
})();

/* ===== Réalisations : moitié visible + « Voir plus » ===== */
(() => {
  const grid = document.querySelector('#projets .works3'); if (!grid) return;
  const LIMIT = 8; let open = false;
  const works = [...grid.querySelectorAll('.work3')];
  const wrap = document.createElement('div'); wrap.className = 'more3';
  wrap.innerHTML = '<button type="button" class="btn btn--primary more3__btn" aria-expanded="false"></button>';
  grid.after(wrap);
  const btn = wrap.firstElementChild;
  const apply = () => {
    const vis = works.filter(w => !w.hidden);
    vis.forEach((w, i) => w.classList.toggle('is-more', !open && i >= LIMIT));
    const rest = vis.length - LIMIT;
    wrap.hidden = rest <= 0 && !open;
    btn.innerHTML = open ? 'Voir moins <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>' : `Voir plus de réalisations <span class="more3__n">+${rest}</span> <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
    btn.setAttribute('aria-expanded', String(open));
    window.ScrollTrigger && ScrollTrigger.refresh();
  };
  btn.addEventListener('click', () => {
    open = !open; apply();
    if (open) { const f = works.filter(w => !w.hidden)[LIMIT]; f && f.classList.add('is-in'); }
    else { const top = grid.getBoundingClientRect().top + scrollY - 120; window.TFL ? TFL.scrollTo(top) : scrollTo({ top, behavior: 'smooth' }); }
  });
  document.querySelectorAll('.chip[data-filter]').forEach(c => c.addEventListener('click', () => setTimeout(() => { open = false; apply(); }, 0)));
  apply();
})();

/* ===== Icônes animées AnimateIcons (MIT) : vraies animations par icône, en boucle sans survol ni tap ===== */
(() => {
  const L = window.TFAI; if (!L) return;
  const players = [];
  document.querySelectorAll('svg[data-ai]').forEach(old => {
    const data = L.icons[old.getAttribute('data-ai')]; if (!data) return;
    const svg = L.renderIcon(data, 24, document);
    ['class', 'aria-hidden', 'role', 'aria-label', 'style'].forEach(a => { const v = old.getAttribute(a); if (v !== null) svg.setAttribute(a, v); });
    svg.classList.add('aic'); svg.removeAttribute('width'); svg.removeAttribute('height');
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

/* ===== Icônes animées : tracé + micro-mouvement (survol PC, apparition/tap mobile) ===== */
(() => {
  const SEL = '.pcard__ic,.xcard__ic,.wcard__ic,.mpanel__ic,.band3__ic,.fdg__lab,.ok-ico,.dct__ic,.exp__ic,.btn .hi,.chip .hi,.qd__wa svg,[class*="__ic"]';
  const boxes = [...new Set([...document.querySelectorAll(SEL)])].filter(b => b.querySelector('svg') || b.tagName === 'svg');
  if (!boxes.length) return;
  const MOTIONS = ['ic-pop', 'ic-wiggle', 'ic-float', 'ic-tilt', 'ic-pulse'];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(hover: none)').matches;
  boxes.forEach((b, i) => {
    b.classList.add('icx', MOTIONS[i % MOTIONS.length]);
    if (!b.querySelector('.aic') && !b.classList.contains('aic')) b.querySelectorAll('path,circle,rect,line,polyline,polygon,ellipse').forEach(p => p.setAttribute('pathLength', '1'));
  });
  if (reduce) return;
  const play = b => { b.classList.remove('is-play'); void b.offsetWidth; b.classList.add('is-play'); };
  boxes.forEach(b => b.addEventListener('animationend', e => { if (e.target === b) b.classList.remove('is-play'); }));
  const host = b => b.closest('article,.band3__item,.mpanel,.xcard,.wcard,.pcard,a,button,li,.dct__card') || b;
  boxes.forEach(b => {
    const h = host(b);
    h.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') play(b); });
    h.addEventListener('click', () => touch && play(b));
  });
  // apparition à l'écran (mobile surtout, mais aussi PC au premier passage)
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const b = e.target;
    setTimeout(() => play(b), 120 + (+b.dataset.icd || 0));
    if (!touch) io.unobserve(b);
  }), { threshold: .6 });
  boxes.forEach((b, i) => { b.dataset.icd = (i % 4) * 90; b.style.setProperty('--icd', -(i * .7 % 5).toFixed(2) + 's'); io.observe(b); });
  // relance automatique (PC + mobile) : les icônes visibles rejouent leur animation sans interaction
  {
    const vis = new Set();
    const io2 = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)), { threshold: .6 });
    boxes.forEach(b => io2.observe(b));
    setInterval(() => { if (document.hidden) return; const v = [...vis].sort(() => Math.random() - .5).slice(0, 4); v.forEach((b, i) => setTimeout(() => play(b), i * 320)); }, 3800);
  }
})();

/* ===== Thème saisonnier 100 % automatique (date du visiteur, aucune intervention) =====
   Test : ?season=noel|nouvel-an|vodun|valentin|paques|tabaski|independance|black-friday|none   ou   ?date=2026-12-30 */
(() => {
  const d = document, root = d.documentElement, P = new URLSearchParams(location.search);
  const q = P.get('season'), qd = P.get('date');
  const now = qd && /^\d{4}-\d{2}-\d{2}$/.test(qd) ? new Date(qd + 'T10:00:00') : new Date();
  const Y = now.getFullYear();
  const D = (y, m, dd) => new Date(y, m - 1, dd);
  const add = (dt, n) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
  const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, e = Math.floor(b / 4), f = b % 4, g = Math.floor((b + 8) / 25), h = Math.floor((b - g + 1) / 3), i = (19 * a + b - e - h + 15) % 30, k = Math.floor(c / 4), l = c % 4, L = (32 + 2 * f + 2 * k - i - l) % 7, m = Math.floor((a + 11 * i + 22 * L) / 451), mo = Math.floor((i + L - 7 * m + 114) / 31), da = ((i + L - 7 * m + 114) % 31) + 1; return D(y, mo, da); };
  /* Tabaski (Aïd el-Kébir) : dates officielles estimées, ajustées d'un jour selon l'observation de la lune */
  const TABASKI = { 2026: D(2026, 5, 27), 2027: D(2027, 5, 17), 2028: D(2028, 5, 5), 2029: D(2029, 4, 24), 2030: D(2030, 4, 13), 2031: D(2031, 4, 2), 2032: D(2032, 3, 22), 2033: D(2033, 3, 11), 2034: D(2034, 3, 1), 2035: D(2035, 2, 18) };
  const blackFriday = y => { const n1 = D(y, 11, 1), th = add(n1, (4 - n1.getDay() + 7) % 7 + 21); return add(th, 1); };
  const NY = now.getMonth() === 11 ? Y + 1 : Y; /* année qui commence */
  const sv = b => `<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">${b}</svg>`;
  const IC = {
    tree: sv('<path d="M12 2l3.2 5H13.6l3.9 5.5h-2.3L19 18H5l3.8-5.5H6.5L10.4 7H8.8z" fill="#3ddc84"/><rect x="10.6" y="18" width="2.8" height="4" rx=".6" fill="#c07a4a"/><circle cx="12" cy="2.6" r="1.7" fill="#ffd56b"/>'),
    star: sv('<path d="M12 2l2.6 6.6L21.5 9l-5.3 4.5L18 21l-6-3.8L6 21l1.8-7.5L2.5 9l6.9-.4z" fill="#ffd56b"/>'),
    heart: sv('<path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.6 4.5c2.1 0 3.5 1.2 4.4 2.6.9-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.8 4.2 7.2C19.5 16.4 12 21 12 21z" fill="#ff8fb1"/>'),
    moon: sv('<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" fill="#ffd56b"/>'),
    flag: sv('<rect x="2" y="5" width="7" height="14" fill="#008751"/><rect x="9" y="5" width="13" height="7" fill="#fcd116"/><rect x="9" y="12" width="13" height="7" fill="#e8112d"/>'),
    bolt: sv('<path d="M13 2L4 14h6l-1 8 9-12h-6z" fill="#ffe14d"/>'),
    egg: sv('<path d="M12 2c4 0 7 6.5 7 11a7 7 0 01-14 0C5 8.5 8 2 12 2z" fill="#9be7c4"/><path d="M5.6 12.5l2.4-1.6 2 1.6 2-1.6 2 1.6 2-1.6 2.4 1.6" fill="none" stroke="#fff" stroke-width="1.4"/>'),
    drum: sv('<ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="#f2c14e"/><path d="M5 6.5v9c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9v-9" fill="#b5653f"/><path d="M5.5 9l13 6M18.5 9l-13 6" stroke="#f2c14e" stroke-width="1.2"/>'),
  };
  /* Remises : minimum 20 % */
  const S = [
    { id: 'noel', from: D(Y, 12, 1), to: D(Y, 12, 26), pct: 20, t: 'Offre de Noël', s: 'Sur toutes les formules, pour tout projet confirmé avant le 26 décembre.', ic: IC.tree },
    { id: 'nouvel-an', from: D(Y, 12, 27), to: D(Y + 1, 1, 6), pct: 20, t: `Offre Nouvel An ${NY}`, s: `Lancez ${NY} avec un site ou un tunnel qui vend.`, ic: IC.star },
    { id: 'nouvel-an', from: D(Y - 1, 12, 27), to: D(Y, 1, 6), pct: 20, t: `Offre Nouvel An ${Y}`, s: `Lancez ${Y} avec un site ou un tunnel qui vend.`, ic: IC.star },
    { id: 'vodun', from: D(Y, 1, 7), to: D(Y, 1, 12), pct: 20, t: 'Fête du Vodun', s: 'Pour célébrer le 10 janvier, une remise sur toutes les formules.', ic: IC.drum },
    { id: 'valentin', from: D(Y, 2, 7), to: D(Y, 2, 15), pct: 20, t: 'Offre Saint-Valentin', s: 'Pour les marques qui veulent se faire aimer de leurs clients.', ic: IC.heart },
    { id: 'paques', from: add(easter(Y), -6), to: add(easter(Y), 1), pct: 20, t: 'Offre de Pâques', s: 'Une semaine de remise sur toutes les formules.', ic: IC.egg },
    ...(TABASKI[Y] ? [{ id: 'tabaski', from: add(TABASKI[Y], -5), to: add(TABASKI[Y], 2), pct: 20, t: 'Offre Tabaski', s: 'Bonne fête ! Une remise sur toutes les formules pendant la fête.', ic: IC.moon }] : []),
    { id: 'independance', from: D(Y, 7, 25), to: D(Y, 8, 2), pct: 20, t: 'Fête de l’Indépendance', s: 'Pour le 1er août, une remise pour les projets béninois et africains.', ic: IC.flag },
    { id: 'black-friday', from: add(blackFriday(Y), -4), to: add(blackFriday(Y), 3), pct: 30, t: 'Black Friday', s: 'La plus forte remise de l’année, jusqu’au Cyber Monday.', ic: IC.bolt },
  ];
  const today = D(now.getFullYear(), now.getMonth() + 1, now.getDate());
  const cur = q === 'none' ? null : (q ? S.find(x => x.id === q && (x.id !== 'nouvel-an' || x.to >= today)) || S.find(x => x.id === q) : S.find(x => today >= x.from && today <= x.to));
  if (!cur) return;
  const end = new Date(cur.to.getFullYear(), cur.to.getMonth(), cur.to.getDate(), 23, 59, 59);
  root.classList.add('season', 'season-' + cur.id);
  window.TF_PROMO = { pct: cur.pct, t: cur.t, id: cur.id, to: end };
  const fmtD = dt => dt.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  const NS = 'http://www.w3.org/2000/svg';

  /* guirlande lumineuse en festons (SVG), recalculée à la largeur */
  /* guirlande en festons (SVG), recalculée à la largeur ; décor différent selon la fête */
  const HANG = {
    bulb: { str: '#1f5a3a', step: 34, cols: ['#ff4d4d', '#ffd56b', '#3ddc84', '#5aa9ff', '#ff7ac8'], el: c => `<rect x="-2.6" y="-1" width="5.2" height="4.6" rx="1.2" fill="#24372b"/><ellipse class="b" cx="0" cy="9" rx="4.6" ry="7" fill="${c}" style="color:${c}"/><ellipse cx="-1.5" cy="6.6" rx="1.3" ry="2.2" fill="#fff" opacity=".75"/>` },
    heart: { str: '#d6336c', step: 40, cols: ['#ff4d8d', '#ff8fb1', '#ffffff', '#e64980'], el: c => `<line x1="0" y1="0" x2="0" y2="5" stroke="#d6336c" stroke-width="1"/><path class="b" style="color:${c}" d="M0 19s-8-4.9-8-10.2C-8 5.6-5.6 4-3.6 4-1.9 4-.7 5-.0 6.2.7 5 1.9 4 3.6 4 5.6 4 8 5.6 8 8.8 8 14.1 0 19 0 19z" fill="${c}"/>` },
    egg: { str: '#7fb89f', step: 38, cols: ['#ffd56b', '#9be7c4', '#ffb3c7', '#a5c8ff', '#ffe08a'], el: c => `<line x1="0" y1="0" x2="0" y2="4" stroke="#7fb89f" stroke-width="1"/><path class="b" style="color:${c}" d="M0 4c4 0 7 6 7 10.5a7 7 0 01-14 0C-7 10-4 4 0 4z" fill="${c}"/><path d="M-6.4 13l2.2-1.6 2.1 1.6 2.1-1.6 2.1 1.6 2.1-1.6 2.2 1.6" fill="none" stroke="#fff" stroke-width="1.2"/>` },
    lantern: { str: '#c9a227', step: 54, cols: ['#ffd56b', '#ffe9a8', '#f2b84b'], el: c => `<line x1="0" y1="0" x2="0" y2="5" stroke="#c9a227" stroke-width="1"/><path d="M-4 5h8l1 3h-10z" fill="#c9a227"/><path class="b" style="color:${c}" d="M-6 8h12l-1.6 13H-4.4z" fill="${c}" opacity=".95"/><path d="M-6 8h12M-4.4 21h8.8" stroke="#8a6a12" stroke-width="1.2"/><path d="M-2 8v13M2 8v13" stroke="#b8860b" stroke-width=".7" opacity=".7"/><path d="M-3 21h6l-3 4z" fill="#c9a227"/>` },
    pennant: { str: '#ffffff', step: 30, cols: ['#008751', '#fcd116', '#e8112d'], el: c => `<path class="b" style="color:${c}" d="M-9 0h18L0 18z" fill="${c}"/>` },
    bead: { str: '#6b3a1a', step: 22, cols: ['#f6ead2', '#c27a1a', '#2b3a8c', '#f6ead2', '#7a3e12'], el: (c, k) => k % 2 ? `<circle class="b" style="color:${c}" cx="0" cy="3" r="4" fill="${c}"/>` : `<ellipse cx="0" cy="5" rx="4.4" ry="6" fill="#f6ead2" stroke="#b08a5a" stroke-width=".8"/><path d="M0 0.5v9" stroke="#8a6a3a" stroke-width="1.1"/>` },
  };
  const lights = (host, sag, kind = 'bulb') => {
    const K = HANG[kind] || HANG.bulb;
    const svg = d.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ssn-lights ssn-lights--' + kind); svg.setAttribute('aria-hidden', 'true'); host.appendChild(svg);
    const draw = () => {
      const W = Math.round(host.getBoundingClientRect().width); if (!W) return;
      const n = Math.max(1, Math.round(W / 300)), seg = W / n, H = sag + 40;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
      let p = ''; for (let i = 0; i < n; i++) p += `M${i * seg} 4 Q${i * seg + seg / 2} ${sag * 2} ${(i + 1) * seg} 4 `;
      let out = `<path d="${p}" fill="none" stroke="${K.str}" stroke-width="2.2" stroke-linecap="round"/>`;
      svg.innerHTML = out;
      const path = svg.querySelector('path'); const LL = path.getTotalLength();
      for (let s = K.step / 2, k = 0; s < LL; s += K.step, k++) {
        const pt = path.getPointAtLength(s), c = K.cols[k % K.cols.length];
        out += `<g transform="translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})" style="--k:${k % 7}">${K.el(c, k)}</g>`;
      }
      svg.innerHTML = out;
    };
    draw(); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 150); });
  };
  /* capuchon de neige (SVG) */
  const snowCap = (seed) => {
    let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    let p = 'M0 0H400V7'; let x = 400;
    while (x > 0) { const w = 18 + r() * 34, h = 6 + r() * 12; const nx = Math.max(0, x - w); p += `C${(x - w * .2).toFixed(1)} 7 ${(x - w * .25).toFixed(1)} ${(7 + h).toFixed(1)} ${(x - w / 2).toFixed(1)} ${(7 + h).toFixed(1)}S${(nx + w * .2).toFixed(1)} 7 ${nx.toFixed(1)} 7`; x = nx; }
    p += 'Z';
    return `<svg class="ssn-cap" viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true"><path d="${p}" fill="#fff"/><path d="${p}" fill="url(#ssnCapG)"/></svg>`;
  };
  const BOW = `<svg class="ssn-bow" viewBox="0 0 120 80" aria-hidden="true"><defs><linearGradient id="ssnBowG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a3"/><stop offset=".5" stop-color="#e9b949"/><stop offset="1" stop-color="#a8761c"/></linearGradient></defs><path d="M60 38C44 14 14 8 12 26s28 20 48 12z" fill="url(#ssnBowG)"/><path d="M60 38C76 14 106 8 108 26S80 46 60 38z" fill="url(#ssnBowG)"/><path d="M56 40l-16 36 10-4 6 8 6-38zM64 40l16 36-10-4-6 8-6-38z" fill="#c8932a"/><circle cx="60" cy="38" r="9" fill="#f5cf6a" stroke="#a8761c" stroke-width="1.5"/></svg>`;

  const go = () => {
    const sec = d.getElementById('formules'), off = sec && sec.querySelector('.offers');
    if (off) {
      /* barre promo + compte à rebours */
      const bar = d.createElement('div'); bar.className = 'ssn-bar';
      bar.innerHTML = `<span class="ssn-bar__ic">${cur.ic}</span><div class="ssn-bar__txt"><b>${cur.t} <span class="ssn-bar__pct">−${cur.pct} %</span></b><span>${cur.s}</span></div><div class="ssn-cd" role="timer" aria-label="Fin de l’offre le ${fmtD(cur.to)}"><span><b data-u="d">0</b><small>jours</small></span><span><b data-u="h">0</b><small>h</small></span><span><b data-u="m">0</b><small>min</small></span><span><b data-u="s">0</b><small>s</small></span></div>`;
      off.parentNode.insertBefore(bar, off);
      const U = k => bar.querySelector(`[data-u=${k}]`);
      const tick = () => { let t = Math.max(0, end - Date.now()) / 1000; const dd = Math.floor(t / 86400); t -= dd * 86400; const hh = Math.floor(t / 3600); t -= hh * 3600; const mm = Math.floor(t / 60), ss = Math.floor(t - mm * 60); U('d').textContent = dd; U('h').textContent = String(hh).padStart(2, '0'); U('m').textContent = String(mm).padStart(2, '0'); U('s').textContent = String(ss).padStart(2, '0'); };
      if (end <= Date.now()) { const c = bar.querySelector('.ssn-cd'); c && (c.hidden = true); }
      tick(); setInterval(() => { if (!d.hidden) tick(); }, 1000);
      off.classList.add('ssn-offers');
      const HK = { noel: 'bulb', valentin: 'heart', paques: 'egg', tabaski: 'lantern', independance: 'pennant', vodun: 'bead' }[cur.id];
      if (HK) { const lw = d.createElement('div'); lw.className = 'ssn-lightwrap'; off.parentNode.insertBefore(lw, off); lights(lw, 26, HK); }
      bar.insertAdjacentHTML('beforeend', '<span class="ssn-bar__deco" aria-hidden="true"></span>');
      if (cur.id === 'nouvel-an') off.insertAdjacentHTML('afterbegin', `<span class="ssn-year" aria-hidden="true">${cur.t.match(/\d{4}/)[0]}</span>`);
      const cards = [...off.querySelectorAll('.offer')];
      cards.forEach((o, i) => {
        o.insertAdjacentHTML('afterbegin', `<span class="ssn-tag" aria-hidden="true"><i></i><b>−${cur.pct}%</b></span>`);
        if (cur.id === 'noel') { o.insertAdjacentHTML('afterbegin', snowCap(7 + i * 13)); if (o.classList.contains('offer--feat')) o.insertAdjacentHTML('afterbegin', BOW); }
        if (cur.id === 'nouvel-an') o.insertAdjacentHTML('afterbegin', '<span class="ssn-foil" aria-hidden="true"></span>');
        if (!['noel', 'nouvel-an'].includes(cur.id)) o.insertAdjacentHTML('afterbegin', `<span class="ssn-band ssn-band--${cur.id}" aria-hidden="true">${cur.id === 'black-friday' ? '<i>BLACK FRIDAY · −30 % · BLACK FRIDAY · −30 % · BLACK FRIDAY · −30 % ·</i>' : ''}</span>`);
        const pr = o.querySelector('.offer__price'); if (pr) pr.insertAdjacentHTML('afterend', '<p class="ssn-save"></p>');
      });
      if (!d.getElementById('ssnCapDefs')) d.body.insertAdjacentHTML('beforeend', '<svg id="ssnCapDefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="ssnCapG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#d6e4f5"/></linearGradient></defs></svg>');
      const saves = () => cards.forEach(o => { const b = o.querySelector('.offer__price b'), sv = o.querySelector('.ssn-save'); if (!b || !sv || !window.TFCur) return; const x = +b.dataset.xof, v = Math.round(x * (1 - cur.pct / 100) / 1000) * 1000; sv.innerHTML = `Vous économisez <b>${TFCur.fmt(x - v, TFCur.get())}</b>`; });
      window.TFCur && TFCur.refresh(); saves(); d.addEventListener('tf:currency', () => setTimeout(saves, 0));
      /* confettis dorés à l'arrivée sur les tarifs (Nouvel An) */
      if (cur.id === 'nouvel-an' && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); burst(off); } }, { threshold: .35 }); io.observe(off);
      }
    }
    /* message du formulaire */
    d.querySelectorAll('#contact textarea').forEach(t => { if (!t.value) t.placeholder = (t.placeholder || '') + ` — ${cur.t} : −${cur.pct} % appliqués à votre devis.`; });
    /* Forge annonce l'offre (sinon petite carte) */
    let seen = false; try { seen = sessionStorage.getItem('tf-ssn-' + cur.id); } catch (e) {}
    setTimeout(() => {
      if (seen) return; try { sessionStorage.setItem('tf-ssn-' + cur.id, 1); } catch (e) {}
      const M = window.TFMochi;
      if (M && !M.store.mini) { M.say(`<b>${cur.t}</b> : −${cur.pct} % sur toutes les formules jusqu’au ${fmtD(cur.to)}.`, ['formules'], 8000); return; }
      const c = d.createElement('aside'); c.className = 'ssn-card'; c.setAttribute('aria-label', cur.t);
      c.innerHTML = `<button class="ssn-card__x" type="button" aria-label="Fermer">×</button><span class="ssn-card__ic">${cur.ic}</span><b>${cur.t} · −${cur.pct} %</b><a href="#formules" class="ssn-card__go">Voir les formules →</a>`;
      d.body.appendChild(c); requestAnimationFrame(() => c.classList.add('in'));
      const close = () => { c.classList.remove('in'); setTimeout(() => c.remove(), 400); };
      c.querySelector('.ssn-card__x').onclick = close; c.querySelector('.ssn-card__go').onclick = close; setTimeout(close, 12000);
    }, 4500);
    /* neige légère (Noël) / paillettes dorées (Nouvel An) */
    const PT = { noel: 'dot', 'nouvel-an': 'dot', valentin: 'heart', paques: 'petal', tabaski: 'star', independance: 'rect', vodun: 'dot', 'black-friday': 'bolt' }[cur.id];
    if (PT) {
      const cv = d.createElement('canvas'); cv.className = 'ssn-snow'; cv.setAttribute('aria-hidden', 'true'); d.body.appendChild(cv);
      const x = cv.getContext('2d'); let W, H, Pp = [];
      const rs = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; const n = Math.round(Math.min(cur.id === 'noel' || cur.id === 'nouvel-an' ? 60 : 22, W / 24)); Pp = Array.from({ length: n }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + .6 + (cur.id === 'noel' || cur.id === 'nouvel-an' ? 0 : 1.2), v: Math.random() * .45 + .2, w: Math.random() * 6.28, ci: i })); };
      rs(); addEventListener('resize', rs);
      const PAL = { noel: ['255,255,255'], 'nouvel-an': ['255,214,107'], valentin: ['255,105,150', '255,170,195'], paques: ['255,213,107', '155,231,196', '255,179,199'], tabaski: ['255,214,107', '255,240,200'], independance: ['0,135,81', '252,209,22', '232,17,45'], vodun: ['242,193,78', '246,234,210'], 'black-friday': ['255,225,77'] }[cur.id];
      const col = PAL[0];
      const drawP = (p, a) => { const c = PAL[p.ci % PAL.length]; x.fillStyle = `rgba(${c},${a})`; x.save(); x.translate(p.x, p.y); x.rotate(p.w); const r = p.r * 2.2;
        if (PT === 'heart') { x.beginPath(); x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.6, -r * .2, -r * .7, -r * 1.3, 0, -r * .4); x.bezierCurveTo(r * .7, -r * 1.3, r * 1.6, -r * .2, 0, r * .9); x.fill(); }
        else if (PT === 'petal') { x.beginPath(); x.ellipse(0, 0, r * .55, r, 0, 0, 6.283); x.fill(); }
        else if (PT === 'star') { x.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .42 : r, an = i * Math.PI / 5; x.lineTo(Math.sin(an) * rr, -Math.cos(an) * rr); } x.closePath(); x.fill(); }
        else if (PT === 'rect') { x.fillRect(-r * .6, -r * .3, r * 1.2, r * .6); }
        else if (PT === 'bolt') { x.beginPath(); x.moveTo(r * .2, -r); x.lineTo(-r * .55, r * .15); x.lineTo(-r * .05, r * .15); x.lineTo(-r * .25, r); x.lineTo(r * .55, -r * .15); x.lineTo(r * .05, -r * .15); x.closePath(); x.fill(); }
        else { x.beginPath(); x.arc(0, 0, p.r, 0, 6.283); x.fill(); }
        x.restore(); };
      const loop = () => { if (!d.hidden) { x.clearRect(0, 0, W, H); Pp.forEach(p => { p.y += p.v; p.w += .01; p.x += Math.sin(p.w) * .3; if (p.y > H) { p.y = -4; p.x = Math.random() * W; } drawP(p, PT === 'dot' ? .3 + p.r / 6 : .55); }); } requestAnimationFrame(loop); };
      loop();
    }
  };
  function burst(el) {
    const r = el.getBoundingClientRect(), cv = d.createElement('canvas'); cv.className = 'ssn-confetti'; cv.setAttribute('aria-hidden', 'true'); d.body.appendChild(cv);
    const W = cv.width = innerWidth, H = cv.height = innerHeight, x = cv.getContext('2d'), cols = ['#ffd56b', '#fff3c4', '#e9b949', '#ffffff', '#5aa9ff'];
    const Pp = Array.from({ length: 140 }, () => ({ x: r.left + r.width / 2, y: Math.max(40, r.top), vx: (Math.random() - .5) * 14, vy: -Math.random() * 12 - 4, s: Math.random() * 6 + 3, a: Math.random() * 6.28, va: (Math.random() - .5) * .3, c: cols[Math.floor(Math.random() * cols.length)] }));
    let f = 0; const loop = () => { x.clearRect(0, 0, W, H); Pp.forEach(p => { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }); if (++f < 150) requestAnimationFrame(loop); else cv.remove(); };
    loop();
  }
  d.readyState === 'loading' ? d.addEventListener('DOMContentLoaded', go) : go();
})();
