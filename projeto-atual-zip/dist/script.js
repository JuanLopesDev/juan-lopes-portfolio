(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Ano no rodapé */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* Menu mobile */
  const toggle = $('.menu-toggle');
  const nav = $('#nav');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('open', open);
  };
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !e.target.closest('.header-inner')) setMenu(false);
  });

  /* Header, barra de progresso e linhas do tempo (um único listener de scroll) */
  const header = $('.site-header');
  const bar = $('.progress span');
  const timelines = $$('[data-timeline]');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    timelines.forEach((t) => {
      const r = t.getBoundingClientRect();
      const p = (innerHeight * 0.65 - r.top) / r.height;
      t.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* Revelar ao rolar */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* Link ativo no menu */
  const links = $$('.nav-list a');
  const sections = $$('main section[id]').filter((s) => links.some((l) => l.hash === `#${s.id}`));
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('is-active', l.hash === `#${en.target.id}`));
    }), { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach((s) => so.observe(s));
  }

  /* Digitação alternando funções */
  const typed = $('#typed');
  if (typed && !reduced) {
    const phrases = ['Desenvolvedor Full Stack', 'Focado em .NET e APIs', 'Apaixonado por interfaces', 'Aprendendo e evoluindo todo dia'];
    let p = 0, i = phrases[0].length, deleting = true;
    const tick = () => {
      const word = phrases[p];
      typed.textContent = word.slice(0, i);
      if (!deleting && i === word.length) { deleting = true; return setTimeout(tick, 2200); }
      if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; return setTimeout(tick, 350); }
      i += deleting ? -1 : 1;
      setTimeout(tick, deleting ? 28 : 65);
    };
    setTimeout(tick, 4500);
  }

  /* Contadores */
  const counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduced) {
    counters.forEach((c) => { c.textContent = '0'; });
    const co = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      co.unobserve(en.target);
      const end = +en.target.dataset.count, t0 = performance.now(), dur = 1400;
      const step = (now) => {
        const k = Math.min((now - t0) / dur, 1);
        en.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  /* Spotlight que segue o mouse nos cards */
  $$('[data-spot]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  if (finePointer && !reduced) {
    /* Inclinação 3D */
    $$('[data-tilt]').forEach((el) => {
      const max = el.classList.contains('skill') ? 5 : 9;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    /* Botões magnéticos */
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 10}px, ${((e.clientY - r.top) / r.height - 0.5) * 8 - 2}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    /* Parallax suave do fundo */
    const blobs = $$('.blob');
    addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      blobs.forEach((b, i) => { b.style.translate = `${x * (i + 1) * -30}px ${y * (i + 1) * -30}px`; });
    }, { passive: true });
  }

  /* Copiar e-mail */
  const copy = $('.copy-mail');
  copy?.addEventListener('click', async () => {
    const hint = $('.copy-hint', copy);
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      hint.textContent = 'Copiado!';
    } catch {
      hint.textContent = 'Selecione e copie';
    }
    copy.classList.add('done');
    setTimeout(() => { hint.textContent = 'Copiar'; copy.classList.remove('done'); }, 2000);
  });
})();
