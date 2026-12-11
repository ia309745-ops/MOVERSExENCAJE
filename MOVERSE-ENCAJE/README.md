# MOVERSE · Tejiendo una movilidad inclusiva y sostenible
Propuesta técnica interactiva de **Encaje Territorial Urbano** para el Proyecto MOVERSE (GIZ).
Sitio estático (HTML + CSS + JavaScript, sin dependencias ni build): 33 láminas.

## Cómo verla
- **Local:** abre `index.html` en el navegador (funciona también sin servidor).
- **Modos:** `Presentación` (una lámina a la vez) y `Recorrido` (scroll). Enlace directo: `?mode=scroll`; lámina concreta: `#/17`. En la lámina 30 (mapa de experiencia), `Enter` / `→` ilumina Estado de México, Puebla y Quintana Roo (segundo paso); `←` regresa al primer paso. También hay un botón en pantalla.
- **Teclas:** ← → / espacio avanzar · Inicio/Fin · **G** vista general · **M** cambiar modo · **F** pantalla completa · **Esc** cerrar.
- En láminas de mapas: botón **Lupa** (zoom sobre el mapa). Diseñada para pantallas horizontales.

## Publicar en GitHub Pages
1. Crea un repositorio nuevo en GitHub y sube **el contenido** de esta carpeta (`index.html`, `css/`, `js/`, `assets/`).
2. En el repositorio: *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`*.
3. En 1–2 minutos quedará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Estructura
- `js/slides1.js`, `slides2.js`, `slides3.js`: contenido y animación de cada lámina (texto editable ahí).
- `js/core.js`: motor (modos, hilo conductor, navegación por láminas y sub-pasos; sin transiciones entre láminas). `js/lib.js`: piezas que encajan, contadores, trazos, lupa.
- `css/styles.css`: estilos. `assets/`: imágenes WebP optimizadas y tipografía Montserrat autohospedada.
