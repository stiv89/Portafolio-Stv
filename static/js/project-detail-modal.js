/**
 * Modal tipo blog para ver el detalle de un proyecto.
 * Usa el mismo formato que projects.json: title, category, description, image, technologies, links.
 */
(function () {
  'use strict';

  var MODAL_ID = 'project-detail-modal';
  var BODY_CLASS = 'project-detail-open';

  function getLang(project) {
    return (typeof window.getCurrentLang === 'function' && window.getCurrentLang()) || localStorage.getItem('portfolio-lang') || 'es';
  }

  function text(project, key, lang) {
    var obj = project[key];
    if (!obj) return '';
    return obj[lang] || obj.es || obj.en || '';
  }

  function openProjectDetail(project, lang) {
    lang = lang || getLang(project);
    var title = text(project, 'title', lang);
    var category = text(project, 'category', lang);
    var description = text(project, 'description', lang);
    var image = project.image || '';
    var technologies = project.technologies || [];
    var links = project.links || { demo: '#', code: '#' };

    var existing = document.getElementById(MODAL_ID);
    if (existing) existing.remove();

    var demoLabel = lang === 'es' ? 'Ver demo' : 'View demo';
    var codeLabel = lang === 'es' ? 'Código' : 'Code';
    var closeLabel = lang === 'es' ? 'Cerrar' : 'Close';

    var modal = document.createElement('div');
    modal.id = MODAL_ID;
    modal.className = 'project-detail-modal';
    modal.innerHTML =
      '<div class="project-detail-backdrop" aria-hidden="true"></div>' +
      '<div class="project-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="project-detail-title">' +
        '<button type="button" class="project-detail-close" aria-label="' + closeLabel + '"><i class="fas fa-times"></i></button>' +
        '<div class="project-detail-hero">' +
          '<img src="' + (image || '') + '" alt="' + (title || '') + '" onerror="this.style.display=\'none\'">' +
        '</div>' +
        '<div class="project-detail-body">' +
          '<span class="project-detail-category">' + category + '</span>' +
          '<h2 id="project-detail-title" class="project-detail-title">' + (title || '') + '</h2>' +
          '<p class="project-detail-description">' + (description || '') + '</p>' +
          (technologies.length ? '<div class="project-detail-tech">' + technologies.map(function (t) { return '<span class="project-detail-pill">' + t + '</span>'; }).join('') + '</div>' : '') +
          '<div class="project-detail-actions">' +
            (links.demo && links.demo !== '#' ? '<a href="' + links.demo + '" class="project-detail-btn project-detail-btn-primary" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> ' + demoLabel + '</a>' : '') +
            (links.code && links.code !== '#' ? '<a href="' + links.code + '" class="project-detail-btn project-detail-btn-secondary" target="_blank" rel="noopener"><i class="fab fa-github"></i> ' + codeLabel + '</a>' : '') +
          '</div>' +
        '</div>' +
      '</div>';

    var style = document.getElementById('project-detail-modal-styles');
    if (!style) {
      style = document.createElement('style');
      style.id = 'project-detail-modal-styles';
      style.textContent = [
        '.project-detail-modal { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 20px; box-sizing: border-box; }',
        '.project-detail-backdrop { position: absolute; inset: 0; background: rgba(20,18,16,0.6); backdrop-filter: blur(8px); }',
        '.project-detail-dialog { position: relative; width: 100%; max-width: 640px; max-height: 90vh; overflow: auto; background: var(--primary-bg, #fff); border-radius: 16px; box-shadow: 0 24px 48px rgba(0,0,0,0.2); border: 1px solid var(--border, rgba(0,0,0,0.1)); }',
        '.project-detail-close { position: absolute; top: 12px; right: 12px; z-index: 2; width: 40px; height: 40px; border: none; border-radius: 10px; background: rgba(255,255,255,0.9); color: var(--ink, var(--text-primary, #1a1a1a)); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 18px; transition: background 0.2s; }',
        '.project-detail-close:hover { background: #fff; }',
        '.project-detail-hero { width: 100%; height: 220px; background: var(--secondary-bg, #f5f5f5); overflow: hidden; border-radius: 16px 16px 0 0; }',
        '.project-detail-hero img { width: 100%; height: 100%; object-fit: cover; }',
        '.project-detail-body { padding: 24px; }',
        '.project-detail-category { display: inline-block; font-family: Syne Mono, monospace; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: var(--ink-3, var(--text-secondary, #666)); margin-bottom: 8px; }',
        '.project-detail-title { font-family: Instrument Serif, serif; font-size: 28px; font-style: italic; color: var(--ink, var(--text-primary, #1a1a1a)); margin: 0 0 16px; line-height: 1.2; }',
        '.project-detail-description { font-family: Syne, sans-serif; font-size: 15px; color: var(--ink-2, var(--text-secondary, #4a4a4a)); line-height: 1.6; margin: 0 0 20px; }',
        '.project-detail-tech { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }',
        '.project-detail-pill { font-family: Syne Mono, monospace; font-size: 11px; padding: 6px 12px; border-radius: 8px; background: rgba(20,18,16,0.06); border: 1px solid var(--border, rgba(0,0,0,0.1)); color: var(--ink-2, var(--text-secondary, #4a4a4a)); }',
        '.project-detail-actions { display: flex; gap: 12px; flex-wrap: wrap; }',
        '.project-detail-btn { display: inline-flex; align-items: center; gap: 8px; padding: 12px 20px; border-radius: 10px; font-family: Syne Mono, monospace; font-size: 13px; text-decoration: none; transition: transform 0.2s, box-shadow 0.2s; }',
        '.project-detail-btn-primary { background: var(--ink, var(--text-primary, #1a1a1a)); color: var(--primary-bg, #fff); border: 1px solid var(--ink, #1a1a1a); box-shadow: 3px 3px 0 rgba(0,0,0,0.15); }',
        '.project-detail-btn-primary:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 rgba(0,0,0,0.15); }',
        '.project-detail-btn-secondary { background: transparent; color: var(--ink, var(--text-primary, #1a1a1a)); border: 1.5px solid var(--border-strong, rgba(0,0,0,0.2)); }',
        '.project-detail-btn-secondary:hover { background: rgba(20,18,16,0.05); }',
        'body.project-detail-open { overflow: hidden; }',
        '.project-detail-modal { opacity: 0; transition: opacity 0.25s ease; }',
        '.project-detail-modal.is-open { opacity: 1; }',
        '.project-detail-dialog { transform: scale(0.96); transition: transform 0.25s ease; }',
        '.project-detail-modal.is-open .project-detail-dialog { transform: scale(1); }'
      ].join('\n');
      document.head.appendChild(style);
    }

    function close() {
      modal.classList.remove('is-open');
      document.body.classList.remove(BODY_CLASS);
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { modal.remove(); }, 200);
    }

    function onKey(e) {
      if (e.key === 'Escape') close();
    }

    modal.querySelector('.project-detail-backdrop').addEventListener('click', close);
    modal.querySelector('.project-detail-close').addEventListener('click', close);
    modal.querySelector('.project-detail-dialog').addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('keydown', onKey);

    document.body.appendChild(modal);
    document.body.classList.add(BODY_CLASS);
    requestAnimationFrame(function () { modal.classList.add('is-open'); });
  }

  window.openProjectDetail = openProjectDetail;
})();
