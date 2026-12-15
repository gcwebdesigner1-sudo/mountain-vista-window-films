(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero');
  const top = document.querySelector('.top');

  // Hero: scroll progress drives the film wipe, the photo zoom-out and the copy lift. Reversible.
  let ticking = false;
  const update = () => {
    ticking = false;
    const h = hero.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, scrollY / h));
    if (!reduce) hero.style.setProperty('--p', p.toFixed(3));
    top.classList.toggle('solid', scrollY > hero.offsetHeight - innerHeight * 1.1);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();

  // Fade sections in once as they arrive.
  if (!reduce && 'IntersectionObserver' in window) {
    const els = document.querySelectorAll('.card, .split > div, .about-grid > *, blockquote, .towns');
    els.forEach(el => el.classList.add('rv'));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  }
})();
