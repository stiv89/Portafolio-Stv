# 🚀 GUÍA RÁPIDA - 5 MINUTOS

## ✅ Checklist Rápido

- [ ] 1️⃣ Agrega tus imágenes a las carpetas
- [ ] 2️⃣ Edita `projects.json` con tu info
- [ ] 3️⃣ Prueba en el navegador
- [ ] 4️⃣ Ajusta si es necesario

---

## 📁 1. AGREGAR IMÁGENES (2 min)

### Carpeta DEVELOPMENT
```
static/images/projects/DEVELOPMENT/
├── project-dev-1.jpg  ← Tu imagen aquí
├── project-dev-2.jpg
├── project-dev-3.jpg
└── project-dev-4.jpg
```

### Carpeta UX
```
static/images/projects/UX/
├── project-ux-1.jpg  ← Tu imagen aquí
├── project-ux-2.jpg
├── project-ux-3.jpg
└── project-ux-4.jpg
```

**💡 Tip:** Usa imágenes 800x600px, máximo 500KB

---

## ✏️ 2. EDITAR INFO (2 min)

Abre: `static/data/projects.json`

Busca esto:
```json
"title": {
  "es": "Proyecto Dev 1",  ← Cambia aquí
  "en": "Dev Project 1"
}
```

Reemplaza con tu info:
```json
"title": {
  "es": "Mi App Increíble",
  "en": "My Amazing App"
}
```

Haz lo mismo con:
- `description` (descripción del proyecto)
- `technologies` (Django, React, etc.)
- `links` (demo y código)

---

## 🎨 3. PROBAR (1 min)

1. Abre `home.html` en tu navegador
2. Ve a la sección "Mis Proyectos"
3. Prueba los 3 botones:
   - **Todos** 🏠
   - **Desarrollo** 💻
   - **UX/UI** 🎨

---

## 🎯 Ejemplo Rápido

**ANTES:**
```json
{
  "id": 1,
  "type": "DEVELOPMENT",
  "title": {
    "es": "Proyecto Dev 1",
    "en": "Dev Project 1"
  }
}
```

**DESPUÉS:**
```json
{
  "id": 1,
  "type": "DEVELOPMENT",
  "title": {
    "es": "E-commerce Tasty",
    "en": "Tasty E-commerce"
  }
}
```

---

## 🆘 Ayuda Rápida

### ❌ No se ve mi proyecto
- Revisa que el JSON no tenga errores de sintaxis
- Verifica que guardaste el archivo
- Refresca el navegador (F5)

### 🖼️ No se ve la imagen
- Verifica el nombre del archivo
- Asegúrate que la ruta en el JSON coincida
- Revisa que la imagen esté en la carpeta correcta

### 🔍 Validar
Ejecuta en terminal:
```bash
cd static/data
node validate-projects.js
```

---

## 📚 Más Ayuda

Lee el archivo completo: `INSTRUCCIONES-PROYECTOS.md`

---

**¡Listo en 5 minutos! 🎉**
