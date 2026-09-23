/* ============================================
   MAIN.JS — Navigation, Cursor, Form, Scroll-spy
   ============================================ */

   (function () {
    'use strict';
  
    /* ---------- Page Loader ---------- */
    const loader = document.querySelector('.loader');
    if (loader) {
      window.addEventListener('load', () => {
        setTimeout(() => {
          loader.classList.add('loaded');
          document.body.classList.add('page-loaded');
        }, 800);
      });
    }
  
    /* ---------- Navigation Scroll Effect ---------- */
    const nav = document.querySelector('.nav');
    if (nav) {
      let lastScroll = 0;
      window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
          nav.classList.add('nav--scrolled');
        } else {
          nav.classList.remove('nav--scrolled');
        }
        lastScroll = currentScroll;
      }, { passive: true });
    }
  
    /* ---------- Mobile Hamburger ---------- */
    const hamburger = document.querySelector('.nav__hamburger');
    const mobileMenu = document.querySelector('.nav__mobile-menu');
  
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
      });
  
      // Close menu on link click
      mobileMenu.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          mobileMenu.classList.remove('active');
          document.body.style.overflow = '';
        });
      });
    }
  
    /* ---------- Scroll Spy — Active Nav Link ---------- */
    function setActiveNavLink() {
      // Determine the current page from the filename
      const path = window.location.pathname;
      const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  
      const navLinks = document.querySelectorAll('.nav__link, .nav__mobile-menu .nav__link');
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === page || (page === '' && href === 'index.html') || (page === 'index.html' && href === 'index.html')) {
          link.classList.add('nav__link--active');
        } else {
          link.classList.remove('nav__link--active');
        }
      });
    }
  
    setActiveNavLink();
  
    /* ---------- Custom Cursor ---------- */
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor__dot');
  
    if (cursor && cursorDot) {
      let mouseX = 0;
      let mouseY = 0;
      let cursorX = 0;
      let cursorY = 0;
      let dotX = 0;
      let dotY = 0;
  
      document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });
  
      // Smooth follow with requestAnimationFrame
      function animateCursor() {
        // Outer circle — slight lag
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
  
        // Inner dot — faster
        dotX += (mouseX - dotX) * 0.5;
        dotY += (mouseY - dotY) * 0.5;
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';
  
        requestAnimationFrame(animateCursor);
      }
  
      animateCursor();
  
      // Hover effect on interactive elements
      const hoverTargets = document.querySelectorAll('a, button, .btn, .project-card, .nav__link, .chip, .cert-card, .product-mini-card, .contact-link, .phone-fab, .github-card');
      hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => {
          cursor.classList.add('cursor--hover');
        });
        el.addEventListener('mouseleave', () => {
          cursor.classList.remove('cursor--hover');
        });
      });
  
      // Hide cursor when leaving window
      document.addEventListener('mouseleave', () => {
        cursor.classList.add('cursor--hidden');
        cursorDot.style.opacity = '0';
      });
  
      document.addEventListener('mouseenter', () => {
        cursor.classList.remove('cursor--hidden');
        cursorDot.style.opacity = '1';
      });
  
      // Magnetic effect on buttons (subtle pull toward center)
      const magneticEls = document.querySelectorAll('.btn, .nav__cta, .phone-fab, .footer__social-link');
      magneticEls.forEach(el => {
        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
  
        el.addEventListener('mouseleave', () => {
          el.style.transform = '';
        });
      });
    }
  
    /* ---------- Contact Form Validation ---------- */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        let isValid = true;
        const formGroups = contactForm.querySelectorAll('.form-group[data-required]');
  
        formGroups.forEach(group => {
          const input = group.querySelector('input, textarea');
          const errorMsg = group.querySelector('.error-message');
  
          if (!input.value.trim()) {
            group.classList.add('error');
            if (errorMsg) errorMsg.textContent = 'This field is required';
            isValid = false;
          } else if (input.type === 'email' && !isValidEmail(input.value)) {
            group.classList.add('error');
            if (errorMsg) errorMsg.textContent = 'Please enter a valid email';
            isValid = false;
          } else {
            group.classList.remove('error');
          }
        });
  
        if (!isValid) {
          e.preventDefault();
        } else {
          // If using Formspree, let the form submit normally.
          // If the action contains YOUR_FORMSPREE_ID, prevent submission and show success message.
          const action = contactForm.getAttribute('action');
          if (action && action.includes('YOUR_FORMSPREE_ID')) {
            e.preventDefault();
            const successMsg = document.querySelector('.form-success');
            if (successMsg) {
              successMsg.classList.add('visible');
              contactForm.reset();
              setTimeout(() => successMsg.classList.remove('visible'), 5000);
            }
          }
          // Otherwise let Formspree handle the POST
        }
      });
  
      // Clear error on input
      contactForm.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
          input.closest('.form-group').classList.remove('error');
        });
      });
    }
  
    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
  
    /* ---------- Smooth scroll for anchor links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  
  })();