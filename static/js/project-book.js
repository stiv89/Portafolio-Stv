// Simple Project Carousel - Clean & Easy Navigation
class ProjectBook {
    constructor() {
        this.currentPage = 0;
        this.pages = [];
        this.prevBtn = document.getElementById('prevPage');
        this.nextBtn = document.getElementById('nextPage');
        this.indicators = document.querySelector('.page-indicators');
        this.isAnimating = false;
        this.projectsData = null;
        this.currentLang = localStorage.getItem('portfolio-lang') || 'es';
        this.currentFilter = 'ALL'; // ALL, DEVELOPMENT, UX
        this.filteredProjects = [];
    }

    async init() {
        try {
            // Load projects data from JSON
            await this.loadProjectsData();
            
            // Create filter buttons
            this.createFilterButtons();
            
            // Apply initial filter
            this.applyFilter('ALL');
            
            // Render the book with dynamic content
            this.renderBook();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Show first page
            this.showPage(0);
            this.updateNavigation();
            
            // Hide swipe hint after first interaction
            this.setupSwipeHint();
        } catch (error) {
            console.error('Error initializing project book:', error);
        }
    }

    setupSwipeHint() {
        const swipeHint = document.querySelector('.swipe-hint');
        if (!swipeHint) return;

        let hasInteracted = localStorage.getItem('portfolio-swipe-hint-seen');
        
        if (hasInteracted) {
            swipeHint.style.display = 'none';
        } else {
            // Ocultar después de 5 segundos o después de la primera interacción
            const hideHint = () => {
                swipeHint.style.opacity = '0';
                setTimeout(() => {
                    swipeHint.style.display = 'none';
                    localStorage.setItem('portfolio-swipe-hint-seen', 'true');
                }, 300);
            };

            // Auto-hide después de 5 segundos
            setTimeout(hideHint, 5000);

            // O hide en primera interacción
            const bookEl = document.querySelector('.book');
            const interactions = ['touchstart', 'click'];
            if (bookEl) {
                interactions.forEach(event => {
                    bookEl.addEventListener(event, hideHint, { once: true });
                });
            }
        }
    }

    async loadProjectsData() {
        try {
            const fromSupabase = await this.fetchProjectsFromSupabase();
            if (fromSupabase) {
                this.projectsData = fromSupabase;
                return;
            }
            const response = await fetch('static/data/projects.json');
            if (!response.ok) {
                throw new Error('Failed to load projects data');
            }
            this.projectsData = await response.json();
        } catch (error) {
            console.error('Error loading projects:', error);
            this.projectsData = { projects: [], bookCover: this.getDefaultBookCover(), backCover: this.getDefaultBackCover(), categories: [] };
        }
    }

    getDefaultBookCover() {
        return { title: 'PORTAFOLIO', subtitle: 'ESTEBAN JARA', year: new Date().getFullYear().toString() };
    }

    getDefaultBackCover() {
        return {
            title: { es: '¿Te gusta lo que ves?', en: 'Do you like what you see?' },
            subtitle: { es: 'Hablemos de tu próximo proyecto', en: "Let's talk about your next project" },
            ctaText: { es: 'Contactame', en: 'Contact Me' }
        };
    }

    async fetchProjectsFromSupabase() {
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
            if (error || !rows || rows.length === 0) {
                return null;
            }
            const projects = rows.map((r) => ({
                id: r.id,
                type: r.type,
                title: { es: r.title_es, en: r.title_en },
                category: { es: r.category_es, en: r.category_en },
                description: { es: r.description_es, en: r.description_en },
                image: r.image || '#',
                technologies: Array.isArray(r.technologies) ? r.technologies : [],
                links: { demo: r.link_demo || '#', code: r.link_code || '#' }
            }));
            const categories = [...new Set(rows.map((r) => r.type))];
            return {
                categories: categories.length ? categories : ['DEVELOPMENT', 'UX', 'MARKETING'],
                projects,
                bookCover: this.getDefaultBookCover(),
                backCover: this.getDefaultBackCover()
            };
        } catch (e) {
            console.warn('Supabase projects fallback to JSON:', e);
            return null;
        }
    }

    createFilterButtons() {
        const sectionHeader = document.querySelector('.projects .section-header');
        if (!sectionHeader) return;

        // Create filter container
        const filterContainer = document.createElement('div');
        filterContainer.className = 'project-filters';

        // Start with ALL button
        let buttonsHTML = `
            <button class="filter-btn active" data-filter="ALL">
                <i class="fas fa-th"></i>
                <span data-es="Todos" data-en="All">Todos</span>
            </button>
        `;

        // Add buttons for each category
        const categoryIcons = {
            'DEVELOPMENT': 'fa-code',
            'UX': 'fa-paint-brush',
            'MARKETING': 'fa-bullhorn'
        };

        const categoryLabels = {
            'DEVELOPMENT': { es: 'Desarrollo', en: 'Development' },
            'UX': { es: 'UX/UI', en: 'UX/UI' },
            'MARKETING': { es: 'Marketing', en: 'Marketing' }
        };

        this.projectsData.categories.forEach(category => {
            const icon = categoryIcons[category] || 'fa-folder';
            const labels = categoryLabels[category] || { es: category, en: category };
            buttonsHTML += `
                <button class="filter-btn" data-filter="${category}">
                    <i class="fas ${icon}"></i>
                    <span data-es="${labels.es}" data-en="${labels.en}">${labels.es}</span>
                </button>
            `;
        });

        filterContainer.innerHTML = buttonsHTML;

        // Insert after subtitle
        sectionHeader.appendChild(filterContainer);

        // Add event listeners to filter buttons
        const filterButtons = filterContainer.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                this.applyFilter(filter);
                
                // Update active state
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    applyFilter(filter) {
        this.currentFilter = filter;
        
        if (filter === 'ALL') {
            this.filteredProjects = this.projectsData.projects;
        } else {
            this.filteredProjects = this.projectsData.projects.filter(
                project => project.type === filter
            );
        }
        
        // Re-render book with filtered projects
        if (this.filteredProjects.length > 0) {
            this.renderBook();
            this.showPage(0);
        }
    }

    renderBook() {
        if (!this.filteredProjects || this.filteredProjects.length === 0) return;

        const bookPagesContainer = document.querySelector('.book-pages');
        if (!bookPagesContainer) return;

        // Remove loader
        const loader = bookPagesContainer.querySelector('.page-loader');
        if (loader) {
            loader.remove();
        }

        // Clear existing pages
        bookPagesContainer.innerHTML = '';

        // Render each filtered project page
        this.filteredProjects.forEach((project, index) => {
            const pageElement = this.createProjectPage(project, index);
            bookPagesContainer.appendChild(pageElement);
        });

        // Update pages reference
        this.pages = document.querySelectorAll('.page');

        // Render indicators
        this.renderIndicators();

        // Update cover and back cover
        this.updateCoverContent();
    }

    createProjectPage(project, index) {
        const page = document.createElement('div');
        page.className = `page page-${index + 1}`;
        page.dataset.projectIndex = index;
        if (index === 0) page.classList.add('active');

        const title = project.title[this.currentLang] || project.title.es;
        const category = project.category[this.currentLang] || project.category.es;
        const description = project.description[this.currentLang] || project.description.es;
        const isMobile = window.innerWidth <= 768;
        const maxLength = isMobile ? 80 : 100;
        const truncatedDesc = description.length > maxLength 
            ? description.substring(0, maxLength) + '…' 
            : description;
        const maxTechs = isMobile ? 3 : 4;
        const displayTechs = project.technologies.slice(0, maxTechs);
        const moreTechs = project.technologies.length - maxTechs;
        const links = project.links || {};
        const hasDemo = links.demo && links.demo !== '#';
        const hasCode = links.code && links.code !== '#';
        const caseStudy = project.caseStudy && project.caseStudy !== '#' ? project.caseStudy : '';

        const demoLinkHtml = hasDemo
            ? `<a href="${links.demo}" class="project-link demo" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> <span>Demo</span></a>`
            : '';
        const codeLinkHtml = hasCode
            ? `<a href="${links.code}" class="project-link code" target="_blank" rel="noopener"><i class="fab fa-github"></i> <span>${this.currentLang === 'es' ? 'Código' : 'Code'}</span></a>`
            : '';
        const caseStudyHtml = caseStudy
            ? `<a href="${caseStudy}" class="project-link code" rel="noopener"><i class="fas fa-images"></i> <span>${this.currentLang === 'es' ? 'Overview' : 'Overview'}</span></a>`
            : '';

        page.innerHTML = `
            <div class="page-content project-card-clickable">
                <div class="project-showcase">
                    <div class="project-image">
                        <img src="${project.image}" alt="${title}" onerror="this.onerror=null; this.src='https://via.placeholder.com/600x400/1a1a1a/666666?text=Imagen+no+disponible'" loading="lazy">
                        <div class="project-overlay">
                            <div class="project-category">${category}</div>
                        </div>
                    </div>
                    <div class="project-info">
                        <h3 class="project-title">${title}</h3>
                        <p class="project-description">${truncatedDesc}</p>
                        <div class="project-tech">
                            ${displayTechs.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                            ${moreTechs > 0 ? `<span class="tech-tag">+${moreTechs}</span>` : ''}
                        </div>
                        <div class="project-links">
                            ${demoLinkHtml}
                            ${caseStudyHtml}
                            ${codeLinkHtml}
                            <button type="button" class="project-link project-link-more" aria-label="${this.currentLang === 'es' ? 'Ver más' : 'View more'}"><i class="fas fa-arrow-right"></i> <span>${this.currentLang === 'es' ? 'Ver proyecto' : 'View project'}</span></button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        return page;
    }

    renderIndicators() {
        if (!this.indicators) return;

        this.indicators.innerHTML = '';
        
        this.filteredProjects.forEach((_, index) => {
            const indicator = document.createElement('span');
            indicator.className = 'indicator';
            indicator.dataset.page = index;
            if (index === 0) indicator.classList.add('active');
            
            indicator.addEventListener('click', () => this.goToPage(index));
            this.indicators.appendChild(indicator);
        });
    }

    updateCoverContent() {
        // Update book cover
        const coverTitle = document.querySelector('.cover-title h3');
        const coverSubtitle = document.querySelector('.cover-title h4');
        const coverYear = document.querySelector('.cover-year');

        if (coverTitle) coverTitle.textContent = this.projectsData.bookCover.title;
        if (coverSubtitle) coverSubtitle.textContent = this.projectsData.bookCover.subtitle;
        if (coverYear) coverYear.textContent = this.projectsData.bookCover.year;

        // Update back cover
        const backCoverTitle = document.querySelector('.contact-cta h3');
        const backCoverSubtitle = document.querySelector('.contact-cta p');
        const backCoverCta = document.querySelector('.cta-button span');

        if (backCoverTitle) {
            backCoverTitle.textContent = this.projectsData.backCover.title[this.currentLang];
        }
        if (backCoverSubtitle) {
            backCoverSubtitle.textContent = this.projectsData.backCover.subtitle[this.currentLang];
        }
        if (backCoverCta) {
            backCoverCta.textContent = this.projectsData.backCover.ctaText[this.currentLang];
        }
    }

    setupEventListeners() {
        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.previousPage());
        this.nextBtn.addEventListener('click', () => this.nextPage());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.previousPage();
            } else if (e.key === 'ArrowRight') {
                this.nextPage();
            }
        });

        // Touch/swipe support - Simple swipe detection
        let startX = 0;
        const bookPages = document.querySelector('.book-pages');

        bookPages.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });

        bookPages.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            // Swipe threshold
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextPage();
                } else {
                    this.previousPage();
                }
            }
        }, { passive: true });

        // Listen for language changes
        window.addEventListener('languageChange', (e) => {
            this.currentLang = e.detail.lang;
            this.renderBook();
            this.showPage(this.currentPage);
        });

        // Click en tarjeta o "Ver proyecto" abre modal tipo blog
        const bookEl = document.querySelector('.book') || document.querySelector('.book-pages');
        if (bookEl && typeof window.openProjectDetail === 'function') {
            bookEl.addEventListener('click', (e) => {
                const link = e.target.closest('a.project-link');
                if (link && !link.classList.contains('project-link-more')) return;
                const page = e.target.closest('.page');
                if (!page || page.dataset.projectIndex === undefined) return;
                e.preventDefault();
                const idx = parseInt(page.dataset.projectIndex, 10);
                const p = this.filteredProjects && this.filteredProjects[idx];
                if (p) window.openProjectDetail(p, this.currentLang);
            });
        }
    }

    showPage(pageIndex) {
        if (this.isAnimating || pageIndex < 0 || pageIndex >= this.pages.length) return;

        this.isAnimating = true;

        // Hide all pages
        this.pages.forEach(page => {
            page.classList.remove('active');
        });

        // Show current page with animation
        setTimeout(() => {
            this.pages[pageIndex].classList.add('active');
            this.isAnimating = false;
        }, 150);

        this.currentPage = pageIndex;
        this.updateNavigation();
        this.updateIndicators();
        this.animateBook();
    }

    previousPage() {
        if (this.currentPage > 0) {
            this.showPage(this.currentPage - 1);
        }
    }

    nextPage() {
        if (this.currentPage < this.pages.length - 1) {
            this.showPage(this.currentPage + 1);
        }
    }

    goToPage(pageIndex) {
        this.showPage(pageIndex);
    }

    updateNavigation() {
        // Update button states
        this.prevBtn.disabled = this.currentPage === 0;
        this.nextBtn.disabled = this.currentPage === this.pages.length - 1;

        // Update button styles
        this.prevBtn.classList.toggle('disabled', this.currentPage === 0);
        this.nextBtn.classList.toggle('disabled', this.currentPage === this.pages.length - 1);

        // Update page counter
        const currentPageSpan = document.querySelector('.current-page');
        const totalPagesSpan = document.querySelector('.total-pages');
        
        if (currentPageSpan) {
            currentPageSpan.textContent = this.currentPage + 1;
        }
        if (totalPagesSpan) {
            totalPagesSpan.textContent = this.pages.length;
        }
    }

    updateIndicators() {
        const allIndicators = document.querySelectorAll('.indicator');
        allIndicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentPage);
        });
    }

    animateBook() {
        // Simple fade animation - No complex 3D effects
        const bookPages = document.querySelector('.book-pages');
        if (bookPages) {
            bookPages.style.transition = 'transform 0.3s ease';
        }
    }

    // Public method to refresh book content (useful after adding/removing projects)
    async refresh() {
        await this.loadProjectsData();
        this.renderBook();
        this.showPage(0);
    }
}

// Initialize the book when DOM is loaded
let projectBookInstance = null;

document.addEventListener('DOMContentLoaded', async function() {
    const bookContainer = document.querySelector('.book-container');
    if (bookContainer) {
        projectBookInstance = new ProjectBook();
        await projectBookInstance.init();

        // Add book entrance animation on scroll
        const bookObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) rotateY(0deg)';
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        });

        const book = document.querySelector('.book');
        if (book) {
            book.style.opacity = '0';
            book.style.transform = 'translateY(50px) rotateY(10deg)';
            book.style.transition = 'all 1s ease';
            bookObserver.observe(book);
        }
    }
});

// Export for use in other scripts
window.ProjectBook = ProjectBook;
window.projectBookInstance = projectBookInstance;
