/* ═══════════════════════════════════════════════
   SCRUGGS ELECTRIC — MAIN JAVASCRIPT
═══════════════════════════════════════════════ */

'use strict';

/* ─── Navbar scroll behavior ─────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (window.scrollY > 60) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on init in case page is loaded mid-scroll
})();


/* ─── Mobile Menu ────────────────────────────── */
(function initMobileMenu() {
  const toggle  = document.getElementById('menu-toggle');
  const menu    = document.getElementById('mobile-menu');
  const links   = menu ? menu.querySelectorAll('a') : [];
  if (!toggle || !menu) return;

  let isOpen = false;

  function openMenu() {
    isOpen = true;
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    isOpen = false;
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () => {
    isOpen ? closeMenu() : openMenu();
  });

  // Close on link click
  links.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeMenu();
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (isOpen && !menu.contains(e.target) && !toggle.contains(e.target)) {
      closeMenu();
    }
  });
})();


/* ─── Active Nav Link (scroll spy) ──────────────── */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          link.removeAttribute('aria-current');
          if (href === `#${id}`) {
            link.setAttribute('aria-current', 'page');
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(section => observer.observe(section));
})();


/* ─── Scroll Animations (Intersection Observer) ── */
(function initScrollAnimations() {
  // Skip if user prefers reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('[data-animate]').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  // Apply stagger delays dynamically within groups
  const groups = document.querySelectorAll('.services-grid, .reviews-grid, ul[role="list"]');
  groups.forEach(group => {
    const children = group.querySelectorAll('[data-animate]');
    children.forEach((el, i) => {
      el.style.transitionDelay = `${i * 70}ms`;
    });
  });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
})();


/* ─── Contact Form Validation & Submission ──── */
(function initContactForm() {
  const form       = document.getElementById('contact-form');
  const submitBtn  = document.getElementById('submit-btn');
  const submitText = submitBtn ? submitBtn.querySelector('.submit-text') : null;
  const submitSpinner = submitBtn ? submitBtn.querySelector('.submit-spinner') : null;
  const successMsg = document.getElementById('form-success');
  if (!form) return;

  function showError(fieldId, msg) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(`${fieldId}-error`);
    if (field) field.classList.add('input-error');
    if (error) error.textContent = msg;
  }

  function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(`${fieldId}-error`);
    if (field) field.classList.remove('input-error');
    if (error) error.textContent = '';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validate() {
    let valid = true;

    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const message = document.getElementById('message');

    // Name
    clearError('name');
    if (!name || !name.value.trim()) {
      showError('name', 'Please enter your full name.');
      valid = false;
    } else if (name.value.trim().length < 2) {
      showError('name', 'Name must be at least 2 characters.');
      valid = false;
    }

    // Email
    clearError('email');
    if (!email || !email.value.trim()) {
      showError('email', 'Please enter your email address.');
      valid = false;
    } else if (!validateEmail(email.value.trim())) {
      showError('email', 'Please enter a valid email address.');
      valid = false;
    }

    // Message
    clearError('message');
    if (!message || !message.value.trim()) {
      showError('message', 'Please write a message before submitting.');
      valid = false;
    } else if (message.value.trim().length < 10) {
      showError('message', 'Please provide more detail (at least 10 characters).');
      valid = false;
    }

    return valid;
  }

  // Live validation on blur
  ['name', 'email', 'message'].forEach(id => {
    const field = document.getElementById(id);
    if (!field) return;
    field.addEventListener('blur', () => {
      // Re-validate just this field
      clearError(id);
      if (id === 'name' && field.value.trim().length > 0 && field.value.trim().length < 2) {
        showError('name', 'Name must be at least 2 characters.');
      }
      if (id === 'email' && field.value.trim().length > 0 && !validateEmail(field.value.trim())) {
        showError('email', 'Please enter a valid email address.');
      }
      if (id === 'message' && field.value.trim().length > 0 && field.value.trim().length < 10) {
        showError('message', 'Please provide more detail (at least 10 characters).');
      }
    });
    field.addEventListener('input', () => clearError(id));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Honeypot check
    const honeypot = document.getElementById('website');
    if (honeypot && honeypot.value) return;

    if (!validate()) {
      // Focus first error
      const firstError = form.querySelector('.input-error');
      if (firstError) firstError.focus();
      return;
    }

    // Simulate submission (replace with real endpoint)
    if (submitBtn) {
      submitBtn.disabled = true;
      if (submitText) submitText.style.display = 'none';
      if (submitSpinner) submitSpinner.style.display = 'inline-flex';
    }

    // Simulate async delay (replace with fetch to your backend/Formspree/etc.)
    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        if (submitText) submitText.style.display = 'inline';
        if (submitSpinner) submitSpinner.style.display = 'none';
      }
      if (successMsg) {
        successMsg.style.display = 'flex';
        form.reset();
        successMsg.focus();
      }
    }, 1600);
  });
})();


/* ─── Footer year ────────────────────────────── */
(function setFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ─── Smooth scroll for anchor links ─────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navbarHeight = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();