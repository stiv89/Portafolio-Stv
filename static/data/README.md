# 📚 Sistema de Proyectos Dinámico

Este sistema permite gestionar los proyectos del portafolio de manera dinámica mediante un archivo JSON.

## 📁 Estructura de Archivos

```
static/
  ├── data/
  │   └── projects.json        # Datos de los proyectos
  └── js/
      └── project-book.js      # Lógica del libro interactivo
```

## 🎯 Cómo Funciona

El sistema carga los proyectos desde `projects.json` y los renderiza automáticamente en el libro interactivo. Soporta:

- ✅ Múltiples idiomas (ES/EN)
- ✅ Número ilimitado de proyectos
- ✅ Actualización en tiempo real
- ✅ Navegación por teclado y touch
- ✅ Indicadores dinámicos

## 📝 Estructura del JSON

### Proyecto Completo

```json
{
  "projects": [
    {
      "id": 1,
      "title": {
        "es": "Título en Español",
        "en": "Title in English"
      },
      "category": {
        "es": "Categoría en Español",
        "en": "Category in English"
      },
      "description": {
        "es": "Descripción detallada en español...",
        "en": "Detailed description in English..."
      },
      "image": "static/images/projects/project1.jpg",
      "technologies": ["Django", "React", "PostgreSQL"],
      "links": {
        "demo": "https://demo-url.com",
        "code": "https://github.com/user/repo"
      }
    }
  ],
  "bookCover": {
    "title": "PORTAFOLIO",
    "subtitle": "TU NOMBRE",
    "year": "2024"
  },
  "backCover": {
    "title": {
      "es": "¿Te gusta lo que ves?",
      "en": "Do you like what you see?"
    },
    "subtitle": {
      "es": "Hablemos de tu próximo proyecto",
      "en": "Let's talk about your next project"
    },
    "ctaText": {
      "es": "Contactame",
      "en": "Contact Me"
    }
  }
}
```

## ➕ Agregar un Nuevo Proyecto

1. Abre `static/data/projects.json`
2. Agrega un nuevo objeto en el array `projects`:

```json
{
  "id": 5,
  "title": {
    "es": "Mi Nuevo Proyecto",
    "en": "My New Project"
  },
  "category": {
    "es": "Categoría",
    "en": "Category"
  },
  "description": {
    "es": "Descripción del proyecto...",
    "en": "Project description..."
  },
  "image": "static/images/projects/project5.jpg",
  "technologies": ["Tech1", "Tech2", "Tech3"],
  "links": {
    "demo": "https://demo.com",
    "code": "https://github.com/user/repo"
  }
}
```

3. Guarda el archivo
4. Recarga la página - ¡El proyecto aparecerá automáticamente!

## ✏️ Editar un Proyecto

1. Encuentra el proyecto por su `id` en `projects.json`
2. Modifica los campos que desees
3. Guarda y recarga

## 🗑️ Eliminar un Proyecto

1. Encuentra el proyecto por su `id`
2. Elimina todo el objeto del array
3. Guarda y recarga

## 🎨 Personalizar Portada/Contraportada

### Portada del Libro

```json
"bookCover": {
  "title": "TU TÍTULO",
  "subtitle": "TU NOMBRE",
  "year": "2024"
}
```

### Contraportada

```json
"backCover": {
  "title": {
    "es": "Texto en español",
    "en": "Text in English"
  },
  "subtitle": {
    "es": "Subtítulo español",
    "en": "English subtitle"
  },
  "ctaText": {
    "es": "Botón ES",
    "en": "Button EN"
  }
}
```

## 🖼️ Imágenes de Proyectos

Coloca las imágenes en:
```
static/images/projects/
```

Formatos recomendados:
- **Formato**: JPG, PNG
- **Dimensiones**: 800x600px (4:3) o 1200x800px
- **Peso**: < 500KB

## 🌐 Idiomas

El sistema cambia automáticamente entre español e inglés según la selección del usuario. Asegúrate de proporcionar traducciones para ambos idiomas en todos los campos multilingües.

## 🔄 Actualización Programática

Si necesitas actualizar los proyectos desde JavaScript:

```javascript
// Refrescar el libro con nuevos datos
if (window.projectBookInstance) {
  await window.projectBookInstance.refresh();
}
```

## 🐛 Solución de Problemas

### Los proyectos no aparecen
- Verifica que `projects.json` tenga formato JSON válido
- Abre la consola del navegador (F12) para ver errores
- Verifica que las rutas de las imágenes sean correctas

### Las imágenes no cargan
- Verifica que las rutas sean relativas desde la raíz del proyecto
- Usa `onerror="this.src='static/images/placeholder.jpg'"` como fallback

### El idioma no cambia
- Verifica que todos los campos tengan traducciones en ambos idiomas
- Limpia el caché del navegador (Ctrl+Shift+R)

## 📱 Características Responsive

El libro es completamente responsive y se adapta a todos los dispositivos:

### Desktop (>1024px)
- Libro con perspectiva 3D completa
- Proyectos en diseño de 2 columnas
- Todas las tecnologías visibles

### Tablet (768px - 1024px)
- Libro más compacto
- Diseño optimizado para pantallas medianas
- Navegación táctil mejorada

### Móvil (< 768px)
- Layout de 1 columna
- Navegación por swipe/deslizamiento
- Hint visual de "Desliza" (se oculta automáticamente)
- Botones de navegación con área táctil aumentada
- Descripciones truncadas automáticamente
- Máximo 4 tecnologías mostradas + contador
- Enlaces deshabilitados visualmente si son temporales (#)

### Móvil Pequeño (< 480px)
- Tamaños de fuente reducidos
- Espaciado optimizado
- Imágenes más pequeñas pero proporcionales

### Extra Pequeño (< 375px)
- Layout ultra-compacto
- Optimizado para dispositivos pequeños

## 🎉 Ejemplo Completo

Ver `projects.json` para un ejemplo completo con 4 proyectos configurados.

## 💡 Tips

- Mantén las descripciones concisas (máx. 150 caracteres)
- Usa máximo 4-5 tecnologías por proyecto
- Actualiza el año en `bookCover` anualmente
- Los IDs no necesitan ser consecutivos, pero deben ser únicos
- Puedes tener tantos proyectos como quieras

---

**¿Preguntas?** Revisa la consola del navegador para mensajes de error o debug.
