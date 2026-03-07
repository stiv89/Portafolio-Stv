/**
 * Sistema de Traducción para el Portfolio
 * Maneja la traducción de todo el contenido de la página
 */

// Función para detectar el idioma del navegador/país
function detectUserLanguage() {
    // 1. Primero verificar si ya hay un idioma guardado
    const savedLang = localStorage.getItem('portfolio-lang');
    if (savedLang) {
        return savedLang;
    }
    
    // 2. Detectar idioma del navegador
    const browserLang = navigator.language || navigator.userLanguage;
    console.log('Browser language detected:', browserLang);
    
    // 3. Determinar si es español o inglés
    // Si el idioma del navegador es español o está en un país de habla hispana
    if (browserLang.startsWith('es')) {
        return 'es';
    }
    
    // Países de habla hispana (por código de idioma-región)
    const spanishRegions = ['es-AR', 'es-BO', 'es-CL', 'es-CO', 'es-CR', 'es-CU', 
                           'es-DO', 'es-EC', 'es-SV', 'es-GT', 'es-HN', 'es-MX', 
                           'es-NI', 'es-PA', 'es-PY', 'es-PE', 'es-PR', 'es-ES', 
                           'es-UY', 'es-VE'];
    
    if (spanishRegions.includes(browserLang)) {
        return 'es';
    }
    
    // 4. Por defecto, usar inglés
    return 'en';
}

// Estado global del idioma
let currentLang = detectUserLanguage();

// Inicializar el sistema de traducción
function initializeLanguage() {
    // Establecer el idioma inicial
    updateLanguage();
    
    // Actualizar selector nativo (si existe)
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.value = currentLang;
    }
    
    // Actualizar selector personalizado (si existe)
    updateCustomLangDisplay();
    
    // Mostrar mensaje de bienvenida con el idioma detectado (solo la primera vez)
    if (!localStorage.getItem('portfolio-lang')) {
        console.log(`🌍 Idioma detectado automáticamente: ${currentLang === 'es' ? 'Español' : 'English'}`);
        localStorage.setItem('portfolio-lang', currentLang);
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

    // 3. Actualizar selector nativo (si existe)
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.value = currentLang;
    }

    // 4. Actualizar selector personalizado y botón legacy
    updateCustomLangDisplay();
    const languageBtn = document.getElementById('languageBtn');
    if (languageBtn) {
        languageBtn.setAttribute('data-lang', currentLang.toUpperCase());
    }

    // 5. Actualizar el atributo lang del HTML
    document.documentElement.lang = currentLang;
    
    console.log('Language updated successfully to:', currentLang);
}

// Actualizar texto y estado del selector personalizado
function updateCustomLangDisplay() {
    const valueEl = document.getElementById('langSelectorValue');
    const dropdown = document.getElementById('langSelectorDropdown');
    if (valueEl) {
        valueEl.textContent = currentLang.toUpperCase();
    }
    if (dropdown) {
        dropdown.querySelectorAll('.lang-selector-option').forEach(opt => {
            opt.classList.toggle('is-selected', opt.getAttribute('data-lang') === currentLang);
        });
    }
}

// Setup event listeners: selector personalizado (delegación) o nativo
var _langSelectorDelegationDone = false;
function setupLanguageSelector() {
    // Delegación (una sola vez): funciona aunque el header se inyecte después (partials)
    if (!_langSelectorDelegationDone) {
        _langSelectorDelegationDone = true;
        document.addEventListener('click', function(e) {
        const wrapper = document.getElementById('langSelector');
        const trigger = document.getElementById('langSelectorTrigger');
        const dropdown = document.getElementById('langSelectorDropdown');
        if (!wrapper || !trigger || !dropdown) return;

        const onTrigger = e.target === trigger || trigger.contains(e.target);
        const onOption = e.target.closest('.lang-selector-option');
        const insideSelector = wrapper.contains(e.target);

        if (onTrigger) {
            e.preventDefault();
            e.stopPropagation();
            wrapper.classList.toggle('is-open');
            const open = wrapper.classList.contains('is-open');
            trigger.setAttribute('aria-expanded', open);
            dropdown.setAttribute('aria-hidden', !open);
            return;
        }

        if (onOption) {
            e.preventDefault();
            e.stopPropagation();
            const lang = onOption.getAttribute('data-lang');
            if (lang) {
                changeLanguage(lang);
                wrapper.classList.remove('is-open');
                trigger.setAttribute('aria-expanded', 'false');
                dropdown.setAttribute('aria-hidden', 'true');
            }
            return;
        }

        if (wrapper.classList.contains('is-open') && !insideSelector) {
            wrapper.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
            dropdown.setAttribute('aria-hidden', 'true');
        }
        });
    }

    var keyDone = '_langSelectorKeyDone';
    if (!window[keyDone]) {
        window[keyDone] = true;
        document.addEventListener('keydown', function(e) {
            const wrapper = document.getElementById('langSelector');
            const trigger = document.getElementById('langSelectorTrigger');
            const dropdown = document.getElementById('langSelectorDropdown');
            if (e.key === 'Escape' && wrapper && wrapper.classList.contains('is-open')) {
                wrapper.classList.remove('is-open');
                if (trigger) trigger.setAttribute('aria-expanded', 'false');
                if (dropdown) dropdown.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Actualizar texto si ya existe el selector (o se inyectó por partials)
    const wrapperEl = document.getElementById('langSelector');
    if (wrapperEl) {
        updateCustomLangDisplay();
        return;
    }

    // Fallback: selector nativo (solo si no existe el custom)
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.addEventListener('change', function() {
            changeLanguage(this.value);
        });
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
window.detectUserLanguage = detectUserLanguage;

// Función adicional para detectar país por IP (opcional - requiere API)
async function detectCountryByIP() {
    try {
        // Usar API gratuita para detectar país
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        console.log('Country detected:', data.country_name, '(', data.country_code, ')');
        
        // Países de habla hispana por código ISO
        const spanishCountries = ['ES', 'MX', 'AR', 'CO', 'PE', 'VE', 'CL', 'EC', 
                                  'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 
                                  'CR', 'PA', 'UY', 'PR'];
        
        if (spanishCountries.includes(data.country_code)) {
            return 'es';
        }
        
        return 'en';
    } catch (error) {
        console.log('Could not detect country by IP, using browser language');
        return null;
    }
}

// Función mejorada para detectar idioma (combina navegador + IP)
async function detectLanguageAdvanced() {
    // 1. Si ya hay idioma guardado, usarlo
    const savedLang = localStorage.getItem('portfolio-lang');
    if (savedLang) {
        return savedLang;
    }
    
    // 2. Intentar detectar por IP (más preciso)
    const ipLang = await detectCountryByIP();
    if (ipLang) {
        console.log('🌍 Language detected by location:', ipLang);
        return ipLang;
    }
    
    // 3. Fallback a detección por navegador
    return detectUserLanguage();
}

window.detectCountryByIP = detectCountryByIP;
window.detectLanguageAdvanced = detectLanguageAdvanced;
