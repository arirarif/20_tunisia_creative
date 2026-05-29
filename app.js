/* AURELIA mockup — shared interactions */
(function () {
  // Sticky header border on scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Mobile menu (simple toggle)
  const burger = document.querySelector('.burger');
  const links = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.style.display === 'flex';
      links.style.display = open ? '' : 'flex';
      links.style.position = 'absolute';
      links.style.flexDirection = 'column';
      links.style.top = '76px';
      links.style.left = '0';
      links.style.right = '0';
      links.style.background = 'var(--paper)';
      links.style.padding = '20px var(--gut)';
      links.style.borderBottom = '1px solid var(--line)';
      links.style.gap = '1rem';
    });
  }

  // Word cycle in hero (if present)
  const cycler = document.querySelector('[data-cycle]');
  if (cycler) {
    const words = JSON.parse(cycler.getAttribute('data-cycle'));
    let i = 0;
    setInterval(() => {
      i = (i + 1) % words.length;
      cycler.style.opacity = 0;
      setTimeout(() => { cycler.textContent = words[i]; cycler.style.opacity = 1; }, 320);
    }, 2600);
  }

  // Product page: thumbnail gallery swap
  document.querySelectorAll('[data-thumb]').forEach((t) => {
    t.addEventListener('click', () => {
      const main = document.querySelector('[data-main-img]');
      if (main) main.src = t.querySelector('img').src;
      document.querySelectorAll('[data-thumb]').forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
    });
  });

  // Variant swatch select
  document.querySelectorAll('[data-swatches]').forEach((group) => {
    group.addEventListener('click', (e) => {
      const sw = e.target.closest('[data-val]');
      if (!sw) return;
      group.querySelectorAll('[data-val]').forEach((x) => x.classList.remove('selected'));
      sw.classList.add('selected');
    });
  });

  // Accordion
  document.querySelectorAll('[data-acc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const open = btn.classList.toggle('open');
      panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '0';
    });
  });

  // Qty stepper
  document.querySelectorAll('[data-qty]').forEach((wrap) => {
    const out = wrap.querySelector('output');
    wrap.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      let v = parseInt(out.textContent, 10) + (b.dataset.step === '+' ? 1 : -1);
      out.textContent = Math.max(1, v);
    }));
  });
})();
