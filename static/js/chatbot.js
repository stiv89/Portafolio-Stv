/**
 * Chatbot guía — saluda y sugiere secciones para recorrer la página.
 * Estilo grunge, mismo tono que el portfolio.
 */
(function () {
  'use strict';

  var lang = (function () {
    try {
      return localStorage.getItem('portfolio-lang') || (document.documentElement.lang || 'es').slice(0, 2);
    } catch (e) {
      return 'es';
    }
  })();

  var SESSION_KEY = 'chatbot-opened-once';
  var sectionIds = ['home', 'projects', 'experience', 'volunteer', 'certifications', 'contact'];

  var texts = {
    es: {
      title: 'Guía',
      funFactLabel: 'Dato curioso',
      greeting: '¡Hola!',
      firstOpen: '¡Hola! ¿Te ayudo?',
      firstOpenSub: 'Elige una sección y te guío.',
      firstOpenFact: 'Este portfolio está hecho a mano con mucho café.',
      bySection: {
        home: 'Estás al inicio. ¿Por dónde quieres que te guíe?',
        projects: 'Aquí están mis proyectos. ¿Quieres que te lleve a uno?',
        experience: 'Esta es mi experiencia. ¿Te cuento más?',
        volunteer: 'Mis voluntariados. ¿Te interesa?',
        certifications: 'Certificaciones y cursos. ¿Las vemos?',
        contact: '¿Listo para contactar? Te ayudo a llegar.'
      },
      funFact: {
        home: 'Este portfolio está hecho a mano con mucho café.',
        projects: 'Algunos proyectos unen diseño UX y código desde cero.',
        experience: 'He trabajado en remoto y en oficina; me adapto a ambos.',
        volunteer: 'El voluntariado me enseñó más de lo que imaginaba.',
        certifications: 'Sigo aprendiendo: cursos y certs siempre en marcha.',
        contact: 'Suelo responder en menos de 24 h.'
      },
      bubbleMsg: {
        home: '¿Por dónde empezamos?',
        projects: '¿Mis proyectos?',
        experience: '¿Mi experiencia?',
        volunteer: '¿Voluntariados?',
        certifications: '¿Certificaciones?',
        contact: '¿Contacto?'
      },
      suggestions: [
        { id: 'projects', label: 'Mis proyectos', icon: 'fa-layer-group' },
        { id: 'experience', label: 'Experiencia', icon: 'fa-briefcase' },
        { id: 'volunteer', label: 'Voluntariados', icon: 'fa-hand-holding-heart' },
        { id: 'certifications', label: 'Certificaciones', icon: 'fa-certificate' },
        { id: 'contact', label: 'Contacto', icon: 'fa-envelope' }
      ]
    },
    en: {
      title: 'Guide',
      funFactLabel: 'Fun fact',
      greeting: 'Hi!',
      firstOpen: 'Hi! Can I help?',
      firstOpenSub: 'Pick a section and I\'ll guide you.',
      firstOpenFact: 'This portfolio was hand-crafted with a lot of coffee.',
      bySection: {
        home: 'You\'re at the start. Where should I guide you?',
        projects: 'Here are my projects. Want me to take you to one?',
        experience: 'This is my experience. Want to know more?',
        volunteer: 'My volunteer work. Interested?',
        certifications: 'Certifications and courses. Shall we look?',
        contact: 'Ready to get in touch? I can help you get there.'
      },
      funFact: {
        home: 'This portfolio was hand-crafted with a lot of coffee.',
        projects: 'Some projects combine UX design and code from scratch.',
        experience: 'I\'ve worked remote and on-site; I adapt to both.',
        volunteer: 'Volunteering taught me more than I expected.',
        certifications: 'Always learning: courses and certs on the go.',
        contact: 'I usually reply within 24 hours.'
      },
      bubbleMsg: {
        home: 'Where to start?',
        projects: 'My projects?',
        experience: 'My experience?',
        volunteer: 'Volunteer?',
        certifications: 'Certifications?',
        contact: 'Contact?'
      },
      suggestions: [
        { id: 'projects', label: 'My projects', icon: 'fa-layer-group' },
        { id: 'experience', label: 'Experience', icon: 'fa-briefcase' },
        { id: 'volunteer', label: 'Volunteer work', icon: 'fa-hand-holding-heart' },
        { id: 'certifications', label: 'Certifications', icon: 'fa-certificate' },
        { id: 'contact', label: 'Contact', icon: 'fa-envelope' }
      ]
    }
  };

  var t = texts[lang] || texts.es;
  var currentGreeting = '';
  var currentSub = '';

  function getCurrentSection() {
    if (!isIndex()) return 'projects';
    var viewportMid = window.scrollY + window.innerHeight / 2;
    var found = 'home';
    for (var i = 0; i < sectionIds.length; i++) {
      var el = document.getElementById(sectionIds[i]);
      if (!el) continue;
      var rect = el.getBoundingClientRect();
      var top = rect.top + window.scrollY;
      var bottom = top + rect.height;
      if (viewportMid >= top && viewportMid <= bottom) {
        found = sectionIds[i];
        break;
      }
      if (viewportMid < top) break;
      found = sectionIds[i];
    }
    return found;
  }

  function getGreetingForOpen() {
    t = getTexts();
    var isFirst = !sessionStorage.getItem(SESSION_KEY);
    if (isFirst) {
      return { greeting: t.firstOpen, sub: t.firstOpenSub };
    }
    var section = getCurrentSection();
    var sub = (t.bySection && t.bySection[section]) ? t.bySection[section] : t.firstOpenSub;
    return { greeting: t.greeting || t.firstOpen, sub: sub };
  }

  function getBubbleMessage() {
    t = getTexts();
    var section = getCurrentSection();
    return (t.bubbleMsg && t.bubbleMsg[section]) ? t.bubbleMsg[section] : (t.bubbleMsg && t.bubbleMsg.home) ? t.bubbleMsg.home : '¿Te ayudo?';
  }

  function getFunFact() {
    t = getTexts();
    var isFirst = !sessionStorage.getItem(SESSION_KEY);
    if (isFirst && t.firstOpenFact) return t.firstOpenFact;
    var section = getCurrentSection();
    return (t.funFact && t.funFact[section]) ? t.funFact[section] : (t.firstOpenFact || '');
  }

  function isIndex() {
    var path = (window.location.pathname || '').split('/').pop() || '';
    return !path || path === 'index.html' || path === '';
  }

  function scrollToSection(sectionId) {
    if (isIndex()) {
      var el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.location.href = 'index.html#' + sectionId;
    }
  }

  function buildMarkup() {
    var g = getGreetingForOpen();
    var fact = getFunFact();
    var factHtml = fact ? ('<div class="chatbot-funfact"><span class="chatbot-funfact-label">' + (t.funFactLabel || '') + '</span> ' + fact + '</div>') : '';
    var chipsHtml = t.suggestions.map(function (s) {
      return '<button type="button" class="chatbot-chip" data-section="' + s.id + '"><i class="fas ' + s.icon + '"></i> ' + s.label + '</button>';
    }).join('');

    var bubbleText = getBubbleMessage();
    return (
      '<div class="chatbot-wrap" id="chatbot-wrap">' +
        '<div class="chatbot-panel" id="chatbot-panel" role="dialog" aria-label="' + t.title + '">' +
          '<div class="chatbot-header">' +
            '<span class="chatbot-title">' + t.title + '</span>' +
            '<button type="button" class="chatbot-close" id="chatbot-close" aria-label="Cerrar"><i class="fas fa-times"></i></button>' +
          '</div>' +
          '<div class="chatbot-messages">' +
            '<div class="chatbot-msg bot">' +
              '<div class="chatbot-msg-bubble">' +
                '<div class="chatbot-greeting">' + g.greeting + '</div>' +
                '<div class="chatbot-sub">' + g.sub + '</div>' +
                factHtml +
                '<div class="chatbot-suggestions">' + chipsHtml + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="chatbot-emergent" id="chatbot-emergent" aria-hidden="true">' +
          '<span class="chatbot-emergent-text" id="chatbot-emergent-text">' + bubbleText + '</span>' +
        '</div>' +
        '<button type="button" class="chatbot-toggle" id="chatbot-toggle" aria-label="' + t.title + '"><i class="fas fa-comment-dots"></i></button>' +
      '</div>'
    );
  }

  function getTexts() {
    try {
      lang = localStorage.getItem('portfolio-lang') || (document.documentElement.lang || 'es').slice(0, 2);
    } catch (e) {}
    return texts[lang] || texts.es;
  }

  function updatePanelContent() {
    var panel = document.getElementById('chatbot-panel');
    if (!panel) return;
    t = getTexts();
    var g = getGreetingForOpen();
    var fact = getFunFact();
    var factHtml = fact ? ('<div class="chatbot-funfact"><span class="chatbot-funfact-label">' + (t.funFactLabel || '') + '</span> ' + fact + '</div>') : '';
    var messages = panel.querySelector('.chatbot-messages');
    if (!messages) return;
    var chipsHtml = t.suggestions.map(function (s) {
      return '<button type="button" class="chatbot-chip" data-section="' + s.id + '"><i class="fas ' + s.icon + '"></i> ' + s.label + '</button>';
    }).join('');
    messages.innerHTML = (
      '<div class="chatbot-msg bot">' +
        '<div class="chatbot-msg-bubble">' +
          '<div class="chatbot-greeting">' + g.greeting + '</div>' +
          '<div class="chatbot-sub">' + g.sub + '</div>' +
          factHtml +
          '<div class="chatbot-suggestions">' + chipsHtml + '</div>' +
        '</div>' +
      '</div>'
    );
    var titleEl = panel.querySelector('.chatbot-title');
    if (titleEl) titleEl.textContent = t.title;
  }

  function updateBubbleText() {
    var el = document.getElementById('chatbot-emergent-text');
    if (el) el.textContent = getFunFact() || getBubbleMessage();
  }

  function init() {
    var wrap = document.getElementById('chatbot-wrap');
    if (wrap) return;

    t = getTexts();
    var container = document.createElement('div');
    container.innerHTML = buildMarkup();
    document.body.appendChild(container.firstElementChild);

    var panel = document.getElementById('chatbot-panel');
    var toggle = document.getElementById('chatbot-toggle');
    var closeBtn = document.getElementById('chatbot-close');
    var wrap = document.getElementById('chatbot-wrap');
    var emergent = document.getElementById('chatbot-emergent');
    var lastSection = getCurrentSection();
    var bubbleAutoHideTimer = null;

    function showBubble() {
      if (emergent && !panel.classList.contains('is-open')) {
        updateBubbleText();
        emergent.classList.add('is-visible');
      }
    }

    function hideBubble() {
      if (emergent) emergent.classList.remove('is-visible');
    }

    function open() {
      hideBubble();
      updatePanelContent();
      if (!sessionStorage.getItem(SESSION_KEY)) {
        sessionStorage.setItem(SESSION_KEY, '1');
      }
      panel.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }

    function close() {
      panel.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      if (panel.classList.contains('is-open')) close(); else open();
    });

    closeBtn.addEventListener('click', close);

    if (wrap && emergent) {
      wrap.addEventListener('mouseenter', showBubble);
      wrap.addEventListener('mouseleave', hideBubble);
      toggle.addEventListener('focus', showBubble);
      toggle.addEventListener('blur', function () { setTimeout(hideBubble, 150); });
    }

    panel.addEventListener('click', function (e) {
      var chip = e.target.closest('.chatbot-chip');
      if (!chip) return;
      var sectionId = chip.getAttribute('data-section');
      if (sectionId) {
        scrollToSection(sectionId);
        close();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) close();
    });

    function onScrollOrSectionChange() {
      var section = getCurrentSection();
      if (section !== lastSection) {
        lastSection = section;
        updateBubbleText();
        if (emergent && !panel.classList.contains('is-open')) {
          emergent.classList.add('is-visible');
          if (bubbleAutoHideTimer) clearTimeout(bubbleAutoHideTimer);
          bubbleAutoHideTimer = setTimeout(hideBubble, 3200);
        }
      }
    }

    var scrollThrottle = null;
    window.addEventListener('scroll', function () {
      if (scrollThrottle) return;
      scrollThrottle = setTimeout(function () {
        scrollThrottle = null;
        onScrollOrSectionChange();
      }, 120);
    }, { passive: true });
    onScrollOrSectionChange();

    /* Al cargar, mostrar la burbuja un momento (también en móvil) */
    setTimeout(function () {
      if (emergent && !panel.classList.contains('is-open')) {
        updateBubbleText();
        emergent.classList.add('is-visible');
        if (bubbleAutoHideTimer) clearTimeout(bubbleAutoHideTimer);
        bubbleAutoHideTimer = setTimeout(hideBubble, 3500);
      }
    }, 800);

    window.addEventListener('languageChange', function () {
      t = getTexts();
      updatePanelContent();
      updateBubbleText();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
