# 🌍 Sistema de Detección Automática de Idioma

## Descripción

El portafolio ahora detecta automáticamente el idioma preferido del usuario basándose en:

1. **Configuración del navegador** - Detecta `navigator.language`
2. **País/Región** - Identifica países de habla hispana
3. **Preferencia guardada** - Recuerda la elección del usuario

## Cómo Funciona

### Detección Inicial

Cuando un usuario visita el sitio por primera vez:

```javascript
// 1. Verifica si hay idioma guardado
const savedLang = localStorage.getItem('portfolio-lang');

// 2. Si no hay, detecta el idioma del navegador
const browserLang = navigator.language; // Ej: 'es-MX', 'en-US', 'es-ES'

// 3. Determina español o inglés
if (browserLang.startsWith('es')) {
    return 'es'; // Español
} else {
    return 'en'; // Inglés
}
```

### Países de Habla Hispana Detectados

- 🇪🇸 España
- 🇲🇽 México
- 🇦🇷 Argentina
- 🇨🇴 Colombia
- 🇵🇪 Perú
- 🇻🇪 Venezuela
- 🇨🇱 Chile
- 🇪🇨 Ecuador
- 🇬🇹 Guatemala
- 🇨🇺 Cuba
- 🇧🇴 Bolivia
- 🇩🇴 República Dominicana
- 🇭🇳 Honduras
- 🇵🇾 Paraguay
- 🇸🇻 El Salvador
- 🇳🇮 Nicaragua
- 🇨🇷 Costa Rica
- 🇵🇦 Panamá
- 🇺🇾 Uruguay
- 🇵🇷 Puerto Rico

## Características

### ✅ Auto-detección
- Detecta automáticamente el idioma del navegador
- Identifica países hispanohablantes
- Sin necesidad de intervención del usuario

### 🔔 Notificación Visual
- Muestra un mensaje elegante indicando el idioma detectado
- Se muestra solo la primera vez
- Desaparece automáticamente después de 4 segundos

### 💾 Persistencia
- Guarda la preferencia en `localStorage`
- Recuerda la elección en futuras visitas
- El usuario puede cambiar manualmente el idioma

### 🎨 Diseño Atractivo
- Notificación con gradiente verde neón
- Animación suave de entrada/salida
- Icono de globo terráqueo y check

## Uso Manual

El usuario siempre puede cambiar el idioma manualmente:

1. Click en el selector de idiomas (🌐)
2. Seleccionar ES o EN
3. La preferencia se guarda automáticamente

## Código de Ejemplo

### Detectar idioma del usuario:
```javascript
const userLang = detectUserLanguage();
console.log('Idioma detectado:', userLang); // 'es' o 'en'
```

### Cambiar idioma manualmente:
```javascript
changeLanguage('es'); // Cambia a español
changeLanguage('en'); // Cambia a inglés
```

### Obtener idioma actual:
```javascript
const current = window.getCurrentLang();
console.log('Idioma actual:', current);
```

## Detección Avanzada (Opcional)

También incluye detección por geolocalización IP:

```javascript
// Detecta país por dirección IP
const ipLang = await detectCountryByIP();

// Detección combinada (navegador + IP)
const advancedLang = await detectLanguageAdvanced();
```

## Archivos Modificados

- ✅ `static/js/translations.js` - Lógica de detección
- ✅ `home.html` - Notificación visual y estilos
- ✅ `IDIOMAS-AUTO-DETECCION.md` - Documentación

## Notas Técnicas

- **Privacidad**: No requiere permisos especiales
- **Performance**: Detección instantánea
- **Compatibilidad**: Funciona en todos los navegadores modernos
- **Fallback**: Si falla la detección, usa español por defecto

## Mejoras Futuras

- [ ] Detección por IP más precisa
- [ ] Soporte para más idiomas (PT, FR, etc.)
- [ ] Analytics de idiomas más usados
- [ ] A/B testing de idiomas

---

**Desarrollado por Esteban Jara** 🚀
