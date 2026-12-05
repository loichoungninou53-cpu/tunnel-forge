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
