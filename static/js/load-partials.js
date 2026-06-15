/**
 * Carga header y footer desde partials y los inyecta en #header-partial y #footer-partial.
 * En páginas secundarias (ej. projects.html, shop/) reescribe los enlaces a index.html#sección
 * y marca el ítem activo según la página actual.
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

  function applyNavForSubpage() {
    if (isOnIndexPage()) return;

    var ctx = getPageContext();
    var logo = document.querySelector('.logo');
    if (logo) logo.setAttribute('href', ctx.indexUrl);

    var navLinks = document.querySelectorAll('.nav-links a[data-section]');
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
