/* Portfolio Global JavaScript - Theme & Language Management */

class PortfolioManager {
  constructor() {
    this.currentLang = localStorage.getItem('portfolio-lang') || 'es';
    this.currentTheme = localStorage.getItem('portfolio-theme') || 'dark';
    this.init();
  }

  init() {
    this.initializeTheme();
    this.initializeLanguage();
    this.setupEventListeners();
    this.setupAnimations();
  }

  // Theme Management
  initializeTheme() {
    document.documentElement.setAttribute('data-theme', this.currentTheme);
    this.updateThemeToggle();
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.currentTheme);
    localStorage.setItem('portfolio-theme', this.currentTheme);
    this.updateThemeToggle();
  }

  updateThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      const icon = themeToggle.querySelector('i');
      if (icon) {
        icon.className = this.currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
      }
    }
  }

  // Language Management
  initializeLanguage() {
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
      languageSelector.value = this.currentLang;
    }
    this.updateLanguage();
  }

  changeLanguage(lang) {
    this.currentLang = lang;
    localStorage.setItem('portfolio-lang', lang);
    this.updateLanguage();
  }

  updateLanguage() {
    const elements = document.querySelectorAll('[data-es][data-en]');
    elements.forEach(element => {
      const text = element.getAttribute(`data-${this.currentLang}`);
      if (text) {
        element.textContent = text;
      }
    });

    // Update document language
    document.documentElement.lang = this.currentLang;

    // Update page title if translations exist
    const titleElement = document.querySelector('meta[name="page-title"]');
    if (titleElement) {
      const title = titleElement.getAttribute(`data-${this.currentLang}`);
      if (title) {
        document.title = title;
      }
    }
  }

  // Event Listeners
  setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    // Language selector
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
      languageSelector.addEventListener('change', (e) => {
        this.changeLanguage(e.target.value);
      });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Navigation active state
    this.updateActiveNavigation();
    window.addEventListener('scroll', () => this.updateActiveNavigation());
  }

  // Animations
  setupAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
        }
      });
    }, observerOptions);

    // Observe elements with animation classes
    document.querySelectorAll('.slide-up, .card, .animate-on-scroll').forEach(el => {
      observer.observe(el);
    });
  }

  // Navigation
  updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // Utility Functions
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span>${message}</span>
        <button onclick="this.parentElement.parentElement.remove()">
          <i class="fas fa-times"></i>
        </button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      notification.remove();
    }, 5000);
  }

  // Contact Form Handler
  handleContactForm(form) {
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Create email body
    const emailBody = `Name: ${name}%0D%0AEmail: ${email}%0D%0ASubject: ${subject}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    
    // Create mailto link
    const mailtoLink = `mailto:estebanjara@digita.com.py?subject=Portfolio Contact - ${subject}&body=${emailBody}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
    submitBtn.style.background = 'var(--gradient-success)';
    
    // Reset after 3 seconds
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.style.background = '';
      form.reset();
    }, 3000);
  }
}

// Translation Data
const translations = {
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Acerca',
    'nav.experience': 'Experiencia',
    'nav.studies': 'Estudios',
    'nav.contact': 'Contacto',
    
    // Common
    'common.loading': 'Cargando...',
    'common.error': 'Error',
    'common.success': 'Éxito',
    'common.close': 'Cerrar',
    'common.send': 'Enviar',
    'common.download': 'Descargar',
    'common.view_more': 'Ver más',
    'common.learn_more': 'Saber más',
    
    // Forms
    'form.name': 'Nombre',
    'form.email': 'Email',
    'form.subject': 'Asunto',
    'form.message': 'Mensaje',
    'form.send_message': 'Enviar mensaje',
    'form.required': 'Campo requerido',
    
    // Footer
    'footer.rights': 'Todos los derechos reservados',
    'footer.made_with': 'Hecho con',
    'footer.in': 'en',
    'footer.paraguay': 'Paraguay'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.studies': 'Studies',
    'nav.contact': 'Contact',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.close': 'Close',
    'common.send': 'Send',
    'common.download': 'Download',
    'common.view_more': 'View more',
    'common.learn_more': 'Learn more',
    
    // Forms
    'form.name': 'Name',
    'form.email': 'Email',
    'form.subject': 'Subject',
    'form.message': 'Message',
    'form.send_message': 'Send message',
    'form.required': 'Required field',
    
    // Footer
    'footer.rights': 'All rights reserved',
    'footer.made_with': 'Made with',
    'footer.in': 'in',
    'footer.paraguay': 'Paraguay'
  }
};

// Utility function to get translation
function t(key) {
  const lang = localStorage.getItem('portfolio-lang') || 'es';
  return translations[lang][key] || key;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  window.portfolio = new PortfolioManager();
  
  // Setup contact form if exists
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      window.portfolio.handleContactForm(this);
    });
  }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PortfolioManager, translations, t };
}
