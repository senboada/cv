# 🚀 Steven Boada - Portafolio Personal

Sitio web personal moderno y animado que presenta mi experiencia como Ingeniero de Sistemas especializado en Analítica de Datos y Desarrollo de Software.

## ✨ Características

- **Diseño Moderno**: Interfaz limpia y profesional con animaciones suaves
- **Totalmente Responsivo**: Optimizado para todos los dispositivos y tamaños de pantalla
- **Animaciones Interactivas**: Efectos de scroll, hover y transiciones fluidas
- **Performance Optimizada**: Carga rápida y experiencia de usuario excepcional
- **SEO Friendly**: Estructura semántica HTML5
- **Accesibilidad**: Diseñado siguiendo estándares web

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Animaciones modernas, Grid, Flexbox, Parallax
- **JavaScript ES6+**: Interactividad avanzada sin frameworks
- **Lenis v1.0.19**: Smooth scrolling de Studio Freight
- **Font Awesome 6.0**: Iconografía completa (20+ tecnologías)
- **Google Fonts**: Tipografía Inter

## 🎨 Características Visuales

### Animaciones Incluidas
- ✅ **Lenis Smooth Scrolling**: Scroll ultra suave y fluido
- ✅ Efecto de escritura automática en el título principal
- ✅ **Fondo animado con logos de tecnologías**: 20+ iconos flotantes con movimiento
- ✅ **Animaciones parallax avanzadas**: Elementos que se mueven con el scroll
- ✅ Animaciones de scroll con Intersection Observer
- ✅ Contadores animados para estadísticas
- ✅ **Efectos de cursor trail**: Rastro visual del mouse (desktop)
- ✅ Transiciones suaves entre secciones
- ✅ Efectos hover interactivos en tarjetas y botones
- ✅ Navegación móvil con animaciones
- ✅ Timeline animada para experiencia profesional
- ✅ **Optimizaciones de rendimiento**: Animaciones adaptativas según dispositivo

### Secciones
1. **Hero**: Presentación principal con animaciones de tecnologías
2. **Acerca**: Información personal con estadísticas animadas
3. **Habilidades**: Tecnologías organizadas por categorías
4. **Experiencia**: Timeline profesional interactiva
5. **Proyectos**: Tarjetas destacadas de proyectos principales
6. **Contacto**: Información de contacto y llamada a la acción

## 📱 Responsivo

El sitio está optimizado para:
- 🖥️ Desktop (1200px+)
- 💻 Laptop (768px - 1199px)
- 📱 Tablet (480px - 767px)
- 📱 Mobile (< 480px)

## 🚀 Despliegue en Hosting Gratuito

### Opción 1: Netlify (Recomendado)

1. **Crear cuenta en Netlify**: [https://netlify.com](https://netlify.com)
2. **Subir archivos**:
   ```bash
   # Opción A: Arrastrar y soltar
   - Comprimir los archivos en .zip
   - Arrastrar el .zip a netlify.com/drop
   
   # Opción B: Desde Git
   - Subir código a GitHub
   - Conectar repositorio en Netlify
   ```

3. **Configuración**:
   - Build command: (dejar vacío)
   - Publish directory: `/` (raíz)

4. **URL personalizada**:
   - Settings > Domain management
   - Cambiar subdomain: `steven-boada.netlify.app`

### Opción 2: Vercel

1. **Crear cuenta**: [https://vercel.com](https://vercel.com)
2. **Importar proyecto**:
   ```bash
   # Instalar CLI (opcional)
   npm i -g vercel
   vercel
   ```
3. **Deploy**: Automático desde GitHub o drag & drop

### Opción 3: GitHub Pages

1. **Crear repositorio**: `tu-usuario.github.io`
2. **Subir archivos** al repositorio
3. **Configurar**: Settings > Pages > Source: Deploy from branch
4. **URL**: `https://tu-usuario.github.io`

### Opción 4: Firebase Hosting

1. **Crear proyecto**: [https://console.firebase.google.com](https://console.firebase.google.com)
2. **Instalar CLI**:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init hosting
   firebase deploy
   ```

## 📁 Estructura del Proyecto

```
/
├── index.html          # Página principal
├── styles.css          # Estilos y animaciones
├── script.js           # Funcionalidad JavaScript
└── README.md          # Documentación
```

## 🔧 Personalización

### Cambiar Colores
Edita las variables CSS en `styles.css`:
```css
:root {
    --primary: #00a7a7;        /* Color principal */
    --secondary: #003366;      /* Color secundario */
    --accent: #ff6b35;         /* Color de acento */
    /* ... más variables */
}
```

### Modificar Contenido
1. **Información personal**: Edita las secciones en `index.html`
2. **Experiencia**: Actualiza la timeline en la sección `#experience`
3. **Proyectos**: Modifica las tarjetas en `#projects`
4. **Contacto**: Actualiza enlaces y información personal

### Agregar Nuevas Animaciones
```javascript
// En script.js
const observer = new IntersectionObserver(callback, options);
observer.observe(elemento);
```

## 🎯 Optimización SEO

Para mejorar el SEO:

1. **Meta tags** (agregar en `<head>`):
```html
<meta name="description" content="Steven Boada - Senior Software Development Engineer especializado en Analítica de Datos">
<meta name="keywords" content="desarrollador, software, analítica de datos, ingeniería">
<meta property="og:title" content="Steven Boada - Software Engineer">
<meta property="og:description" content="Portafolio profesional">
<meta property="og:image" content="URL_DE_IMAGEN_PREVIEW">
```

2. **Schema.org markup** para datos estructurados
3. **Sitemap.xml** y **robots.txt**

## 🚀 Mejoras Futuras

Ideas para expandir el sitio:
- [ ] Blog personal con artículos técnicos
- [ ] Sistema de comentarios
- [ ] Modo oscuro/claro
- [ ] Múltiples idiomas (ES/EN)
- [ ] Formulario de contacto funcional
- [ ] Integración con CMS
- [ ] PWA (Progressive Web App)
- [ ] Análitics y métricas

## 📞 Contacto

**Steven Boada Muñoz**
- 📧 Email: [nboadam@ucentral.edu.co](mailto:nboadam@ucentral.edu.co)
- 💼 LinkedIn: [steven-boada-muñoz](https://www.linkedin.com/in/steven-boada-muñoz-0332461a1)
- 📱 Teléfono: +57 318 645 1791
- 📍 Bogotá, Colombia

---

**¿Te gusta el proyecto?** ⭐ ¡Dale una estrella en GitHub!

**¿Necesitas un sitio similar?** 💻 ¡Contáctame para colaborar!