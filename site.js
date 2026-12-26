(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- app bar shadow + back to top ---------- */
  const appbar = document.querySelector('.appbar');
  const fab = document.querySelector('.fab');
  const progress = document.querySelector('.scroll-progress');
  const navLinks = [...document.querySelectorAll('.appbar-links a[href^="#"]')]
    .map((a) => [a, document.querySelector(a.getAttribute('href'))])
    .filter(([, section]) => section);
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    }
    appbar.classList.toggle('is-scrolled', y > 8);
    if (fab) {
      // M3 behavior: the FAB steps out of the way while reading down, returns on any scroll up.
      fab.classList.toggle('is-on', y > 720 && y <= lastY + 4);
    }
    const probe = y + window.innerHeight * 0.4;
    let current = null;
    navLinks.forEach(([, section]) => { if (section.offsetTop <= probe) current = section; });
    navLinks.forEach(([link, section]) => {
      const on = section === current;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    lastY = y;
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- scroll reveal ---------- */
  const revealTargets = [
    ...document.querySelectorAll('.section-head, .card, .trust-strip, .engine-panel, .arch-step, .callout, .scroller, .get-panel, .close-display, .close-copy, .close-actions, .screens-note'),
  ];
  revealTargets.forEach((el) => {
    el.setAttribute('data-reveal', '');
    const siblings = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
    const i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty('--d', `${Math.min(i * 55, 270)}ms`);
  });
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add('is-in');
          io.unobserve(el);
          const d = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
          setTimeout(() => {
            el.removeAttribute('data-reveal');
            el.style.removeProperty('--d');
          }, d + 950);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- comparison seam ---------- */
  const cmpWraps = [...document.querySelectorAll('.cmp-wrap')];
  cmpWraps.forEach((el) => el.setAttribute('data-seam', ''));
  if ('IntersectionObserver' in window && !reduced) {
    const cmpIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-drawn');
          cmpIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    cmpWraps.forEach((el) => cmpIo.observe(el));
  } else {
    cmpWraps.forEach((el) => el.classList.add('is-drawn'));
  }

  /* ---------- hero terminal boot ---------- */
  const termBody = document.querySelector('.term-hero .term-body');
  const replay = document.querySelector('.term-replay');
  let bootTimers = [];  const clearBoot = () => {
    bootTimers.forEach((t) => clearTimeout(t));
    bootTimers = [];
  };

  const promptLine = () =>
    '<div class="t-line"><span class="t-user">xyz@localhost</span><span class="t-path">:~$</span> <span class="t-cmd"></span></div>';

  const sequence = [
    {
      cmd: 'uname -a',
      out: [['Linux localhost 6.1.0-android aarch64 Debian GNU/Linux', 't-out']],
    },
    {
      cmd: 'apt-get update',
      out: [
        ['Hit:1 http://deb.debian.org/debian stable InRelease', 't-out'],
        ['Reading package lists... Done', 't-out'],
      ],
    },
    {
      cmd: 'python3 -c "print(\'hello from the pocket\')"',
      out: [['hello from the pocket', 't-ok']],
    },
  ];

  const boot = () => {
    if (!termBody || reduced) return;
    clearBoot();
    termBody.innerHTML = '';
    let delay = 250;

    sequence.forEach((step, index) => {
      const last = index === sequence.length - 1;
      bootTimers.push(setTimeout(() => {
        termBody.insertAdjacentHTML('beforeend', promptLine());
        const cmdEl = termBody.lastElementChild.querySelector('.t-cmd');
        [...step.cmd].forEach((ch, i) => {
          bootTimers.push(setTimeout(() => { cmdEl.textContent += ch; }, i * 26));
        });
        const typed = step.cmd.length * 26;

        step.out.forEach(([text, cls], j) => {
          bootTimers.push(setTimeout(() => {
            termBody.insertAdjacentHTML('beforeend', `<div class="t-line ${cls}"></div>`);
            termBody.lastElementChild.textContent = text;
          }, typed + 180 + j * 130));
        });

        if (last) {
          const end = typed + 180 + step.out.length * 130 + 260;
          bootTimers.push(setTimeout(() => {
            termBody.insertAdjacentHTML('beforeend', '<div class="t-line"><span class="t-user">xyz@localhost</span><span class="t-path">:~$</span> <span class="t-caret"></span></div>');
          }, end));
        }
      }, delay));
      delay += step.cmd.length * 26 + 180 + step.out.length * 130 + 420;
    });
  };

  if (termBody && !reduced) {
    if ('IntersectionObserver' in window) {
      const bootIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            boot();
            bootIo.disconnect();
          }
        });
      }, { threshold: 0.35 });
      bootIo.observe(termBody);
    } else {
      boot();
    }
  }
  if (replay && !reduced) {
    replay.hidden = false;
    replay.addEventListener('click', boot);
  }

  /* ---------- screenshot scroller ---------- */
  const scroller = document.getElementById('shot-scroller');
  document.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!scroller) return;
      const dir = btn.dataset.scroll === 'next' ? 1 : -1;
      const card = scroller.querySelector('.phone, .theme-card');
      const step = card ? card.getBoundingClientRect().width + 18 : 230;
      scroller.scrollBy({ left: dir * step, behavior: reduced ? 'auto' : 'smooth' });
    });
  });
  if (scroller) {
    const prev = document.querySelector('[data-scroll="prev"]');
    const next = document.querySelector('[data-scroll="next"]');
    const update = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      prev.disabled = scroller.scrollLeft <= 4;
      next.disabled = scroller.scrollLeft >= max - 4;
    };
    update();
    scroller.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  /* ---------- copy buttons ---------- */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        btn.textContent = 'Copied';
        btn.classList.add('is-done');
        setTimeout(() => {
          btn.textContent = 'Copy';
          btn.classList.remove('is-done');
        }, 1600);
      } catch {
        btn.textContent = 'Select it';
      }
    });
  });

  /* ---------- hero shape parallax ---------- */
  const hero = document.querySelector('.hero');
  const visual = document.querySelector('.hero-visual');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (hero && visual && finePointer && !reduced) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = ((e.clientY - r.top) / r.height) * 2 - 1;
      visual.style.setProperty('--px', x.toFixed(3));
      visual.style.setProperty('--py', y.toFixed(3));
    });
    hero.addEventListener('pointerleave', () => {
      visual.style.setProperty('--px', 0);
      visual.style.setProperty('--py', 0);
    });
  }
})();
