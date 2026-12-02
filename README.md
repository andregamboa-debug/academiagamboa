# Portafolio Personal — Andre Airton Gamboa Vilcatoma

Landing page personal hecha con **HTML5, CSS3 y JavaScript puro**, adaptada a computadoras, tablets y celulares. El formulario de contactos guarda los mensajes en **MySQL** usando **PHP**.

🌐 **Web publicada:** _(pega aquí tu link de InfinityFree)_

## Secciones
1. **Inicio**: presentación con efecto de escritura y redes sociales
2. **Nosotros**: sobre mí, barras de habilidades animadas y contadores
3. **Galería**: proyectos con filtros y visor de imágenes (flechas, Esc y clic afuera para cerrar)
4. **Testimonios**: opiniones de compañeros y docentes en un slider automático
5. **Contactos**: formulario con validación en JavaScript y guardado en MySQL con PHP

## Tecnologías
HTML5 · CSS3 (Flexbox, Grid, variables, animaciones y media queries) · JavaScript (DOM, IntersectionObserver, fetch) · PHP · MySQL · Font Awesome · Google Fonts

## Estructura
```
index.html          → página principal (5 secciones)
css/style.css       → estilos y media queries
js/script.js        → menú, animaciones, galería, slider y formulario
enviar.php          → recibe el formulario y lo guarda en MySQL
config.example.php  → plantilla de los datos de conexión (copiar como config.php)
portafolio.sql      → crea la tabla "mensajes"
img/proyectos/      → capturas de mis proyectos
```

## Cómo ejecutarlo
1. Copia la carpeta en `C:\xampp\htdocs` y enciende **Apache** y **MySQL** en XAMPP.
2. En `http://localhost/phpmyadmin` crea la base de datos `portafolio` e importa `portafolio.sql`.
3. Copia `config.example.php` como `config.php` (en XAMPP ya funciona con los datos por defecto).
4. Abre `http://localhost/<nombre-de-la-carpeta>/`.

> `config.php` no se sube a GitHub porque contiene la contraseña de la base de datos.

---
© 2026 Andre Airton Gamboa Vilcatoma — TECSUP, Diseño y Desarrollo de Software
