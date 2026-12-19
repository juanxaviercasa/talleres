# Talleres · Sistema Zénit (`talleres.sistemazenit.com`)

Repositorio **100 % estático e independiente** para las páginas de venta de los talleres de **Sistema Zénit**. El código fuente privado de los motores vive en otro repositorio (`math-video-generator`) y no se expone aquí.

## Estructura de rutas

- **`/`** (`index.html`) → Catálogo / Bio-link principal: `https://talleres.sistemazenit.com/`
- **`/video-generator/`** (`video-generator/index.html`) → Taller de Videos de Matemáticas y Ciencias (6 motores + demos MP4): `https://talleres.sistemazenit.com/video-generator`

## Cómo agregar un nuevo taller en el futuro
1. Crea una nueva carpeta con la ruta corta (ej. `prompts-docentes/`).
2. Coloca su `index.html`, `styles.css` y `assets/`.
3. Activa la tarjeta correspondiente en `index.html` apuntando a `./prompts-docentes/`.

## Despliegue en `talleres.sistemazenit.com`

### Cloudflare Pages (recomendado, gratis)
1. Conecta el repositorio `juanxaviercasa/talleres`.
2. **Build command:** *(vacío)* · **Output directory:** `.` (raíz).
3. En **Custom Domains**, añade `talleres.sistemazenit.com`.

### Vercel
1. Importa `juanxaviercasa/talleres` como sitio estático (*Other*).
2. En **Settings → Domains**, añade `talleres.sistemazenit.com`.

## Qué personalizar antes de lanzar `/video-generator`
En `video-generator/index.html`:
- Cambia `<span id="offer-price">97</span>` por el precio final.
- Cambia `https://wa.me/51999999999?...` por tu número real de WhatsApp o checkout (Hotmart / Stripe / Mercado Pago).
