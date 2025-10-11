# 🚀 Quick Start - Sistema de Proyectos Dinámico

## ✅ Archivos Creados

```
static/
├── data/
│   ├── projects.json               # ← Edita este archivo para tus proyectos
│   ├── projects-extended.json      # Ejemplo con 8 proyectos
│   ├── test-projects.html          # Página de prueba
│   ├── validate-projects.js        # Validador (Node.js)
│   └── README.md                   # Documentación completa
└── js/
    └── project-book.js             # Ya incluido en home.html
```

## 🎯 Uso Básico

### 1. Editar Proyectos

Abre: `static/data/projects.json`

```json
{
  "projects": [
    {
      "id": 1,
      "title": { "es": "Mi Proyecto", "en": "My Project" },
      "category": { "es": "Web", "en": "Web" },
      "description": { "es": "Descripción...", "en": "Description..." },
      "image": "static/images/projects/mi-proyecto.jpg",
      "technologies": ["Tech1", "Tech2"],
      "links": { "demo": "url", "code": "url" }
    }
  ]
}
```

### 2. Agregar un Proyecto

Copia este template y pégalo en el array `projects`:

```json
{
  "id": NUEVO_ID_UNICO,
  "title": {
    "es": "Título del Proyecto",
    "en": "Project Title"
  },
  "category": {
    "es": "Categoría",
    "en": "Category"
  },
  "description": {
    "es": "Describe tu proyecto en español (máx. 150 caracteres)",
    "en": "Describe your project in English (max. 150 characters)"
  },
  "image": "static/images/projects/tu-imagen.jpg",
  "technologies": ["Tech1", "Tech2", "Tech3", "Tech4"],
  "links": {
    "demo": "https://tu-demo.com",
    "code": "https://github.com/tu-usuario/tu-repo"
  }
}
```

### 3. Probar los Cambios

Opción A - En tu sitio:
```bash
# Abre home.html en tu navegador
# Los cambios aparecerán automáticamente
```

Opción B - Página de prueba:
```bash
# Abre en el navegador:
static/data/test-projects.html
```

## 🔍 Validar JSON (Opcional)

Si tienes Node.js instalado:

```bash
cd static/data
node validate-projects.js
```

O valida online: https://jsonlint.com/

## 📸 Agregar Imágenes

1. Guarda tu imagen en: `static/images/projects/`
2. Formatos: JPG, PNG, WebP
3. Tamaño recomendado: 800x600px o 1200x800px
4. Referencia en JSON: `"image": "static/images/projects/nombre.jpg"`

## 🌐 Idiomas

Todos los campos con `{es, en}` deben tener ambas traducciones:
- ✅ `"title": { "es": "Hola", "en": "Hello" }`
- ❌ `"title": "Hola"` (incorrecto)

## 💡 Tips Rápidos

- **IDs únicos**: No repitas IDs entre proyectos
- **Descripciones cortas**: Máximo 150 caracteres
- **Tecnologías**: 3-5 es ideal, máximo 6
- **Links temporales**: Usa `"#"` si no tienes URL aún
- **Orden**: Los proyectos aparecen en el orden del JSON

## 🐛 Errores Comunes

### Proyectos no aparecen
- ✅ Verifica que el JSON sea válido (usa jsonlint.com)
- ✅ Abre la consola del navegador (F12)
- ✅ Recarga con Ctrl+Shift+R (limpia caché)

### Imagen no carga
- ✅ Verifica la ruta: `static/images/projects/nombre.jpg`
- ✅ Revisa que el archivo exista
- ✅ Usa minúsculas en los nombres de archivo

### Idioma no cambia
- ✅ Asegúrate de tener `{es, en}` en todos los campos
- ✅ Limpia el caché del navegador

## 📚 Más Información

Lee el README completo: `static/data/README.md`

## 🎉 ¡Listo!

Edita `projects.json` → Guarda → Recarga página → ✨ Magia

---

**¿Dudas?** Revisa la consola del navegador (F12) o el README completo.
