# 🌸 Mandala Meditativo Interactivo

Una experiencia de meditación visual-sonora inmersiva que combina arte generativo, música sintética y integración con YouTube para crear mandalas dinámicos y árboles fractales reactivos.

![Mandala Demo](https://img.shields.io/badge/Demo-Live-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Características

### 🎨 **Visualización Interactiva**

- **Mandala dinámico** con patrones fractales complejos
- **Árbol de la vida** generativo con ramificaciones recursivas
- **Sistema de partículas** animadas que simulan hojas/energía
- **Efectos de resplandor** y colores vibrantes reactivos
- **Modo HSB** para transiciones de color suaves

### 🎵 **Audio Integrado**

- **4 tipos de música sintética** de meditación:
  - 🧘 Meditación Profunda (tonos binaurales)
  - 🌿 Sonidos de la Naturaleza (ruido rosa + frecuencias de sanación)
  - 🔔 Cuencos Tibetanos (frecuencias de sanación tradicionales)
  - 🌌 Ambient Espacial (capas atmosféricas)
- **Integración con YouTube** y YouTube Music
- **Audio reactivo** desde micrófono
- **Control de volumen** inteligente

### 🎮 **Controles Intuitivos**

- **Mouse**: Controla efectos visuales del mandala
- **L/D**: Cambiar entre esquemas de colores cálidos/fríos
- **S**: Capturar y guardar imagen
- **A**: Activar/desactivar audio del micrófono
- **Botones**: Interfaz visual para todas las funciones

### 🧘‍♀️ **Experiencia Meditativa**

- **Frases de meditación** rotativas automáticas
- **Indicadores visuales** de música activa
- **Interfaz minimalista** para no distraer
- **Efectos hipnóticos** sincronizados con audio

## 🚀 Demo en Vivo

Puedes probar el mandala directamente desde tu navegador:

**[🌸 Abrir Mandala Meditativo](https://tu-usuario.github.io/mandala-meditativo/)**

## 🛠️ Instalación y Uso

### **Opción 1: Uso Directo (Recomendado)**

1. Descarga o clona el repositorio
2. Abre `index.html` en tu navegador moderno
3. ¡Disfruta de tu experiencia meditativa!

### **Opción 2: Servidor Local**

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/mandala-meditativo.git
cd mandala-meditativo

# Servidor con Python
python -m http.server 8000

# Servidor con Node.js
npx serve .

# Abrir en navegador
# http://localhost:8000
```

## 📱 Compatibilidad

### ✅ **Totalmente Compatible**

- Chrome 66+
- Firefox 60+
- Edge 79+
- Safari 14+

### ⚠️ **Funcionalidad Limitada**

- Safari versiones anteriores
- Navegadores móviles antiguos
- Internet Explorer (no soportado)

## 🎯 Cómo Usar

### **🎵 Música Sintética**

1. Haz clic en "🎵 Música"
2. Selecciona un tipo de meditación
3. Ajusta el volumen
4. Observa cómo los visuales reaccionan

### **🎬 YouTube Integration**

1. Ve a YouTube/YouTube Music
2. Copia la URL de tu canción favorita
3. Pégala en el campo "YouTube Audio"
4. Haz clic en "▶️ Cargar" y después en play

### **🎨 Controles Visuales**

- **Mueve el mouse** para controlar el mandala
- **Presiona L** para colores cálidos
- **Presiona D** para colores fríos
- **Presiona S** para capturar imagen

## 🏗️ Estructura del Proyecto

```
mandala-meditativo/
├── index.html              # Página principal
├── style.css               # Estilos y animaciones
├── sketch_fixed.js         # Lógica principal p5.js
├── meditation-music.js     # Generador de música sintética
├── youtube-audio.js        # Integración con YouTube
├── docs/
│   ├── AUDIO_TROUBLESHOOTING.md
│   ├── YOUTUBE_INTEGRATION.md
│   └── API_DOCUMENTATION.md
└── README.md
```

## 🔧 Tecnologías Utilizadas

- **[p5.js](https://p5js.org/)** - Framework de arte generativo
- **Web Audio API** - Síntesis de audio y análisis
- **HTML5 Canvas** - Renderizado de gráficos
- **CSS3** - Estilos modernos y animaciones
- **Vanilla JavaScript** - Lógica de la aplicación

## 🎨 Personalización

### **Colores del Mandala**

```javascript
// En sketch_fixed.js, línea ~35
mandalaBaseColors = [
  color(270, 60, 50, 80), // Púrpura
  color(200, 50, 40, 70), // Teal
  color(30, 70, 60, 90), // Dorado
  color(150, 60, 50, 75), // Verde
];
```

### **Frases de Meditación**

```javascript
// En sketch_fixed.js, línea ~12
meditationPhrases = [
  "Tu frase personalizada aquí",
  "Respira profundo",
  // ... más frases
];
```

### **Configuración de Audio**

```javascript
// En meditation-music.js
// Ajustar frecuencias de los osciladores
const freq1 = 220; // Cambiar frecuencia base
const volume = 0.15; // Ajustar volumen
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si quieres mejorar el mandala:

1. **Fork** el repositorio
2. **Crea** una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. **Commit** tus cambios (`git commit -m 'Agregar nueva característica'`)
4. **Push** a la rama (`git push origin feature/nueva-caracteristica`)
5. **Abre** un Pull Request

### **Ideas para Contribuir**

- 🎵 Nuevos tipos de música sintética
- 🎨 Patrones de mandala adicionales
- 🌐 Mejoras en integración con plataformas de audio
- 📱 Optimizaciones para móviles
- 🎯 Nuevos controles interactivos
- 🧘 Más frases de meditación en diferentes idiomas

## 🐛 Reportar Problemas

Si encuentras algún problema:

1. Verifica que sea reproducible
2. Revisa [Issues existentes](../../issues)
3. Crea un [Nuevo Issue](../../issues/new) con:
   - Descripción del problema
   - Pasos para reproducir
   - Navegador y versión
   - Screenshots si es relevante

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - mira el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Reconocimientos

- **[p5.js](https://p5js.org/)** por el increíble framework de arte generativo
- **Comunidad de meditación** por la inspiración
- **Desarrolladores web** que mantienen las APIs de audio abiertas
- **Matemáticas fractales** por la belleza natural

## 📞 Contacto

- **GitHub**: [@tu-usuario](https://github.com/tu-usuario)
- **Issues**: [Reportar problema](../../issues)
- **Email**: tu-email@ejemplo.com

---

### 🌟 **¡Disfruta tu experiencia meditativa!**

_Hecho con 💝 para la comunidad de meditación y arte digital_
