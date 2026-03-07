# Partials — Header y footer unificados

Estos HTML se inyectan en cualquier página que tenga `<div id="header-partial"></div>` y `<div id="footer-partial"></div>` y cargue `static/js/load-partials.js`.

- **header.html**: navegación (logo, enlaces, selector de idioma) — mismo estilo que index (Grunge White).
- **footer.html**: copyright y enlaces sociales.

Para que el estilo sea el mismo en todas las páginas:

1. En el `<head>` enlaza las mismas fuentes (Syne, Syne Mono, Instrument Serif) y `static/css/nav-footer.css`.
2. En el `<body>` pon los placeholders y el script:
   ```html
   <div id="header-partial"></div>
   <!-- contenido de la página -->
   <div id="footer-partial"></div>
   <script src="static/js/load-partials.js"></script>
   ```
3. En páginas que no son `index.html`, el script reescribe los enlaces del nav a `index.html#sección` y marca como activo el ítem que corresponda (ej. en `projects.html` queda activo "Mis Proyectos").

Si añades una nueva página (ej. `blog.html`), en `load-partials.js` puedes extender `applyNavForSubpage()` para detectar la página actual y marcar el enlace activo según `data-section`.
