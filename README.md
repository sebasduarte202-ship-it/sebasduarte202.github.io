# 🌹 Mi Cielo — Página romántica con Sartre

Animación de rosas y tulipanes creciendo + poema inspirado en Jean-Paul Sartre.

---

## Estructura del proyecto

```
mi-cielo/
├── index.html        ← Página principal
├── css/
│   └── style.css     ← Estilos y tipografía
├── js/
│   ├── stars.js      ← Estrellas animadas
│   ├── flowers.js    ← Rosas y tulipanes creciendo
│   └── poem.js       ← Revelación del poema
└── README.md
```

---

## Cómo subir a una página web

### Opción 1 — GitHub Pages (gratis, sin cuenta de pago)

1. Crea una cuenta en [github.com](https://github.com)
2. Crea un repositorio nuevo llamado `mi-cielo`
3. Sube todos los archivos (arrastra la carpeta o usa Git)
4. Ve a **Settings → Pages → Branch: main → Save**
5. Tu página estará en: `https://tu-usuario.github.io/mi-cielo`

### Opción 2 — Netlify (gratis, arrastra y suelta)

1. Entra a [netlify.com](https://netlify.com) y crea cuenta gratis
2. En el dashboard, arrastra la carpeta `mi-cielo` al área de drop
3. ¡Listo! Netlify te da una URL en segundos
4. Puedes cambiar el nombre del sitio en Site Settings

### Opción 3 — Vercel (gratis, muy rápido)

1. Entra a [vercel.com](https://vercel.com)
2. Conecta con GitHub o sube la carpeta directamente
3. Deploy automático

### Opción 4 — Abre localmente (sin internet)

Simplemente abre el archivo `index.html` con tu navegador.
> Nota: Las fuentes de Google Fonts necesitan internet para cargar.

---

## Tecnologías usadas

- HTML5 Canvas (animación de flores)
- CSS3 (transiciones, tipografía)
- JavaScript vanilla (sin dependencias)
- Google Fonts: Playfair Display + IM Fell English

## Personalización

- **Cambiar el nombre**: Edita `"Para mi cielo"` en `index.html`
- **Cambiar colores**: Edita las variables en `css/style.css` bajo `:root`
- **Cambiar el poema**: Edita las estrofas en `index.html`
- **Velocidad de animación**: Cambia `progress += 0.85` en `js/flowers.js`

---

Inspirado en Jean-Paul Sartre · *El ser y la nada* (1943)
