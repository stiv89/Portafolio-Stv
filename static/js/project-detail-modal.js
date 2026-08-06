/**
 * Premium project case-study modal for the collage.
 * Supports images[], problem/solution/role/duration, accent, links, caseStudy.
 */
(function () {
  'use strict';

  var MODAL_ID = 'project-detail-modal';
  var BODY_CLASS = 'project-detail-open';

  function getLang() {
    return (typeof window.getCurrentLang === 'function' && window.getCurrentLang()) ||
      localStorage.getItem('portfolio-lang') ||
      'es';
  }

  function text(obj, lang) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.es || obj.en || '';
  }

  function escapeAttr(s) {
    return String(s || '').replace(/"/g, '&quot;');
  }

  function openProjectDetail(project, lang) {
    lang = lang || getLang();
    var title = text(project.title, lang);
    var category = text(project.category, lang);
    var description = text(project.description, lang);
    var problem = text(project.problem, lang);
    var solution = text(project.solution, lang);
    var role = text(project.role, lang);
    var duration = text(project.duration, lang);
    var technologies = project.technologies || [];
    var links = project.links || { demo: '#', code: '#' };
    var caseStudy = project.caseStudy && project.caseStudy !== '#' ? project.caseStudy : '';
    var accent = project.accent || '#141210';
    var images = (project.images && project.images.length)
      ? project.images
      : (project.image ? [project.image] : []);

    var existing = document.getElementById(MODAL_ID);
    if (existing) existing.remove();

    var L = {
      demo: lang === 'es' ? 'Demo' : 'Demo',
      code: lang === 'es' ? 'GitHub' : 'GitHub',
      overview: lang === 'es' ? 'Overview' : 'Overview',
      close: lang === 'es' ? 'Cerrar' : 'Close',
      tech: lang === 'es' ? 'Tecnologías' : 'Technologies',
      problem: lang === 'es' ? 'Problema' : 'Problem',
      solution: lang === 'es' ? 'Solución' : 'Solution',
      role: lang === 'es' ? 'Mi rol' : 'My role',
      duration: lang === 'es' ? 'Duración' : 'Duration',
      links: lang === 'es' ? 'Links' : 'Links'
    };

    var galleryHTML = '';
    if (images.length === 1) {
      galleryHTML = '<div class="pd-gallery pd-gallery--one"><img src="' + escapeAttr(images[0]) + '" alt="' + escapeAttr(title) + '"></div>';
    } else if (images.length > 1) {
      galleryHTML =
        '<div class="pd-gallery pd-gallery--multi">' +
          '<div class="pd-gallery-main"><img src="' + escapeAttr(images[0]) + '" alt="' + escapeAttr(title) + '"></div>' +
          '<div class="pd-gallery-side">' +
            images.slice(1, 5).map(function (src) {
              return '<div class="pd-gallery-thumb"><img src="' + escapeAttr(src) + '" alt=""></div>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    function storyBlock(label, value) {
      if (!value) return '';
      return '<div class="pd-story-item"><h4>' + label + '</h4><p>' + value + '</p></div>';
    }

    var actions =
      '<div class="pd-actions">' +
        (links.demo && links.demo !== '#' ? '<a href="' + escapeAttr(links.demo) + '" class="pd-btn pd-btn-primary" target="_blank" rel="noopener">' + L.demo + '</a>' : '') +
        (caseStudy ? '<a href="' + escapeAttr(caseStudy) + '" class="pd-btn pd-btn-secondary" rel="noopener">' + L.overview + '</a>' : '') +
        (links.code && links.code !== '#' ? '<a href="' + escapeAttr(links.code) + '" class="pd-btn pd-btn-secondary" target="_blank" rel="noopener">' + L.code + '</a>' : '') +
      '</div>';

    var modal = document.createElement('div');
    modal.id = MODAL_ID;
    modal.className = 'project-detail-modal';
    modal.style.setProperty('--pd-accent', accent);
    modal.innerHTML =
      '<div class="pd-backdrop" aria-hidden="true"></div>' +
      '<div class="pd-dialog" role="dialog" aria-modal="true" aria-labelledby="project-detail-title">' +
        '<button type="button" class="pd-close" aria-label="' + L.close + '"><i class="fas fa-times"></i></button>' +
        galleryHTML +
        '<div class="pd-body">' +
          '<span class="pd-category">' + category + '</span>' +
          '<h2 id="project-detail-title" class="pd-title">' + title + '</h2>' +
          (description ? '<p class="pd-lead">' + description + '</p>' : '') +
          (technologies.length
            ? '<div class="pd-block"><h3>' + L.tech + '</h3><div class="pd-tech">' +
              technologies.map(function (t) { return '<span>' + t + '</span>'; }).join('') +
              '</div></div>'
            : '') +
          '<div class="pd-story">' +
            storyBlock(L.problem, problem) +
            storyBlock(L.solution, solution) +
            storyBlock(L.role, role) +
            storyBlock(L.duration, duration) +
          '</div>' +
          '<div class="pd-block"><h3>' + L.links + '</h3>' + actions + '</div>' +
        '</div>' +
      '</div>';

    ensureStyles();

    function close() {
      modal.classList.remove('is-open');
      document.body.classList.remove(BODY_CLASS);
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { modal.remove(); }, 220);
    }

    function onKey(e) {
      if (e.key === 'Escape') close();
    }

    modal.querySelector('.pd-backdrop').addEventListener('click', close);
    modal.querySelector('.pd-close').addEventListener('click', close);
    document.addEventListener('keydown', onKey);

    document.body.appendChild(modal);
    document.body.classList.add(BODY_CLASS);
    requestAnimationFrame(function () { modal.classList.add('is-open'); });
  }

  function ensureStyles() {
    if (document.getElementById('project-detail-modal-styles')) return;
    var style = document.createElement('style');
    style.id = 'project-detail-modal-styles';
    style.textContent = [
      '.project-detail-modal{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;opacity:0;transition:opacity .25s ease}',
      '.project-detail-modal.is-open{opacity:1}',
      '.pd-backdrop{position:absolute;inset:0;background:rgba(20,18,16,.62);backdrop-filter:blur(10px)}',
      '.pd-dialog{position:relative;width:min(920px,100%);max-height:92vh;overflow:auto;background:var(--primary-bg,#f8f6f1);border-radius:20px;border:1px solid rgba(20,18,16,.08);box-shadow:0 30px 80px -30px rgba(0,0,0,.45);transform:translateY(12px) scale(.98);transition:transform .25s ease}',
      '.project-detail-modal.is-open .pd-dialog{transform:none}',
      '.pd-close{position:sticky;top:12px;float:right;margin:12px 12px 0 0;z-index:3;width:40px;height:40px;border:0;border-radius:12px;background:rgba(255,255,255,.92);color:#141210;cursor:pointer;display:grid;place-items:center;box-shadow:0 4px 16px rgba(0,0,0,.12)}',
      '.pd-gallery{display:grid;gap:4px;background:rgba(20,18,16,.04);border-radius:20px 20px 0 0;overflow:hidden}',
      '.pd-gallery--one img{width:100%;max-height:360px;object-fit:cover;display:block}',
      '.pd-gallery--multi{grid-template-columns:1.5fr .9fr;grid-template-rows:minmax(180px,280px)}',
      '.pd-gallery-main,.pd-gallery-thumb{min-height:0;overflow:hidden;background:#ddd8ce}',
      '.pd-gallery-main img,.pd-gallery-thumb img{width:100%;height:100%;object-fit:cover;display:block}',
      '.pd-gallery-side{display:grid;grid-template-columns:1fr 1fr;gap:4px;min-height:0}',
      '.pd-body{padding:28px 28px 32px;clear:both}',
      '.pd-category{display:inline-block;font-family:Syne Mono,monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--pd-accent,#141210);margin-bottom:8px}',
      '.pd-title{margin:0 0 14px;font-family:Instrument Serif,serif;font-style:italic;font-size:clamp(30px,4vw,42px);line-height:1.08;letter-spacing:-.02em;color:var(--ink,#141210)}',
      '.pd-lead{margin:0 0 24px;font-family:Syne,sans-serif;font-size:16px;line-height:1.6;color:var(--ink-2,#5a5248)}',
      '.pd-block{margin-bottom:22px}',
      '.pd-block h3,.pd-story-item h4{margin:0 0 10px;font-family:Syne Mono,monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3,#8a8278)}',
      '.pd-tech{display:flex;flex-wrap:wrap;gap:8px}',
      '.pd-tech span{font-family:Syne Mono,monospace;font-size:11px;padding:7px 12px;border-radius:999px;border:1px solid rgba(20,18,16,.12);color:var(--ink-2,#5a5248);background:rgba(20,18,16,.03)}',
      '.pd-story{display:grid;grid-template-columns:1fr 1fr;gap:16px 20px;margin-bottom:22px}',
      '.pd-story-item p{margin:0;font-family:Syne,sans-serif;font-size:14px;line-height:1.55;color:var(--ink-2,#5a5248)}',
      '.pd-actions{display:flex;flex-wrap:wrap;gap:10px}',
      '.pd-btn{display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:999px;font-family:Syne Mono,monospace;font-size:12px;letter-spacing:.04em;text-decoration:none;text-transform:uppercase;transition:transform .2s ease,background .2s ease}',
      '.pd-btn-primary{background:var(--pd-accent,#141210);color:#fff}',
      '.pd-btn-primary:hover{transform:translateY(-1px)}',
      '.pd-btn-secondary{background:transparent;color:var(--ink,#141210);border:1px solid rgba(20,18,16,.2)}',
      '.pd-btn-secondary:hover{background:rgba(20,18,16,.04)}',
      'body.project-detail-open{overflow:hidden}',
      '@media (max-width:720px){.pd-gallery--multi{grid-template-columns:1fr;grid-template-rows:auto}.pd-gallery-side{grid-template-columns:repeat(4,1fr);max-height:88px}.pd-story{grid-template-columns:1fr}.pd-body{padding:22px 18px 26px}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  window.openProjectDetail = openProjectDetail;
})();
