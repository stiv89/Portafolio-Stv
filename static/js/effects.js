/**
 * Efectos de alto impacto: cursor, scramble nombre, tilt fotos, reveal, nav blur, magnetic tags, contador.
 */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  // --- 1. Cursor personalizado (solo desktop, sin reduced-motion) ---
  function initCursor() {
    if (isTouch || prefersReducedMotion) return;
    var dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(dot);
    document.body.classList.add('has-custom-cursor');

    var mouse = { x: -100, y: -100 };
    var pos = { x: -100, y: -100 };
    var hoverSelector = 'a, button, .project-card, .tech-tag, .metric-card, .contact-item, .hero-tags span, .chatbot-toggle, .lang-selector-trigger, .chatbot-chip, [role="button"]';

    document.addEventListener('mousemove', function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    document.addEventListener('mouseenter', function () {
      mouse.x = -100;
      mouse.y = -100;
      pos.x = -100;
      pos.y = -100;
    });

    function animate() {
      var ease = 0.18;
      pos.x += (mouse.x - pos.x) * ease;
      pos.y += (mouse.y - pos.y) * ease;
      dot.style.left = pos.x + 'px';
      dot.style.top = pos.y + 'px';
      requestAnimationFrame(animate);
    }
    animate();

    document.addEventListener('mouseover', function (e) {
      var target = e.target.closest(hoverSelector);
      dot.classList.toggle('is-hover', !!target);
    });
    document.addEventListener('mouseout', function (e) {
      var target = e.target.closest(hoverSelector);
      if (!target || !target.contains(e.relatedTarget)) {
        dot.classList.remove('is-hover');
      }
    });
  }

  // --- 2. Scramble "ESTEBAN" al cargar ---
  function initScramble() {
    var el = document.querySelector('.hero-title span:first-child');
    if (!el || prefersReducedMotion) return;
    var text = (el.textContent || '').trim();
    if (!text) return;

    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
    var duration = 1200;
    var steps = 12;
    var stepDuration = duration / steps;
    var finalText = text.split('');

    function randomChar() {
      return chars[Math.floor(Math.random() * chars.length)];
    }

    var step = 0;
    var interval = setInterval(function () {
      step++;
      var progress = step / steps;
      var current = finalText.map(function (_, i) {
        if (Math.random() < progress * 1.4) return finalText[i];
        return randomChar();
      });
      el.textContent = current.join('');
      if (step >= steps) {
        clearInterval(interval);
        el.textContent = text;
      }
    }, stepDuration);
  }

  // --- 3. Tilt 3D en fotos (sin librería: transform desde mouse) ---
  var photoParallaxY = { main: 0, small0: 0, small1: 0 };
  function initTilt() {
    if (isTouch || prefersReducedMotion) return;
    var photos = document.querySelectorAll('.photo-main, .photo-small');
    photos.forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var rect = el.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        var tiltX = Math.max(-8, Math.min(8, y * 16));
        var tiltY = Math.max(-8, Math.min(8, -x * 16));
        var py = el.classList.contains('photo-main') ? photoParallaxY.main : (el.classList.contains('photo-small-1') ? photoParallaxY.small0 : photoParallaxY.small1);
        el.style.transform = 'translateY(' + py + 'px) perspective(800px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) scale3d(1.02, 1.02, 1.02)';
      });
      el.addEventListener('mouseleave', function () {
        var py = el.classList.contains('photo-main') ? photoParallaxY.main : (el.classList.contains('photo-small-1') ? photoParallaxY.small0 : photoParallaxY.small1);
        el.style.transform = 'translateY(' + py + 'px)';
      });
    });
  }

  // --- 4. Staggered reveal al scroll (hero no se oculta, solo las secciones siguientes) ---
  function initReveal() {
    if (prefersReducedMotion) return;
    var sections = document.querySelectorAll('.clients-section, .projects, .timeline-section, .contact, .technologies-metrics');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    sections.forEach(function (section) {
      section.classList.add('reveal-section');
      observer.observe(section);
    });
  }

  // --- 5. Nav blur al scroll ---
  function initNavBlur() {
    var nav = document.querySelector('.nav-content');
    if (!nav) return;
    function onScroll() {
      nav.classList.toggle('nav-scrolled', window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- 5b. Parallax suave en fotos al scroll ---
  function initParallax() {
    if (prefersReducedMotion || isTouch) return;
    var main = document.querySelector('.photo-main');
    var smalls = document.querySelectorAll('.photo-small');
    function onScroll() {
      var scrolled = window.scrollY;
      var rate = 0.06;
      if (main) {
        photoParallaxY.main = Math.min(scrolled * rate * 0.5, 28);
        main.style.transform = 'translateY(' + photoParallaxY.main + 'px)';
      }
      smalls.forEach(function (el, i) {
        var y = Math.min(scrolled * rate * (i === 0 ? 0.35 : 0.5), 22);
        if (i === 0) photoParallaxY.small0 = y; else photoParallaxY.small1 = y;
        el.style.transform = 'translateY(' + y + 'px)';
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- 6. Tags con hover magnético ---
  function initMagneticTags() {
    if (isTouch || prefersReducedMotion) return;
    var tags = document.querySelectorAll('.hero-tags span');
    tags.forEach(function (tag) {
      tag.addEventListener('mousemove', function (e) {
        var rect = tag.getBoundingClientRect();
        var x = (e.clientX - rect.left - rect.width / 2) * 0.3;
        var y = (e.clientY - rect.top - rect.height / 2) * 0.3;
        tag.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
      });
      tag.addEventListener('mouseleave', function () {
        tag.style.transform = '';
      });
    });
  }

  // --- 7. Contador animado (métricas) ---
  function initCounters() {
    if (prefersReducedMotion) return;
    var elements = document.querySelectorAll('.metric-number, .stat-number');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var end = parseInt(el.getAttribute('data-count') || '0', 10);
        if (end === 0 || el._countDone) return;
        el._countDone = true;
        var suffix = el.getAttribute('data-suffix') || '';
        var start = 0;
        var duration = 1400;
        var startTime = null;
        function tick(now) {
          if (!startTime) startTime = now;
          var t = Math.min((now - startTime) / duration, 1);
          var ease = 1 - Math.pow(1 - t, 3);
          var val = Math.round(start + (end - start) * ease);
          el.textContent = val + suffix;
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.3 });

    elements.forEach(function (el) {
      var raw = el.textContent.replace(/[^0-9]/g, '');
      var suffix = (el.textContent.match(/[^0-9]+$/) || [])[0] || '';
      if (raw) {
        el.setAttribute('data-count', raw);
        if (suffix) el.setAttribute('data-suffix', suffix);
      }
      observer.observe(el);
    });
  }

  function init() {
    initCursor();
    initScramble();
    initParallax();
    initTilt();
    initReveal();
    initNavBlur();
    initMagneticTags();
    initCounters();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
