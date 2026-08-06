/**
 * Interactive projects collage for the landing page.
 * Loads static/data/projects.json (or Supabase fallback via same shape).
 */
(function () {
  'use strict';

  class ProjectCollage {
    constructor() {
      this.root = document.getElementById('projects');
      this.grid = document.getElementById('collageGrid');
      this.filtersEl = document.getElementById('projectFilters');
      this.countEl = document.getElementById('collageCount');
      this.yearsEl = document.getElementById('collageYears');
      this.projectsData = null;
      this.filtered = [];
      this.currentFilter = 'ALL';
      this.currentLang = localStorage.getItem('portfolio-lang') || 'es';
    }

    async init() {
      if (!this.root || !this.grid) return;
      try {
        await this.loadData();
        this.renderFilters();
        this.applyFilter('ALL');
        this.bindEvents();
        this.updateStats();
      } catch (err) {
        console.error('Collage init failed:', err);
        this.grid.innerHTML = '<div class="collage-empty">No se pudieron cargar los proyectos.</div>';
      }
    }

    async loadData() {
      const fromSupabase = await this.fetchFromSupabase();
      if (fromSupabase) {
        this.projectsData = fromSupabase;
        return;
      }
      const res = await fetch('static/data/projects.json');
      if (!res.ok) throw new Error('projects.json failed');
      this.projectsData = await res.json();
    }

    async fetchFromSupabase() {
      const config = window.SupabaseConfig;
      if (!config || !config.url || !config.anonKey || config.anonKey === 'TU_ANON_O_PUBLISHABLE_KEY') {
        return null;
      }
      try {
        const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
        const supabase = createClient(config.url, config.anonKey);
        const { data: rows, error } = await supabase
          .from('projects')
          .select('*')
          .order('sort_order', { ascending: true });
        if (error || !rows || !rows.length) return null;
        const projects = rows.map((r) => ({
          id: r.id,
          type: r.type,
          size: r.size || 'md',
          accent: r.accent || '#141210',
          tags: Array.isArray(r.tags) ? r.tags : [r.type],
          title: { es: r.title_es, en: r.title_en },
          category: { es: r.category_es, en: r.category_en },
          description: { es: r.description_es, en: r.description_en },
          image: r.image || '',
          images: Array.isArray(r.images) && r.images.length ? r.images : (r.image ? [r.image] : []),
          technologies: Array.isArray(r.technologies) ? r.technologies : [],
          problem: r.problem_es ? { es: r.problem_es, en: r.problem_en || r.problem_es } : null,
          solution: r.solution_es ? { es: r.solution_es, en: r.solution_en || r.solution_es } : null,
          role: r.role_es ? { es: r.role_es, en: r.role_en || r.role_es } : null,
          duration: r.duration_es ? { es: r.duration_es, en: r.duration_en || r.duration_es } : null,
          links: { demo: r.link_demo || '#', code: r.link_code || '#' },
          caseStudy: r.case_study || ''
        }));
        return {
          filters: ['ALL', 'Fullstack', 'SaaS', 'UX/UI', 'Marketing', 'Mobile'],
          stats: { years: '2022 — 2026' },
          projects
        };
      } catch (e) {
        console.warn('Supabase collage fallback:', e);
        return null;
      }
    }

    t(obj) {
      if (!obj) return '';
      if (typeof obj === 'string') return obj;
      return obj[this.currentLang] || obj.es || obj.en || '';
    }

    renderFilters() {
      if (!this.filtersEl) return;
      const list = (this.projectsData.filters && this.projectsData.filters.length)
        ? this.projectsData.filters
        : ['ALL', 'Fullstack', 'UX/UI', 'Marketing'];

      this.filtersEl.innerHTML = list.map((f) => {
        const label = f === 'ALL'
          ? (this.currentLang === 'es' ? 'Todos' : 'All')
          : f;
        const active = f === this.currentFilter ? ' active' : '';
        return `<button type="button" class="project-chip${active}" data-filter="${f}">${label}</button>`;
      }).join('');
    }

    applyFilter(filter) {
      this.currentFilter = filter;
      const all = this.projectsData.projects || [];
      this.filtered = filter === 'ALL'
        ? all.slice()
        : all.filter((p) => (p.tags || []).includes(filter) || p.type === filter);

      if (this.filtersEl) {
        this.filtersEl.querySelectorAll('.project-chip').forEach((btn) => {
          btn.classList.toggle('active', btn.getAttribute('data-filter') === filter);
        });
      }

      this.renderGrid();
      this.updateStats();
    }

    renderGrid() {
      if (!this.filtered.length) {
        this.grid.innerHTML = `<div class="collage-empty">${this.currentLang === 'es' ? 'No hay proyectos en este filtro.' : 'No projects in this filter.'}</div>`;
        return;
      }

      this.grid.innerHTML = this.filtered.map((project, index) => this.cardHTML(project, index)).join('');

      this.grid.querySelectorAll('.collage-card').forEach((card) => {
        const idx = Number(card.getAttribute('data-index'));
        card.addEventListener('click', () => this.open(this.filtered[idx]));
        card.addEventListener('mousemove', (e) => this.parallax(card, e));
        card.addEventListener('mouseleave', () => this.resetParallax(card));
      });
    }

    cardHTML(project, index) {
      const title = this.t(project.title);
      const category = this.t(project.category);
      const size = project.size || 'md';
      const accent = project.accent || '#141210';
      const images = (project.images && project.images.length)
        ? project.images.slice(0, 4)
        : (project.image ? [project.image] : []);
      const shots = Math.max(1, Math.min(4, images.length));
      const techs = (project.technologies || []).slice(0, 4).join(' · ');
      const cta = this.currentLang === 'es' ? 'Ver caso' : 'View case';

      const shotsHTML = images.slice(0, shots).map((src, i) => `
        <div class="collage-shot"${i === 0 ? ' data-main="true"' : ''}>
          <img src="${src}" alt="" loading="${index < 3 ? 'eager' : 'lazy'}" decoding="async">
        </div>
      `).join('');

      return `
        <button type="button" class="collage-card collage-card--${size}" data-index="${index}" style="--accent: ${accent}" aria-label="${title}">
          <div class="collage-card-media" data-shots="${shots}">${shotsHTML}</div>
          <div class="collage-card-overlay">
            <div class="collage-card-meta">
              <span class="collage-card-cat">${category}</span>
              <h3 class="collage-card-title">${title}</h3>
              ${techs ? `<p class="collage-card-tech">${techs}</p>` : ''}
              <span class="collage-card-cta">${cta}</span>
            </div>
          </div>
        </button>
      `;
    }

    parallax(card, e) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.querySelectorAll('.collage-shot img').forEach((img, i) => {
        const depth = 8 + i * 3;
        img.style.transform = `scale(1.08) translate(${x * depth}px, ${y * depth}px)`;
      });
    }

    resetParallax(card) {
      card.querySelectorAll('.collage-shot img').forEach((img) => {
        img.style.transform = '';
      });
    }

    open(project) {
      if (!project) return;
      if (typeof window.openProjectDetail === 'function') {
        window.openProjectDetail(project, this.currentLang);
      }
    }

    updateStats() {
      const total = (this.projectsData.projects || []).length;
      const years = (this.projectsData.stats && this.projectsData.stats.years) || '2022 — 2026';
      if (this.countEl) {
        this.countEl.textContent = this.currentLang === 'es'
          ? `${total} proyectos`
          : `${total} projects`;
      }
      if (this.yearsEl) this.yearsEl.textContent = years;
    }

    bindEvents() {
      if (this.filtersEl) {
        this.filtersEl.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-filter]');
          if (!btn) return;
          this.applyFilter(btn.getAttribute('data-filter'));
        });
      }

      window.addEventListener('languageChange', (e) => {
        this.currentLang = (e.detail && e.detail.lang) || this.currentLang;
        this.renderFilters();
        this.renderGrid();
        this.updateStats();
      });
    }
  }

  function boot() {
    const collage = new ProjectCollage();
    collage.init();
    window.projectCollage = collage;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
