# 📋 INSTRUCCIONES PARA COMPLETAR TUS PROYECTOS

## 🎯 ¿Qué se ha configurado?

✅ Sistema de proyectos con filtros por categoría (DEVELOPMENT y UX)
✅ Libro interactivo que carga proyectos desde JSON
✅ Botones de filtro funcionales con animaciones
✅ Estructura de carpetas organizada
✅ Sistema responsivo para móviles

---

## 📂 PASO 1: Agregar tus imágenes

### Proyectos de DEVELOPMENT
Agrega tus imágenes en: `static/images/projects/DEVELOPMENT/`

Nombra tus archivos así:
- `project-dev-1.jpg` (o .png, .webp)
- `project-dev-2.jpg`
- `project-dev-3.jpg`
- `project-dev-4.jpg`

### Proyectos de UX/UI
Agrega tus imágenes en: `static/images/projects/UX/`

Nombra tus archivos así:
- `project-ux-1.jpg` (o .png, .webp)
- `project-ux-2.jpg`
- `project-ux-3.jpg`
- `project-ux-4.jpg`

**💡 Tip:** Las imágenes deben ser:
- Formato: JPG, PNG o WEBP
- Tamaño recomendado: 800x600px o similar (ratio 4:3)
- Peso: máximo 500KB por imagen

---

## ✏️ PASO 2: Editar la información de tus proyectos

Abre el archivo: `static/data/projects.json`

### Para cada proyecto, completa:

```json
{
  "id": 1,
  "type": "DEVELOPMENT",  // O "UX"
  "title": {
    "es": "Nombre de tu proyecto en español",
    "en": "Your project name in english"
  },
  "category": {
    "es": "Categoría en español",
    "en": "Category in english"
  },
  "description": {
    "es": "Descripción breve del proyecto en español (máximo 150 caracteres)",
    "en": "Short project description in english (max 150 chars)"
  },
  "image": "static/images/projects/DEVELOPMENT/project-dev-1.jpg",
  "technologies": ["Tech1", "Tech2", "Tech3", "Tech4"],
  "links": {
    "demo": "https://tu-demo.com",  // O "#" si no tienes
    "code": "https://github.com/usuario/proyecto"  // O "#" si no tienes
  }
}
```

### Categorías sugeridas por tipo:

**DEVELOPMENT:**
- Aplicación Web
- Aplicación Móvil
- API Backend
- E-commerce
- Dashboard
- Sistema de Gestión
- Blog/CMS

**UX:**
- Diseño UX/UI
- Diseño de Producto
- Diseño de Interfaz
- Branding & UX
- Investigación UX
- Prototipado
- Design System

### Tecnologías sugeridas:

**DEVELOPMENT:**
- Django, Flask, FastAPI (Python)
- React, Vue, Angular, Next.js (Frontend)
- React Native, Flutter (Mobile)
- PostgreSQL, MongoDB, MySQL (DB)
- Docker, AWS, Vercel (Deploy)

**UX:**
- Figma, Adobe XD, Sketch
- User Research, User Testing
- Prototyping, Wireframing
- Design System, Accessibility
- Branding, Visual Design
- Mobile First, Responsive

---

## 🔢 PASO 3: Agregar o quitar proyectos

### Para AGREGAR un proyecto:

1. Copia uno de los proyectos existentes en el JSON
2. Cambia el `id` (debe ser único, siguiente número)
3. Cambia el `type` ("DEVELOPMENT" o "UX")
4. Completa toda la información
5. Agrega la imagen correspondiente en la carpeta correcta

### Para QUITAR un proyecto:

1. Elimina el objeto completo del proyecto en el JSON
2. Elimina la imagen de la carpeta si no la necesitas

**⚠️ IMPORTANTE:** 
- No olvides la coma (`,`) entre proyectos
- El último proyecto NO lleva coma al final
- Verifica que las llaves `{}` y corchetes `[]` estén bien cerrados

---

## 🎨 PASO 4: Probar tu portafolio

1. Abre `home.html` en tu navegador
2. Verifica que se carguen todos los proyectos
3. Prueba los botones de filtro:
   - **Todos**: Muestra todos los proyectos
   - **Desarrollo**: Solo proyectos DEVELOPMENT
   - **UX/UI**: Solo proyectos UX
4. Navega con las flechas o desliza en móvil
5. Verifica que los enlaces funcionen

---

## 📱 Filtros disponibles

Los botones de filtro aparecen automáticamente bajo el título "Mis Proyectos":

- 🏠 **Todos** - Muestra todos los proyectos (DEVELOPMENT + UX)
- 💻 **Desarrollo** - Solo proyectos tipo "DEVELOPMENT"
- 🎨 **UX/UI** - Solo proyectos tipo "UX"

---

## 🐛 Solución de problemas

### Las imágenes no se cargan
- Verifica que el path en el JSON coincida con la ubicación real
- Asegúrate que las imágenes tengan los nombres correctos
- Revisa que las imágenes estén en la carpeta correcta

### Los proyectos no aparecen
- Abre la consola del navegador (F12)
- Revisa si hay errores en el JSON (comas, llaves, etc.)
- Verifica que el archivo `projects.json` esté guardado correctamente

### Los filtros no funcionan
- Asegúrate que cada proyecto tenga el campo `type` con valor "DEVELOPMENT" o "UX"
- Verifica que `project-book.js` esté cargado correctamente

---

## 📝 Ejemplo completo de proyecto

```json
{
  "id": 1,
  "type": "DEVELOPMENT",
  "title": {
    "es": "Plataforma E-commerce Tasty",
    "en": "Tasty E-commerce Platform"
  },
  "category": {
    "es": "Comercio Electrónico",
    "en": "E-commerce"
  },
  "description": {
    "es": "Tienda online completa con carrito de compras, pagos integrados y panel de administración",
    "en": "Complete online store with shopping cart, integrated payments and admin panel"
  },
  "image": "static/images/projects/DEVELOPMENT/project-dev-1.jpg",
  "technologies": ["Django", "React", "Stripe", "PostgreSQL", "Docker"],
  "links": {
    "demo": "https://tasty-demo.com",
    "code": "https://github.com/stiv89/tasty-ecommerce"
  }
}
```

---

## 🚀 ¿Todo listo?

Una vez que completes la información y agregues las imágenes:

1. ✅ Guarda todos los archivos
2. ✅ Refresca el navegador (F5)
3. ✅ Prueba los filtros
4. ✅ Navega por el libro
5. ✅ Comparte tu portafolio con el mundo 🌎

---

## 💬 Estructura actual del JSON

Tu archivo `projects.json` tiene preparados:
- **4 proyectos de DEVELOPMENT** (IDs 1-4)
- **4 proyectos de UX** (IDs 5-8)

Puedes agregar más o eliminar los que no necesites.

---

**¡Éxito! 🎉** Si tienes dudas, revisa los ejemplos en el JSON o consulta este archivo nuevamente.
