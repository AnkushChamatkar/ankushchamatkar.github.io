/**
 * GSAP ANIMATIONS
 * - Hero intro: name rises letter by letter, photo wipes in, and the
 *   terminal "runs" the profile test suite line by line
 * - Typed role rotator ("I test with ...")
 * - Scroll reveals, counters, timeline line, pipeline, pyramid, tool logos
 * - Mobile menu stagger and expandable experience details
 * Everything is skipped for visitors who prefer reduced motion,
 * and the page stays fully readable if GSAP fails to load.
 */

(function () {
  const root = document.documentElement;
  const data = typeof portfolioData !== 'undefined' ? portfolioData : {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const showAll = () => root.classList.add('anim-ready');

  /* ---------- Scroll progress bar (works with or without GSAP) ---------- */
  const progress = document.getElementById('scrollProgress');
  if (progress) {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* ---------- Typed role rotator ---------- */
  function startTyped() {
    const el = document.getElementById('typedText');
    const roles = data.typedRoles || [];
    if (!el || roles.length < 2 || reduceMotion.matches) return;

    let i = 0;
    let chars = roles[0].length;
    let deleting = true;

    const tick = () => {
      const word = roles[i];
      if (deleting) {
        chars--;
        el.textContent = word.slice(0, chars);
        if (chars <= 0) {
          deleting = false;
          i = (i + 1) % roles.length;
          return setTimeout(tick, 250);
        }
        return setTimeout(tick, 32);
      }
      const next = roles[i];
      chars++;
      el.textContent = next.slice(0, chars);
      if (chars >= next.length) {
        deleting = true;
        return setTimeout(tick, 1900);
      }
      setTimeout(tick, 65);
    };
    setTimeout(tick, 1600);
  }

  /* ---------- No GSAP? Show everything and stop here ---------- */
  if (!window.gsap || !window.ScrollTrigger) {
    showAll();
    startTyped();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Split the hero name into letters ---------- */
  const nameEl = document.getElementById('heroTitle');
  if (nameEl && !nameEl.dataset.split) {
    const text = nameEl.textContent.trim();
    nameEl.setAttribute('aria-label', text);
    nameEl.innerHTML = text.split(' ').map(word =>
      `<span class="word" aria-hidden="true">${[...word].map(c =>
        `<span class="char-wrap"><span class="char">${c}</span></span>`).join('')}</span>`
    ).join(' ');
    nameEl.dataset.split = 'true';
  }

  const mm = gsap.matchMedia();

  /* =========================================================
     REDUCED MOTION: final states only
     ========================================================= */
  mm.add('(prefers-reduced-motion: reduce)', () => {
    showAll();
  });

  /* =========================================================
     FULL MOTION
     ========================================================= */
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    root.classList.add('gsap-on');

    /* ---- Hero intro ---- */
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: startTyped });

    intro
      .from('.hero-name .char', { yPercent: 115, duration: .85, stagger: .035 })
      .fromTo('.hero-photo picture',
        { clipPath: 'inset(100% 0% 0% 0% round 26px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 26px)', duration: 1.1, ease: 'power4.inOut' }, 0)
      .from('.hero-photo img', { scale: 1.25, duration: 1.4, ease: 'power3.out' }, 0)
      .from('.photo-badge', { autoAlpha: 0, scale: .6, duration: .5, ease: 'back.out(2.5)' }, .9)
      .from('[data-hero="fade"]', { autoAlpha: 0, y: 22, duration: .7, stagger: .09 }, .45);

    showAll(); // GSAP now controls the hero's initial (hidden) states

    /* ---- Terminal: the profile runs like a test suite ---- */
    const term = document.querySelector('.terminal');
    if (term) {
      const cmd = term.querySelector('.t-cmd');
      const full = cmd ? cmd.dataset.type || cmd.textContent : '';
      const counter = { n: 0 };

      const tt = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: term, start: 'top 92%', once: true },
        delay: .5
      });

      gsap.set(term.querySelectorAll('.t-line:not(:first-child)'), { autoAlpha: 0 });
      if (cmd) cmd.textContent = '';

      tt.from(term, { autoAlpha: 0, y: 30, duration: .7 })
        .to(counter, {
          n: full.length,
          duration: full.length * .028,
          ease: 'none',
          onUpdate: () => { cmd.textContent = full.slice(0, Math.round(counter.n)); }
        }, '-=.2')
        .to(term.querySelector('.t-muted'), { autoAlpha: 1, duration: .25 }, '+=.15');

      term.querySelectorAll('.t-test').forEach((line) => {
        tt.fromTo(line, { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, duration: .3 }, '+=.12')
          .from(line.querySelector('.t-check'), { scale: 0, rotation: -60, duration: .4, ease: 'back.out(3)' }, '<.1');
      });

      tt.to(term.querySelector('.t-summary'), { autoAlpha: 1, duration: .35 }, '+=.2')
        .to(term.querySelector('.t-line:last-child'), { autoAlpha: 1, duration: .01 })
        .from(term.querySelector('.t-success'), { scale: .6, duration: .5, ease: 'back.out(3)' }, '<');
    }

    /* ---- Generic scroll reveals ---- */
    ScrollTrigger.batch('.reveal', {
      start: 'top 90%',
      once: true,
      onEnter: batch => gsap.fromTo(batch,
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: .75, ease: 'power3.out', stagger: .09, overwrite: true })
    });

    /* ---- Stat counters ---- */
    document.querySelectorAll('.stat-card').forEach((card, i) => {
      const num = card.querySelector('.count');
      const target = parseInt(num.dataset.count, 10) || 0;
      const obj = { v: 0 };
      num.textContent = '0';
      gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 90%', once: true } })
        .from(card, { autoAlpha: 0, y: 26, duration: .6, delay: i * .08, ease: 'power3.out' })
        .to(obj, {
          v: target,
          duration: target > 50 ? 1.6 : 1.1,
          ease: 'power2.out',
          onUpdate: () => { num.textContent = Math.round(obj.v); }
        }, '<.15');
    });

    /* ---- Experience timeline line draws as you scroll ---- */
    gsap.to('#timelineProgress', {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: '#experienceTimeline', start: 'top 70%', end: 'bottom 65%', scrub: .6 }
    });

    /* ---- Tool logos pop in ---- */
    gsap.from('.tool', {
      autoAlpha: 0,
      y: 22,
      scale: .92,
      duration: .5,
      ease: 'back.out(1.8)',
      stagger: { each: .035, grid: 'auto', from: 'start' },
      scrollTrigger: { trigger: '#toolsGrid', start: 'top 88%', once: true }
    });

    /* ---- Skill meters fill ---- */
    gsap.set('.skill-meter span', { scaleX: 0 });
    ScrollTrigger.batch('.skill-meter span', {
      start: 'top 92%',
      once: true,
      onEnter: b => gsap.to(b, { scaleX: 1, duration: 1.2, ease: 'power2.out', stagger: .08 })
    });

    /* ---- Testing pyramid builds from the base ---- */
    gsap.from('.pyramid-layer', {
      scaleX: 0,
      autoAlpha: 0,
      duration: .7,
      ease: 'power3.out',
      stagger: { each: .18, from: 'end' },
      scrollTrigger: { trigger: '.pyramid', start: 'top 85%', once: true }
    });

    /* ---- Mobile menu links slide in ---- */
    const onMenu = (e) => {
      if (!e.detail.open || window.innerWidth >= 1080) return;
      gsap.fromTo('.nav-list li, .nav-menu-footer',
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: .5, stagger: .045, ease: 'power3.out', overwrite: true });
    };
    document.addEventListener('portfolio:menu', onMenu);

    /* ---- Experience details expand ---- */
    const onDetails = (e) => {
      const d = e.detail.el;
      if (d.open) {
        gsap.fromTo(d.querySelector('.details-body'),
          { autoAlpha: 0, y: -10 },
          { autoAlpha: 1, y: 0, duration: .4, ease: 'power2.out' });
      }
      ScrollTrigger.refresh();
    };
    document.addEventListener('portfolio:details', onDetails);

    return () => {
      root.classList.remove('gsap-on');
      document.removeEventListener('portfolio:menu', onMenu);
      document.removeEventListener('portfolio:details', onDetails);
    };
  });

  /* ---- Pipeline: direction depends on screen size ---- */
  mm.add({
    desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
    mobile: '(max-width: 899px) and (prefers-reduced-motion: no-preference)',
    reduce: '(prefers-reduced-motion: reduce)'
  }, (ctx) => {
    const { desktop, reduce } = ctx.conditions;
    const steps = gsap.utils.toArray('.pipeline-step');
    if (!steps.length) return;

    if (reduce) {
      steps.forEach(s => s.classList.add('is-done'));
      gsap.set('#pipelineFill', { scaleX: 1, scaleY: 1 });
      return;
    }

    let lastDone = -1;
    const setDone = (progress) => {
      const done = Math.floor(progress * (steps.length - 1) + .05);
      if (done === lastDone) return;
      steps.forEach((s, i) => {
        const was = s.classList.contains('is-done');
        const now = i <= done && progress > 0;
        s.classList.toggle('is-done', now);
        if (now && !was) {
          gsap.fromTo(s.querySelector('.step-node'), { scale: .75 }, { scale: 1, duration: .5, ease: 'back.out(3)' });
        }
      });
      lastDone = done;
    };

    gsap.fromTo('#pipelineFill',
      desktop ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 },
      {
        [desktop ? 'scaleX' : 'scaleY']: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#pipeline',
          start: desktop ? 'top 80%' : 'top 70%',
          end: desktop ? 'top 30%' : 'bottom 55%',
          scrub: .5,
          onUpdate: self => setDone(self.progress)
        }
      });

    gsap.from(steps, {
      autoAlpha: 0,
      y: desktop ? 20 : 0,
      x: desktop ? 0 : -16,
      duration: .5,
      stagger: .06,
      ease: 'power2.out',
      scrollTrigger: { trigger: '#pipeline', start: 'top 88%', once: true }
    });

    return () => steps.forEach(s => s.classList.remove('is-done'));
  });

  /* Recalculate trigger positions once fonts and images have loaded */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());

  // Reduced motion: still let the role text appear (no rotation)
  if (reduceMotion.matches) showAll();
})();
