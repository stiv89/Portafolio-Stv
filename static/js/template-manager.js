// Template Manager for Dynamic Content Loading
class TemplateManager {
    constructor() {
        this.currentPage = this.getCurrentPage();
        this.baseTemplate = null;
        this.pageConfigs = {
            'home.html': {
                title: {
                    es: 'Esteban Jara - Desarrollador Full-Stack & Diseñador UX',
                    en: 'Esteban Jara - Full-Stack Developer & UX Designer'
                },
                description: {
                    es: 'Estudiante de Ingeniería de Software con 3+ años construyendo aplicaciones web escalables usando Python/Django, JavaScript y principios modernos de UX/UI.',
                    en: 'Software Engineering student with 3+ years building scalable web applications using Python/Django, JavaScript, and modern UX/UI principles.'
                },
                keywords: 'Full-Stack Developer, Python Django, JavaScript React, UX UI Designer, Software Engineer, Web Development, Paraguay, Portfolio',
                styles: this.getHomeStyles(),
                content: this.getHomeContent(),
                scripts: this.getHomeScripts()
            },
            'experience.html': {
                title: {
                    es: 'Experiencia - Portafolio de Esteban Jara | Proyectos y Logros',
                    en: 'Experience - Esteban Jara Portfolio | Projects & Achievements'
                },
                description: {
                    es: 'Explora la experiencia profesional de Esteban Jara incluyendo Blinq CMS, Plataforma Médica y proyectos de startup digita.com.py.',
                    en: 'Explore Esteban Jara\'s professional experience including Blinq CMS, Medical Platform, and digita.com.py startup projects.'
                },
                keywords: 'Professional Experience, Web Development Projects, CMS Platform, Medical Platform, Startup, Django, React',
                styles: this.getExperienceStyles(),
                content: this.getExperienceContent(),
                scripts: this.getExperienceScripts()
            },
            'about.html': {
                title: {
                    es: 'Acerca de - Esteban Jara | Desarrollador & Diseñador',
                    en: 'About - Esteban Jara | Developer & Designer'
                },
                description: {
                    es: 'Conoce más sobre Esteban Jara, desarrollador full-stack y diseñador UX con pasión por crear soluciones digitales innovadoras.',
                    en: 'Learn more about Esteban Jara, full-stack developer and UX designer with passion for creating innovative digital solutions.'
                },
                keywords: 'About, Biography, Skills, Technologies, Full-Stack Developer, UX Designer',
                styles: this.getAboutStyles(),
                content: this.getAboutContent(),
                scripts: this.getAboutScripts()
            },
            'studies.html': {
                title: {
                    es: 'Estudios - Esteban Jara | Educación y Certificaciones',
                    en: 'Studies - Esteban Jara | Education & Certifications'
                },
                description: {
                    es: 'Conoce la formación académica y certificaciones de Esteban Jara en desarrollo de software e ingeniería.',
                    en: 'Learn about Esteban Jara\'s academic background and certifications in software development and engineering.'
                },
                keywords: 'Education, Studies, Certifications, Software Engineering, Computer Science, University',
                styles: this.getStudiesStyles(),
                content: this.getStudiesContent(),
                scripts: this.getStudiesScripts()
            }
        };
    }

    getCurrentPage() {
        const path = window.location.pathname;
        const page = path.split('/').pop() || 'home.html';
        return page === 'index.html' || page === '' ? 'home.html' : page;
    }

    async loadTemplate() {
        try {
            // Load base template if not already loaded
            if (!this.baseTemplate) {
                const response = await fetch('base.html');
                this.baseTemplate = await response.text();
            }

            const pageConfig = this.pageConfigs[this.currentPage];
            if (!pageConfig) {
                console.error('Page configuration not found for:', this.currentPage);
                return;
            }

            // Update document with page-specific content
            this.updatePageMeta(pageConfig);
            this.updatePageStyles(pageConfig.styles);
            this.updatePageContent(pageConfig.content);
            this.updatePageScripts(pageConfig.scripts);

        } catch (error) {
            console.error('Error loading template:', error);
        }
    }

    updatePageMeta(config) {
        const currentLang = localStorage.getItem('portfolio-lang') || 'es';
        
        // Update title
        document.title = config.title[currentLang];
        
        // Update meta description
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', config.description[currentLang]);
        }
        
        // Update meta keywords
        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords) {
            metaKeywords.setAttribute('content', config.keywords);
        }
    }

    updatePageStyles(styles) {
        const styleElement = document.getElementById('page-styles');
        if (styleElement && styles) {
            styleElement.textContent += styles;
        }
    }

    updatePageContent(content) {
        const mainContent = document.getElementById('main-content');
        if (mainContent && content) {
            mainContent.innerHTML = content;
        }
    }

    updatePageScripts(scripts) {
        const scriptElement = document.getElementById('page-scripts');
        if (scriptElement && scripts) {
            scriptElement.textContent = scripts;
        }
    }

    // Page-specific content methods
    getHomeContent() {
        return `
            <!-- Hero Section -->
            <section class="hero" id="home">
                <div class="hero-content">
                    <div class="hero-text">
                        <div class="hero-subtitle" data-es="/// DESARROLLADOR FULL-STACK & DISEÑADOR UX" data-en="/// FULL-STACK DEVELOPER & UX DESIGNER">/// DESARROLLADOR FULL-STACK & DISEÑADOR UX</div>
                        <h1 class="hero-title">
                            <span class="gradient-text">ESTEBAN</span><br>
                            <span class="glitch" data-text="JARA">JARA</span>
                        </h1>
                        <p class="hero-description" data-es="Estudiante de Ingeniería de Software con 3+ años construyendo aplicaciones web escalables y aplicaciones móviles usando Python/Django, JavaScript, React Native y principios modernos de UX/UI. He entregado 15+ proyectos incluyendo plataformas CMS, sistemas médicos y aplicaciones móviles (Tasty & Saas) con 99% de tiempo de actividad. Actualmente liderando el desarrollo en la startup digita.com.py." data-en="Software Engineering student with 3+ years building scalable web applications and mobile apps using Python/Django, JavaScript, React Native, and modern UX/UI principles. Delivered 15+ projects including CMS platforms, medical systems, and mobile applications (Tasty & Saas) with 99% uptime. Currently leading development at digita.com.py startup.">
                            Estudiante de Ingeniería de Software con 3+ años construyendo aplicaciones web escalables y aplicaciones móviles usando Python/Django, JavaScript, React Native y principios modernos de UX/UI.
                        </p>
                        <div class="experience-text">
                            <span>3</span><span>+</span><span> </span><span>a</span><span>ñ</span><span>o</span><span>s</span><span> </span><span>d</span><span>e</span><span> </span><span>e</span><span>x</span><span>p</span><span>e</span><span>r</span><span>i</span><span>e</span><span>n</span><span>c</span><span>i</span><span>a</span>
                        </div>
                        <div class="hero-actions">
                            <a href="static/docs/cv-esteban.pdf" class="btn-primary" target="_blank" data-es="Descargar CV" data-en="Download CV">Descargar CV</a>
                            <div class="social-links">
                                <a href="https://www.instagram.com/manu.noceda/" target="_blank"><i class="fab fa-instagram"></i></a>
                                <a href="https://www.linkedin.com/in/estebanjaran/" target="_blank"><i class="fab fa-linkedin"></i></a>
                                <a href="https://github.com/stiv89" target="_blank"><i class="fab fa-github"></i></a>
                                <a href="#" target="_blank"><i class="fab fa-dribbble"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="hero-image">
                        <div class="image-container">
                            <img src="static/images/esteban.png" alt="Esteban Jara">
                        </div>
                        <div class="floating-elements">
                            <div class="floating-element"></div>
                            <div class="floating-element"></div>
                            <div class="floating-element"></div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Technologies & Metrics Section -->
            <section class="technologies-metrics">
                <div class="tech-metrics-container">
                    <div class="metrics-grid">
                        <div class="metric-card">
                            <div class="metric-number">17+</div>
                            <div class="metric-label" data-es="Proyectos Entregados" data-en="Projects Delivered">Proyectos Entregados</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-number">1.5K+</div>
                            <div class="metric-label" data-es="Descargas de Apps" data-en="App Downloads">Descargas de Apps</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-number">99%</div>
                            <div class="metric-label" data-es="Tiempo de Actividad" data-en="Uptime Achieved">Tiempo de Actividad</div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    getExperienceContent() {
        return `
            <!-- Hero Section -->
            <section class="hero-section">
                <div class="hero-content slide-up">
                    <h1 class="heading-primary text-gradient" data-es="Experiencia Profesional" data-en="Professional Experience">
                        Experiencia Profesional
                    </h1>
                    <p class="text-large mb-8" data-es="Más de 3 años de experiencia en desarrollo de software profesional con expertise en aplicaciones web full-stack, diseño UX/UI y arquitectura de sistemas." data-en="3+ years of professional software development experience with expertise in full-stack web applications, UX/UI design, and system architecture.">
                        Más de 3 años de experiencia en desarrollo de software profesional con expertise en aplicaciones web full-stack, diseño UX/UI y arquitectura de sistemas.
                    </p>
                </div>
            </section>

            <!-- Projects Section -->
            <section class="projects-section">
                <div class="container">
                    <div class="text-center">
                        <div class="section-badge" data-es="Proyectos Destacados" data-en="Featured Projects">Proyectos Destacados</div>
                        <h2 class="heading-secondary" data-es="Trabajos Recientes" data-en="Recent Work">Trabajos Recientes</h2>
                    </div>
                    
                    <div class="projects-grid">
                        <div class="project-card slide-up">
                            <video class="project-video" src="static/videos/trabajo1.mp4" muted preload="auto"></video>
                            <div class="project-overlay">
                                <div class="project-info">
                                    <h3 data-es="Plataforma Blinq CMS" data-en="Blinq CMS Platform">Plataforma Blinq CMS</h3>
                                    <p data-es="Sistema de gestión de contenido full-stack" data-en="Full-stack content management system">Sistema de gestión de contenido full-stack</p>
                                </div>
                                <button class="project-button modal-btn" data-es="Ver detalles" data-en="View details">Ver detalles</button>
                            </div>
                        </div>

                        <div class="project-card slide-up">
                            <video class="project-video" src="static/videos/trabajo2.mp4" muted preload="auto"></video>
                            <div class="project-overlay">
                                <div class="project-info">
                                    <h3 data-es="Plataforma MedConnect" data-en="MedConnect Platform">Plataforma MedConnect</h3>
                                    <p data-es="Rediseño UX/UI para plataforma médica" data-en="UX/UI redesign for medical platform">Rediseño UX/UI para plataforma médica</p>
                                </div>
                                <button class="project-button modal-btn" data-es="Ver detalles" data-en="View details">Ver detalles</button>
                            </div>
                        </div>

                        <div class="project-card slide-up">
                            <video class="project-video" src="static/videos/trabajo3.mp4" muted preload="auto"></video>
                            <div class="project-overlay">
                                <div class="project-info">
                                    <h3 data-es="Startup digita.com.py" data-en="digita.com.py Startup">Startup digita.com.py</h3>
                                    <p data-es="Startup de transformación digital" data-en="Digital transformation startup">Startup de transformación digital</p>
                                </div>
                                <button class="project-button modal-btn" data-es="Ver detalles" data-en="View details">Ver detalles</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Modal -->
            <div id="projectModal" class="modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 id="modalTitle" class="modal-title">Project Title</h3>
                        <button class="close-btn" id="closeModal">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="project-gallery" id="projectGallery">
                            <!-- Gallery items will be inserted here -->
                        </div>
                        <p id="modalDescription" class="project-description">Project description</p>
                        <a id="modalLink" href="#" class="project-link" target="_blank">
                            <span data-es="Visitar sitio web" data-en="Visit website">Visitar sitio web</span>
                            <i class="fas fa-external-link-alt"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    getAboutContent() {
        return `
            <section class="about-hero">
                <div class="container">
                    <h1 data-es="Acerca de Mí" data-en="About Me">Acerca de Mí</h1>
                    <p data-es="Conoce más sobre mi trayectoria y pasión por el desarrollo" data-en="Learn more about my journey and passion for development">Conoce más sobre mi trayectoria y pasión por el desarrollo</p>
                </div>
            </section>
        `;
    }

    getStudiesContent() {
        return `
            <section class="studies-hero">
                <div class="container">
                    <h1 data-es="Mis Estudios" data-en="My Studies">Mis Estudios</h1>
                    <p data-es="Formación académica y certificaciones" data-en="Academic background and certifications">Formación académica y certificaciones</p>
                </div>
            </section>
        `;
    }

    // Page-specific styles methods
    getHomeStyles() {
        return `
            /* Hero Section */
            .hero {
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                padding: 0 5%;
            }

            .hero-content {
                display: grid;
                grid-template-columns: 1fr 400px;
                gap: 80px;
                align-items: center;
                max-width: 1400px;
                width: 100%;
            }

            .hero-text {
                position: relative;
            }

            .hero-subtitle {
                font-family: 'JetBrains Mono', monospace;
                font-size: 14px;
                color: var(--accent-3);
                text-transform: uppercase;
                letter-spacing: 3px;
                margin-bottom: 20px;
                opacity: 0;
                animation: slideUp 1s ease 0.2s forwards;
            }

            .hero-title {
                font-size: clamp(48px, 8vw, 80px);
                font-weight: 700;
                line-height: 0.9;
                margin-bottom: 30px;
                position: relative;
                opacity: 0;
                animation: slideUp 1s ease 0.4s forwards;
            }

            .hero-title .gradient-text {
                background: linear-gradient(135deg, var(--accent-1), var(--accent-2), var(--accent-3));
                -webkit-background-clip: text;
                background-clip: text;
                -webkit-text-fill-color: transparent;
                position: relative;
            }

            .hero-description {
                font-size: 20px;
                color: var(--text-secondary);
                line-height: 1.6;
                margin-bottom: 40px;
                max-width: 500px;
                opacity: 0;
                animation: slideUp 1s ease 0.6s forwards;
            }

            .experience-text {
                font-size: 32px;
                font-weight: 600;
                margin-bottom: 40px;
                opacity: 0;
                animation: slideUp 1s ease 0.8s forwards;
            }

            .experience-text span {
                display: inline-block;
                transition: all 0.3s ease;
                cursor: default;
            }

            .experience-text span:nth-child(1) { color: var(--accent-1); }
            .experience-text span:nth-child(2) { color: var(--accent-2); }
            .experience-text span:nth-child(3) { color: var(--accent-3); }

            .hero-actions {
                display: flex;
                gap: 20px;
                align-items: center;
                opacity: 0;
                animation: slideUp 1s ease 1s forwards;
            }

            .btn-primary {
                background: linear-gradient(45deg, var(--accent-1), var(--accent-2));
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 50px;
                font-size: 16px;
                font-weight: 600;
                text-decoration: none;
                position: relative;
                overflow: hidden;
                transition: all 0.3s ease;
                text-transform: uppercase;
                letter-spacing: 1px;
            }

            .btn-primary:hover {
                transform: translateY(-3px);
                box-shadow: 0 10px 30px rgba(255, 107, 53, 0.3);
            }

            .social-links {
                display: flex;
                gap: 15px;
            }

            .social-links a {
                width: 50px;
                height: 50px;
                border: 2px solid var(--text-muted);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: var(--text-muted);
                text-decoration: none;
                transition: all 0.3s ease;
                font-size: 18px;
            }

            .social-links a:hover {
                border-color: var(--accent-1);
                color: var(--accent-1);
                transform: translateY(-3px);
            }

            /* Hero Image */
            .hero-image {
                position: relative;
                display: flex;
                justify-content: center;
                align-items: center;
                opacity: 0;
                animation: slideUp 1s ease 1.2s forwards;
            }

            .image-container {
                position: relative;
                width: 350px;
                height: 350px;
                border-radius: 20px;
                overflow: hidden;
                background: linear-gradient(45deg, var(--accent-1), var(--accent-2));
                padding: 4px;
            }

            .image-container img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 16px;
                position: relative;
                z-index: 1;
            }

            .floating-elements {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
            }

            .floating-element {
                position: absolute;
                width: 20px;
                height: 20px;
                background: var(--accent-3);
                border-radius: 50%;
                opacity: 0.6;
                animation: float 6s ease-in-out infinite;
            }

            /* Technologies & Metrics Section */
            .technologies-metrics {
                padding: 100px 5%;
                background: var(--secondary-bg);
                position: relative;
            }

            .tech-metrics-container {
                max-width: 1400px;
                margin: 0 auto;
            }

            .metrics-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 30px;
                margin-bottom: 80px;
            }

            .metric-card {
                background: var(--primary-bg);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                padding: 40px 30px;
                text-align: center;
                position: relative;
                transition: all 0.5s ease;
                overflow: hidden;
            }

            .metric-card:hover {
                transform: translateY(-10px);
                border-color: var(--accent-1);
            }

            .metric-number {
                font-size: 48px;
                font-weight: 700;
                background: linear-gradient(45deg, var(--accent-1), var(--accent-2));
                -webkit-background-clip: text;
                background-clip: text;
                -webkit-text-fill-color: transparent;
                margin-bottom: 15px;
            }

            .metric-label {
                font-size: 16px;
                color: var(--text-secondary);
                text-transform: uppercase;
                letter-spacing: 1px;
            }

            /* Animations */
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes float {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-20px) rotate(180deg); }
            }

            /* Mobile Responsive */
            @media (max-width: 1024px) {
                .hero-content {
                    grid-template-columns: 1fr;
                    gap: 40px;
                    text-align: center;
                }

                .image-container {
                    width: 300px;
                    height: 300px;
                }
            }

            @media (max-width: 768px) {
                .hero {
                    padding: 100px 5% 50px;
                }

                .hero-title {
                    font-size: 48px;
                }

                .hero-description {
                    font-size: 18px;
                }

                .experience-text {
                    font-size: 24px;
                }

                .image-container {
                    width: 250px;
                    height: 250px;
                }

                .metrics-grid {
                    grid-template-columns: 1fr;
                    gap: 20px;
                }
            }
        `;
    }

    getExperienceStyles() {
        return `
            .hero-section {
                min-height: 60vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding-top: 100px;
                padding-bottom: 2rem;
            }

            .hero-content {
                text-align: center;
                max-width: 900px;
                margin: 0 auto;
                padding: 0 2rem;
            }

            .heading-primary {
                font-size: 3rem;
                font-weight: 700;
                margin-bottom: 1rem;
            }

            .text-gradient {
                background: linear-gradient(45deg, var(--accent-1), var(--accent-2));
                -webkit-background-clip: text;
                background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .text-large {
                font-size: 1.25rem;
                line-height: 1.6;
                color: var(--text-secondary);
            }

            .mb-8 {
                margin-bottom: 2rem;
            }

            .projects-section {
                padding: 4rem 2rem;
                background: var(--secondary-bg);
            }

            .container {
                max-width: 1200px;
                margin: 0 auto;
            }

            .text-center {
                text-align: center;
            }

            .section-badge {
                display: inline-block;
                background: var(--gradient-primary);
                color: white;
                padding: 0.75rem 2rem;
                border-radius: 2rem;
                font-weight: 600;
                margin-bottom: 2rem;
                font-size: 0.9rem;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }

            .heading-secondary {
                font-size: 2.5rem;
                font-weight: 700;
                margin-bottom: 3rem;
            }

            .projects-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                gap: 2rem;
                margin-top: 2rem;
            }

            .project-card {
                background: var(--primary-bg);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 1rem;
                overflow: hidden;
                transition: all 0.3s ease;
                position: relative;
                height: 300px;
            }

            .project-card:hover {
                transform: translateY(-10px);
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
            }

            .project-video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 1rem;
                transition: opacity 0.3s ease;
                opacity: 0.8;
            }

            .project-card:hover .project-video {
                opacity: 1;
            }

            .project-overlay {
                position: absolute;
                bottom: 0;
                left: 0;
                right: 0;
                background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
                padding: 2rem;
                display: flex;
                justify-content: space-between;
                align-items: end;
            }

            .project-info h3 {
                color: white;
                font-size: 1.125rem;
                font-weight: 600;
                margin-bottom: 0.5rem;
            }

            .project-info p {
                color: rgba(255, 255, 255, 0.8);
                font-size: 0.9rem;
            }

            .project-button {
                background: linear-gradient(45deg, var(--accent-1), var(--accent-2));
                color: white;
                border: none;
                padding: 0.75rem 1.5rem;
                border-radius: 2rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 0.9rem;
            }

            .project-button:hover {
                transform: scale(1.05);
                box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
            }

            /* Modal Styles */
            .modal {
                display: none;
                position: fixed;
                z-index: 1000;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(5px);
                justify-content: center;
                align-items: center;
            }

            .modal-content {
                background: var(--primary-bg);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 1rem;
                width: 90%;
                max-width: 900px;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
            }

            .modal-header {
                padding: 2rem;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .modal-title {
                font-size: 1.5rem;
                font-weight: 600;
                color: var(--text-primary);
                margin: 0;
            }

            .close-btn {
                background: none;
                border: none;
                font-size: 1.5rem;
                color: var(--text-secondary);
                cursor: pointer;
                transition: color 0.3s ease;
            }

            .close-btn:hover {
                color: var(--accent-1);
            }

            .modal-body {
                padding: 2rem;
            }

            .project-gallery {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 1rem;
                margin-bottom: 2rem;
            }

            .gallery-item {
                border-radius: 0.5rem;
                overflow: hidden;
                transition: transform 0.3s ease;
                cursor: pointer;
                height: 200px;
            }

            .gallery-item:hover {
                transform: scale(1.05);
            }

            .gallery-item img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            .project-description {
                color: var(--text-secondary);
                line-height: 1.6;
                margin-bottom: 2rem;
            }

            .project-link {
                display: inline-flex;
                align-items: center;
                gap: 0.5rem;
                color: var(--accent-2);
                text-decoration: none;
                font-weight: 500;
                transition: color 0.3s ease;
            }

            .project-link:hover {
                color: var(--accent-1);
            }

            .slide-up {
                animation: slideUp 0.8s ease forwards;
            }

            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            /* Responsive Design */
            @media (max-width: 768px) {
                .projects-grid {
                    grid-template-columns: 1fr;
                }

                .project-card {
                    height: 250px;
                }

                .modal-content {
                    width: 95%;
                    margin: 1rem;
                }

                .modal-header,
                .modal-body {
                    padding: 1rem;
                }

                .project-gallery {
                    grid-template-columns: 1fr;
                }

                .heading-primary {
                    font-size: 2rem;
                }

                .heading-secondary {
                    font-size: 2rem;
                }
            }
        `;
    }

    getAboutStyles() {
        return `
            .about-hero {
                min-height: 60vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding-top: 100px;
            }

            .about-hero h1 {
                font-size: 3rem;
                font-weight: 700;
                margin-bottom: 1rem;
                background: linear-gradient(45deg, var(--accent-1), var(--accent-2));
                -webkit-background-clip: text;
                background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .about-hero p {
                font-size: 1.25rem;
                color: var(--text-secondary);
            }
        `;
    }

    getStudiesStyles() {
        return `
            .studies-hero {
                min-height: 60vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding-top: 100px;
            }

            .studies-hero h1 {
                font-size: 3rem;
                font-weight: 700;
                margin-bottom: 1rem;
                background: linear-gradient(45deg, var(--accent-1), var(--accent-2));
                -webkit-background-clip: text;
                background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .studies-hero p {
                font-size: 1.25rem;
                color: var(--text-secondary);
            }
        `;
    }

    // Page-specific scripts methods
    getHomeScripts() {
        return `
            // Home page specific functionality
            document.addEventListener('DOMContentLoaded', function() {
                // Video autoplay on hover for project cards
                document.querySelectorAll('.project-card').forEach(card => {
                    const video = card.querySelector('.project-video');
                    if (video) {
                        card.addEventListener('mouseenter', () => {
                            video.currentTime = 0;
                            video.play();
                        });
                        
                        card.addEventListener('mouseleave', () => {
                            video.pause();
                            video.currentTime = 0;
                        });
                    }
                });

                // Experience text hover effects
                document.querySelectorAll('.experience-text span').forEach(span => {
                    span.addEventListener('mouseenter', function() {
                        this.style.transform = 'scale(1.2) rotate(5deg)';
                        this.style.textShadow = '0 0 20px currentColor';
                    });
                    
                    span.addEventListener('mouseleave', function() {
                        this.style.transform = 'scale(1) rotate(0deg)';
                        this.style.textShadow = 'none';
                    });
                });

                // Add intersection observer for animations
                const observerOptions = {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                };

                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }
                    });
                }, observerOptions);

                // Observe elements for scroll animations
                document.querySelectorAll('.metric-card').forEach(card => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    card.style.transition = 'all 0.8s ease';
                    observer.observe(card);
                });
            });
        `;
    }

    getExperienceScripts() {
        return `
            // Experience page specific functionality
            
            // Project data
            const projects = [
                {
                    id: 1,
                    title: {
                        es: 'Plataforma Blinq CMS',
                        en: 'Blinq CMS Platform'
                    },
                    description: {
                        es: 'Sistema de gestión de contenido full-stack construido con Django y PostgreSQL. Características: autenticación de usuarios con JWT, edición de contenido en tiempo real, panel de administración responsivo, arquitectura de API RESTful y sistema de respaldo automatizado.',
                        en: 'Full-stack content management system built with Django and PostgreSQL. Features: user authentication with JWT, real-time content editing, responsive admin dashboard, RESTful API architecture, and automated backup system.'
                    },
                    link: 'http://www.blinqlive.tech/',
                    images: [
                        "static/images/project1_image1.jpg",
                        "static/images/project1_image2.jpg",
                        "static/images/project1_image3.jpg",
                    ]
                },
                {
                    id: 2,
                    title: {
                        es: 'Plataforma MedConnect',
                        en: 'MedConnect Platform'
                    },
                    description: {
                        es: 'Rediseño completo de UX/UI para plataforma médica que conecta pacientes, doctores y administradores. Realicé investigación de usuarios con más de 50 profesionales de la salud.',
                        en: 'Complete UX/UI redesign for medical platform connecting patients, doctors, and administrators. Conducted user research with 50+ healthcare professionals.'
                    },
                    link: 'https://www.estebanportafolio.me/experience/',
                    images: [
                        "static/images/project2_image1.jpg",
                        "static/images/project2_image2.jpg",
                        "static/images/project2_image3.jpg",
                    ]
                },
                {
                    id: 3,
                    title: {
                        es: 'Startup digita.com.py',
                        en: 'digita.com.py Startup'
                    },
                    description: {
                        es: 'Liderando startup de transformación digital enfocada en soluciones web para empresas paraguayas. Fundada en 2024, desarrollando plataformas escalables.',
                        en: 'Leading digital transformation startup focused on web solutions for Paraguayan businesses. Founded in 2024, developing scalable platforms.'
                    },
                    link: 'https://digita.com.py',
                    images: [
                        "static/images/project3_image1.jpg",
                        "static/images/project3_image2.jpg",
                        "static/images/project3_image3.jpg",
                    ]
                },
            ];

            document.addEventListener('DOMContentLoaded', function() {
                // Modal functionality
                const modal = document.getElementById('projectModal');
                const modalBtns = document.querySelectorAll('.modal-btn');
                const closeBtn = document.getElementById('closeModal');
                const modalTitle = document.getElementById('modalTitle');
                const modalDescription = document.getElementById('modalDescription');
                const modalLink = document.getElementById('modalLink');
                const projectGallery = document.getElementById('projectGallery');

                // Video hover effects
                document.querySelectorAll('.project-card').forEach(card => {
                    const video = card.querySelector('video');
                    if (video) {
                        card.addEventListener('mouseenter', () => {
                            video.currentTime = 0;
                            video.play();
                        });
                        card.addEventListener('mouseleave', () => {
                            video.pause();
                            video.currentTime = 0;
                        });
                    }
                });

                // Modal functionality
                modalBtns.forEach((button, index) => {
                    button.addEventListener('click', function() {
                        const project = projects[index];
                        const currentLang = localStorage.getItem('portfolio-lang') || 'es';
                        
                        modalTitle.textContent = project.title[currentLang];
                        modalDescription.textContent = project.description[currentLang];
                        modalLink.href = project.link;
                        
                        // Generate gallery
                        projectGallery.innerHTML = '';
                        project.images.forEach(image => {
                            const galleryItem = document.createElement('div');
                            galleryItem.className = 'gallery-item';
                            galleryItem.innerHTML = '<img src="' + image + '" alt="Project image" loading="lazy">';
                            projectGallery.appendChild(galleryItem);
                        });
                        
                        modal.style.display = 'flex';
                    });
                });

                if (closeBtn) {
                    closeBtn.addEventListener('click', function() {
                        modal.style.display = 'none';
                    });
                }

                window.addEventListener('click', function(event) {
                    if (event.target === modal) {
                        modal.style.display = 'none';
                    }
                });

                // URL parameter handling
                const params = new URLSearchParams(window.location.search);
                const projectId = params.get('project_id');
                
                if (projectId) {
                    const projectIndex = projects.findIndex(p => p.id == projectId);
                    if (projectIndex !== -1 && modalBtns[projectIndex]) {
                        modalBtns[projectIndex].click();
                    }
                }
            });
        `;
    }

    getAboutScripts() {
        return `
            // About page specific functionality
            document.addEventListener('DOMContentLoaded', function() {
                console.log('About page loaded');
            });
        `;
    }

    getStudiesScripts() {
        return `
            // Studies page specific functionality
            document.addEventListener('DOMContentLoaded', function() {
                console.log('Studies page loaded');
            });
        `;
    }
}

// Initialize template manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const templateManager = new TemplateManager();
    templateManager.loadTemplate();
});
