/**
 * Carga header y footer desde partials y los inyecta en #header-partial y #footer-partial.
 * En páginas secundarias reescribe los enlaces a index.html#sección.
 */
(function () {
  'use strict';

  var HEADER_PLACEHOLDER_ID = 'header-partial';
  var FOOTER_PLACEHOLDER_ID = 'footer-partial';

  function getPlaceholder(id) {
    return document.getElementById(id);
  }

  function isOnIndexPage() {
    var path = window.location.pathname || '';
    var name = path.split('/').pop() || '';
    return !name || name === 'index.html' || name === '';
  }

  function getPageContext() {
    var path = window.location.pathname || '';
    var inShop = /\/shop(\/|$)/.test(path);
    var prefix = inShop ? '../' : '';
    var currentPage = null;

    if (/projects/i.test(path)) currentPage = 'projects';
    else if (inShop) currentPage = 'shop';

    return {
      prefix: prefix,
      indexUrl: prefix + 'index.html',
      shopUrl: inShop ? './' : 'shop/',
      currentPage: currentPage
    };
  }

  function closeMobileNav() {
    var navbar = document.getElementById('navbar');
    var burger = document.getElementById('navBurger');
    var backdrop = document.getElementById('navBackdrop');
    if (!navbar) return;
    navbar.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    if (burger) {
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Abrir menú');
    }
    if (backdrop) backdrop.hidden = true;
  }

  function openMobileNav() {
    var navbar = document.getElementById('navbar');
    var burger = document.getElementById('navBurger');
    var backdrop = document.getElementById('navBackdrop');
    if (!navbar) return;
    navbar.classList.add('is-open');
    document.body.classList.add('nav-open');
    if (burger) {
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Cerrar menú');
    }
    if (backdrop) backdrop.hidden = false;
  }

  function setupMobileNav() {
    var navbar = document.getElementById('navbar');
    var burger = document.getElementById('navBurger');
    var backdrop = document.getElementById('navBackdrop');
    if (!navbar || !burger || burger.dataset.bound === '1') return;
    burger.dataset.bound = '1';

    burger.addEventListener('click', function () {
      if (navbar.classList.contains('is-open')) closeMobileNav();
      else openMobileNav();
    });

    if (backdrop) backdrop.addEventListener('click', closeMobileNav);

    navbar.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMobileNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeMobileNav();
    });
  }

  function applyNavForSubpage() {
    var ctx = getPageContext();
    var logo = document.querySelector('.logo');
    var navLinks = document.querySelectorAll('.nav-links a[data-section]');

    if (isOnIndexPage()) {
      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('data-section') === 'home');
      });
      setupMobileNav();
      return;
    }

    if (logo) logo.setAttribute('href', ctx.indexUrl);

    navLinks.forEach(function (link) {
      var section = link.getAttribute('data-section');
      if (section === 'shop') {
        link.setAttribute('href', ctx.shopUrl);
        link.classList.toggle('active', ctx.currentPage === 'shop');
      } else {
        link.setAttribute('href', ctx.indexUrl + '#' + section);
        link.classList.toggle('active', ctx.currentPage === section);
      }
    });

    var navbar = document.getElementById('navbar');
    if (navbar) {
      window.addEventListener('scroll', function () {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
      });
    }

    setupMobileNav();
  }

  function loadPartials() {
    var headerEl = getPlaceholder(HEADER_PLACEHOLDER_ID);
    var footerEl = getPlaceholder(FOOTER_PLACEHOLDER_ID);
    if (!headerEl && !footerEl) return Promise.resolve();

    var prefix = getPageContext().prefix;
    var headerUrl = prefix + 'static/partials/header.html';
    var footerUrl = prefix + 'static/partials/footer.html';

    return Promise.all([
      headerEl ? fetch(headerUrl).then(function (r) { return r.text(); }) : Promise.resolve(''),
      footerEl ? fetch(footerUrl).then(function (r) { return r.text(); }) : Promise.resolve('')
    ]).then(function (results) {
      if (headerEl && results[0]) headerEl.innerHTML = results[0];
      if (footerEl && results[1]) footerEl.innerHTML = results[1];
      applyNavForSubpage();
      document.dispatchEvent(new Event('partialsLoaded'));
    }).catch(function (err) {
      console.warn('Partials load failed:', err);
      document.dispatchEvent(new Event('partialsLoaded'));
    });
  }

  if (getPlaceholder(HEADER_PLACEHOLDER_ID) || getPlaceholder(FOOTER_PLACEHOLDER_ID)) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', loadPartials);
    } else {
      loadPartials();
    }
  }
})();
