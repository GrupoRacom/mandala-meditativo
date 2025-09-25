# 🚀 Configuración de GitHub Pages para Mandala Meditativo

Esta guía te ayudará a configurar GitHub Pages para que tu Mandala Meditativo sea accesible públicamente.

## 📋 Pasos para Configurar GitHub Pages

### **1. Subir el Repositorio a GitHub**

```bash
# Inicializar git (si no está inicializado)
git init

# Agregar todos los archivos
git add .

# Hacer commit inicial
git commit -m "Inicial: Mandala Meditativo completo con audio y YouTube"

# Conectar con GitHub
git branch -M main
git remote add origin https://github.com/TU-USUARIO/mandala-meditativo.git
git push -u origin main
```

### **2. Habilitar GitHub Pages**

1. Ve a tu repositorio en GitHub
2. Clic en **Settings** (Configuración)
3. Scroll hacia abajo hasta **Pages**
4. En **Source** selecciona **Deploy from a branch**
5. Selecciona la rama **main**
6. Selecciona **/ (root)**
7. Clic en **Save**

### **3. Acceso Público**

Una vez configurado, tu mandala estará disponible en:

```
https://TU-USUARIO.github.io/mandala-meditativo/
```

_Nota: Puede tomar unos minutos en estar activo_

## ⚙️ Configuración Adicional

### **Custom Domain (Opcional)**

Si tienes un dominio propio:

1. Crea un archivo `CNAME` en la raíz:

```
tudominio.com
```

2. En GitHub Settings > Pages:
   - Agrega tu custom domain
   - Habilita **Enforce HTTPS**

### **Optimizaciones para GitHub Pages**

#### **Meta Tags para Compartir**

Agrega en el `<head>` de `index.html`:

```html
<!-- Open Graph para redes sociales -->
<meta property="og:title" content="Mandala Meditativo Interactivo" />
<meta
  property="og:description"
  content="Experiencia de meditación visual-sonora inmersiva"
/>
<meta
  property="og:image"
  content="https://tu-usuario.github.io/mandala-meditativo/preview.png"
/>
<meta
  property="og:url"
  content="https://tu-usuario.github.io/mandala-meditativo/"
/>

<!-- Twitter Cards -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Mandala Meditativo" />
<meta
  name="twitter:description"
  content="Arte generativo con música sintética"
/>
<meta
  name="twitter:image"
  content="https://tu-usuario.github.io/mandala-meditativo/preview.png"
/>
```

#### **Service Worker para Offline (Opcional)**

Crear `sw.js` en la raíz:

```javascript
const CACHE_NAME = "mandala-meditativo-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/sketch_fixed.js",
  "/meditation-music.js",
  "/youtube-audio.js",
  "https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.6.0/p5.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.6.0/addons/p5.sound.min.js",
];

// Instalar Service Worker
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

// Servir desde cache
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
```

Y registrarlo en `index.html`:

```javascript
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}
```

## 🔧 Troubleshooting

### **Problema: Página no carga**

- Verifica que `index.html` esté en la raíz
- Asegúrate de que la rama y carpeta estén correctas
- Revisa el build log en Actions

### **Problema: Audio no funciona en GitHub Pages**

- GitHub Pages usa HTTPS, asegúrate de que todos los recursos sean HTTPS
- Los navegadores requieren interacción del usuario para audio

### **Problema: YouTube no funciona**

- Las limitaciones de CORS afectan igual en GitHub Pages
- La funcionalidad de simulación debería funcionar normalmente

## 📊 Analytics (Opcional)

Para rastrear el uso de tu mandala:

### **Google Analytics 4**

```html
<!-- Google tag (gtag.js) -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "GA_MEASUREMENT_ID");
</script>
```

### **Simple Analytics (Privacy-friendly)**

```html
<script
  async
  defer
  src="https://scripts.simpleanalyticscdn.com/latest.js"
></script>
```

## 🚀 Mejoras de Rendimiento

### **Minificación de CSS**

Considera minificar `style.css` para producción:

```bash
# Con npm
npx cleancss -o style.min.css style.css
```

### **Lazy Loading**

Para recursos pesados (si los agregas en el futuro):

```html
<img src="imagen.jpg" loading="lazy" alt="descripción" />
```

### **Preload de Recursos Críticos**

En el `<head>`:

```html
<link
  rel="preload"
  href="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.6.0/p5.min.js"
  as="script"
/>
```

## 📈 SEO Básico

### **Sitemap.xml**

Crea `sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://tu-usuario.github.io/mandala-meditativo/</loc>
    <lastmod>2025-09-24</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

### **robots.txt**

```
User-agent: *
Allow: /
Sitemap: https://tu-usuario.github.io/mandala-meditativo/sitemap.xml
```

---

¡Tu Mandala Meditativo estará disponible globalmente! 🌍✨
