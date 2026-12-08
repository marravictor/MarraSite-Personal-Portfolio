/**
 * MarraSite - Interações do site
 * - Menu mobile
 * - Header com estado de scroll
 * - Reveal on scroll (animações suaves)
 * - Botão voltar ao topo
 * - Formulário de contato (mailto)
 * - Ano automático no rodapé
 */
(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const backToTop = document.querySelector('.back-to-top');

  // Header scroll state
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
    if (backToTop) {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const closeMenu = () => {
    if (!toggle || !nav) return;
    toggle.classList.remove('active');
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  };

  const openMenu = () => {
    if (!toggle || !nav) return;
    toggle.classList.add('active');
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');
      if (isOpen) closeMenu();
      else openMenu();
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu());
    });

    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('open')) return;
      const withinNav = nav.contains(e.target);
      const withinToggle = toggle.contains(e.target);
      if (!withinNav && !withinToggle) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 860) closeMenu();
      }, 100);
    });
  }

  // Back to top
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  // Scroll reveal
  const revealItems = document.querySelectorAll('.reveal, .reveal-scale');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealItems.length > 0) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      revealItems.forEach((el) => observer.observe(el));
    }
  }

  // Contact form -> mailto
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('nome')?.value || '').trim();
      const email = (document.getElementById('email')?.value || '').trim();
      const message = (document.getElementById('mensagem')?.value || '').trim();
      const status = document.getElementById('form-status');

      if (!name || !email || !message) {
        if (status) {
          status.textContent = 'Por favor, preencha todos os campos antes de enviar.';
          status.className = 'form-status show error';
        }
        return;
      }

      const subject = encodeURIComponent(`Contato pelo site - ${name}`);
      const body = encodeURIComponent(
        `Olá, Victor!\n\nMeu nome é ${name} (${email}).\n\n${message}\n\n---\nMensagem enviada pelo site.`
      );
      const mailto = `mailto:marravictor6@gmail.com?subject=${subject}&body=${body}`;

      if (status) {
        status.textContent = 'Abrindo seu aplicativo de e-mail para enviar a mensagem...';
        status.className = 'form-status show success';
      }

      window.location.href = mailto;
    });
  }

  // Footer year
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
