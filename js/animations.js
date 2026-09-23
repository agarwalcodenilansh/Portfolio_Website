/* ============================================
   ANIMATIONS.JS — IntersectionObserver Reveals, 
   Stat Counters, Rotating Badge
   ============================================ */

   (function () {
    'use strict';
  
    /* ---------- Check for reduced motion preference ---------- */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
    /* ---------- IntersectionObserver — Scroll Reveals ---------- */
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .hero-line');
  
    if (revealElements.length > 0 && !prefersReducedMotion) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            // Don't unobserve — let it stay visible once shown
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
      });
  
      revealElements.forEach(el => revealObserver.observe(el));
    } else if (prefersReducedMotion) {
      // If reduced motion, make everything visible immediately
      revealElements.forEach(el => el.classList.add('in-view'));
    }
  
    /* ---------- Staggered grid reveals ---------- */
    const staggerContainers = document.querySelectorAll('[data-stagger]');
  
    if (staggerContainers.length > 0 && !prefersReducedMotion) {
      const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
            children.forEach((child, index) => {
              child.style.transitionDelay = `${index * 0.12}s`;
              // Trigger after a tiny delay to ensure the parent is in view
              setTimeout(() => child.classList.add('in-view'), 50);
            });
            staggerObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      });
  
      staggerContainers.forEach(el => staggerObserver.observe(el));
    } else if (prefersReducedMotion) {
      staggerContainers.forEach(container => {
        container.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
          el.classList.add('in-view');
        });
      });
    }
  
    /* ---------- Animated Stat Counters ---------- */
    const statElements = document.querySelectorAll('[data-count]');
  
    if (statElements.length > 0) {
      const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-count'));
            const suffix = el.getAttribute('data-suffix') || '';
            const prefix = el.getAttribute('data-prefix') || '';
            const isDecimal = target % 1 !== 0;
            const duration = 2000; // ms
  
            if (prefersReducedMotion) {
              el.textContent = prefix + (isDecimal ? target.toFixed(1) : target) + suffix;
              countObserver.unobserve(el);
              return;
            }
  
            let startTime = null;
  
            function animate(currentTime) {
              if (!startTime) startTime = currentTime;
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
  
              // Ease out quart
              const eased = 1 - Math.pow(1 - progress, 4);
              const current = eased * target;
  
              if (isDecimal) {
                el.textContent = prefix + current.toFixed(1) + suffix;
              } else {
                el.textContent = prefix + Math.floor(current) + suffix;
              }
  
              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                el.textContent = prefix + (isDecimal ? target.toFixed(1) : target) + suffix;
              }
            }
  
            requestAnimationFrame(animate);
            countObserver.unobserve(el);
          }
        });
      }, {
        threshold: 0.5
      });
  
      statElements.forEach(el => countObserver.observe(el));
    }
  
    /* ---------- Hero parallax (subtle) ---------- */
    const heroImage = document.querySelector('.hero__image');
    if (heroImage && !prefersReducedMotion) {
      window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const speed = 0.3;
        heroImage.style.transform = `translateY(${scrolled * speed}px)`;
      }, { passive: true });
    }
  
    /* ---------- Hero lines auto-trigger on load ---------- */
    window.addEventListener('load', () => {
      // Small delay after loader
      setTimeout(() => {
        document.querySelectorAll('.hero-line').forEach(line => {
          line.classList.add('in-view');
        });
      }, 1000);
    });
  
  })();