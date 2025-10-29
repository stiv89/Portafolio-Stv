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
            const interactions = ['touchstart', 'click'];
            interactions.forEach(event => {
                this.book.addEventListener(event, hideHint, { once: true });
            });
        }
    }

    async loadProjectsData() {
        try {
            const response = await fetch('static/data/projects.json');
            if (!response.ok) {
                throw new Error('Failed to load projects data');
            }
            this.projectsData = await response.json();
        } catch (error) {
            console.error('Error loading projects:', error);
            // Fallback to empty data
            this.projectsData = { projects: [], bookCover: {}, backCover: {}, categories: [] };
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
        if (index === 0) page.classList.add('active');

        const title = project.title[this.currentLang] || project.title.es;
        const category = project.category[this.currentLang] || project.category.es;
        const description = project.description[this.currentLang] || project.description.es;
        
        // Truncar descripción si es muy larga en móviles
        const isMobile = window.innerWidth <= 768;
        const maxLength = isMobile ? 120 : 150;
        const truncatedDesc = description.length > maxLength 
            ? description.substring(0, maxLength) + '...' 
            : description;

        // Limitar tecnologías mostradas en móviles
        const maxTechs = isMobile ? 4 : project.technologies.length;
        const displayTechs = project.technologies.slice(0, maxTechs);
        const moreTechs = project.technologies.length - maxTechs;

        page.innerHTML = `
            <div class="page-content">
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
                            <a href="${project.links.demo}" class="project-link demo" target="_blank" ${project.links.demo === '#' ? 'onclick="return false;" style="opacity: 0.6; cursor: not-allowed;"' : ''}>
                                <i class="fas fa-external-link-alt"></i> <span>Demo</span>
                            </a>
                            <a href="${project.links.code}" class="project-link code" target="_blank" ${project.links.code === '#' ? 'onclick="return false;" style="opacity: 0.6; cursor: not-allowed;"' : ''}>
                                <i class="fab fa-github"></i> <span>Código</span>
                            </a>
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
