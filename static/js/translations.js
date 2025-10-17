/**
 * Sistema de Traducción para el Portfolio
 * Maneja la traducción de todo el contenido de la página
 */

// Estado global del idioma
let currentLang = localStorage.getItem('portfolio-lang') || 'es';

// Inicializar el sistema de traducción
function initializeLanguage() {
    // Establecer el idioma inicial
    updateLanguage();
    
    // Actualizar el selector
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.value = currentLang;
    }
}

// Cambiar idioma
function changeLanguage(lang) {
    if (lang !== currentLang) {
        currentLang = lang;
        localStorage.setItem('portfolio-lang', lang);
        updateLanguage();
        
        // Dispatch custom event for project book to update
        window.dispatchEvent(new CustomEvent('languageChange', { detail: { lang: lang } }));
    }
}

// Actualizar todos los elementos traducibles
function updateLanguage() {
    console.log('Updating language to:', currentLang);
    
    // 1. Actualizar elementos con data-es y data-en
    document.querySelectorAll('[data-es][data-en]').forEach(element => {
        const text = currentLang === 'es' 
            ? element.getAttribute('data-es') 
            : element.getAttribute('data-en');
        
        // Verificar si el elemento es un botón o enlace con estructura especial
        if (element.tagName === 'BUTTON' || element.tagName === 'A') {
            // Si tiene un span para el texto
            const textSpan = element.querySelector('span:not(.btn-arrow)');
            if (textSpan) {
                if (text.includes('<')) {
                    textSpan.innerHTML = text;
                } else {
                    textSpan.textContent = text;
                }
                return;
            }
            
            // Si es un enlace de navegación con icono
            const icon = element.querySelector('i');
            if (icon) {
                const navTextSpan = element.querySelector('span');
                if (navTextSpan) {
                    navTextSpan.textContent = text;
                    return;
                }
            }
        }
        
        // Para elementos normales
        if (text.includes('<')) {
            element.innerHTML = text;
        } else {
            element.textContent = text;
        }
    });

    // 2. Actualizar placeholders de inputs
    document.querySelectorAll('[data-placeholder-es][data-placeholder-en]').forEach(element => {
        const placeholder = currentLang === 'es' 
            ? element.getAttribute('data-placeholder-es') 
            : element.getAttribute('data-placeholder-en');
        element.setAttribute('placeholder', placeholder);
    });

    // 3. Actualizar el selector de idioma
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.value = currentLang;
    }

    // 4. Actualizar el display del botón de idioma
    const languageBtn = document.getElementById('languageBtn');
    if (languageBtn) {
        languageBtn.setAttribute('data-lang', currentLang.toUpperCase());
    }

    // 5. Actualizar el atributo lang del HTML
    document.documentElement.lang = currentLang;
    
    console.log('Language updated successfully to:', currentLang);
}

// Setup event listeners para el selector de idioma
function setupLanguageSelector() {
    const languageSelector = document.getElementById('languageSelector');
    const languageBtn = document.getElementById('languageBtn');
    
    if (languageSelector) {
        languageSelector.addEventListener('change', function(e) {
            changeLanguage(this.value);
        });
    }
    
    // Hacer que todo el botón sea seleccionable (incluyendo el icono)
    if (languageBtn && languageSelector) {
        // Manejar clicks en todo el botón
        languageBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Si el click fue directamente en el select, dejarlo funcionar normalmente
            if (e.target === languageSelector) {
                return;
            }
            
            // Para mobile y desktop - simular click en el select
            const clickEvent = new MouseEvent('mousedown', {
                view: window,
                bubbles: true,
                cancelable: true
            });
            languageSelector.dispatchEvent(clickEvent);
            
            // Alternativamente, hacer focus para activar el teclado en mobile
            languageSelector.focus();
        });
        
        // Manejar touch events para mobile
        languageBtn.addEventListener('touchstart', function(e) {
            if (e.target !== languageSelector) {
                e.preventDefault();
                languageSelector.focus();
                languageSelector.click();
            }
        }, { passive: false });
        
        // Agregar cursor pointer
        languageBtn.style.cursor = 'pointer';
        
        // Hacer que el icono también tenga cursor pointer
        const icon = languageBtn.querySelector('i');
        if (icon) {
            icon.style.cursor = 'pointer';
            icon.style.pointerEvents = 'none'; // Permitir que los clicks pasen al padre
        }
    }
}

// Actualizar el display del botón de idioma
function updateLanguageButtonDisplay() {
    const languageBtn = document.getElementById('languageBtn');
    const currentLangValue = localStorage.getItem('portfolio-lang') || 'es';
    if (languageBtn) {
        languageBtn.setAttribute('data-lang', currentLangValue.toUpperCase());
    }
}

// Exportar funciones globales
window.initializeLanguage = initializeLanguage;
window.changeLanguage = changeLanguage;
window.updateLanguage = updateLanguage;
window.setupLanguageSelector = setupLanguageSelector;
window.updateLanguageButtonDisplay = updateLanguageButtonDisplay;
window.getCurrentLang = () => currentLang;
