// ExploreTheWorld Scripts
// - Smooth scroll
// - Reveal on scroll
// - Lightbox for gallery
// - Contact form validation
// - Back to top button
// - Scroll progress bar

(function () {
  const qs = (s, sc = document) => sc.querySelector(s);
  const qsa = (s, sc = document) => Array.from(sc.querySelectorAll(s));

  // Year in footer
  const yearEl = qs('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav toggle
  const toggleBtn = qs('.nav-toggle');
  const navLinks = qs('.nav-links');
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });

    // Close on link click (mobile)
    qsa('.nav-links a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  // Default anchor behavior is used for in-page links; no JS smooth-scrolling.

  // Reveal on scroll (IntersectionObserver)
  const revealEls = qsa('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // Lazy set background images for about-photo blocks (since no images provided initially)
  qsa('.about-photo').forEach(div => {
    const src = div.getAttribute('data-src');
    if (src) {
      // leave empty for now; user will supply images
      // div.style.backgroundImage = `url(${src})`;
    }
  });

  // Lightbox
  const lightbox = qs('#lightbox');
  const lightboxImg = qs('#lightbox-image');
  const closeBtn = qs('.lightbox-close');

  function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src || '';
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
  }

  qsa('.gallery-item').forEach(img => {
    img.addEventListener('click', () => {
      const full = img.getAttribute('data-full');
      if (full) openLightbox(full);
    });
  });
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Contact form validation
  const form = qs('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = qs('#name');
      const email = qs('#email');
      const message = qs('#message');
      const errName = qs('#error-name');
      const errEmail = qs('#error-email');
      const errMsg = qs('#error-message');
      const success = qs('#form-success');

      let ok = true;
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name.value.trim()) { ok = false; if (errName) errName.textContent = 'Please enter your name.'; } else if (errName) errName.textContent = '';
      if (!email.value.trim()) { ok = false; if (errEmail) errEmail.textContent = 'Please enter your email.'; }
      else if (!emailRe.test(email.value.trim())) { ok = false; if (errEmail) errEmail.textContent = 'Please enter a valid email.'; } else if (errEmail) errEmail.textContent = '';
      if (!message.value.trim()) { ok = false; if (errMsg) errMsg.textContent = 'Please enter a message.'; } else if (errMsg) errMsg.textContent = '';

      if (ok) {
        if (success) success.textContent = 'Thanks! Your message is ready (no backend connected).';
        form.reset();
        setTimeout(() => { if (success) success.textContent = ''; }, 3500);
      }
    });
  }

  // Back to top & progress bar
  const backToTop = qs('#backToTop');
  const progressBar = qs('#progress-bar');
  const siteHeader = qs('.site-header');
  const hero = qs('.hero');
  const parallaxImgs = qsa('.destination-media img');

  function onScroll() {
    const y = window.scrollY;
    const show = y > 400;
    if (backToTop) backToTop.classList.toggle('show', show);

    const se = document.scrollingElement || document.documentElement;
    const max = se.scrollHeight - se.clientHeight;
    const pct = max > 0 ? (se.scrollTop / max) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = pct + '%';
      progressBar.style.opacity = y > 1 ? '1' : '0';
    }

    // Header subtle fade while scrolling
    if (siteHeader) siteHeader.classList.toggle('fade', y > 20);

    // Hero parallax background position
    if (hero) {
      hero.style.backgroundPositionY = Math.max(-50, Math.min(50, y * 0.2)) + 'px';
    }

    // Subtle parallax on destination images
    if (parallaxImgs.length) {
      const vh = window.innerHeight;
      parallaxImgs.forEach(img => {
        const rect = img.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height / 2) - vh / 2; // negative when above center
        const translate = Math.max(-15, Math.min(15, centerOffset * 0.02));
        img.style.transform = `translateY(${translate}px)`;
      });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
})();
