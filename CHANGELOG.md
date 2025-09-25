# Changelog - Mandala Meditativo

Todos los cambios notables de este proyecto serán documentados aquí.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
y este proyecto sigue [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-09-24

### 🎉 Primera Versión - Lanzamiento Inicial

#### ✨ Agregado

- **Mandala interactivo** con patrones fractales dinámicos
- **Árbol de la vida generativo** con ramificaciones recursivas
- **Sistema de partículas** animadas para efectos hipnóticos
- **4 tipos de música sintética** de meditación:
  - 🧘 Meditación Profunda (tonos binaurales)
  - 🌿 Sonidos de la Naturaleza (ruido rosa + frecuencias de sanación)
  - 🔔 Cuencos Tibetanos (frecuencias de sanación tradicionales)
  - 🌌 Ambient Espacial (capas atmosféricas)
- **Integración con YouTube** y YouTube Music
- **Audio reactivo** desde micrófono del usuario
- **Controles interactivos**:
  - Control con mouse para efectos del mandala
  - Teclas L/D para cambio de esquemas de color
  - Tecla S para captura de imágenes
  - Tecla A para activar/desactivar micrófono
- **Frases de meditación** rotativas automáticas
- **Interfaz moderna** con efectos glassmorphism
- **Control de volumen** para todos los tipos de audio
- **Indicadores visuales** de estado de música activa

#### 🛠️ Técnico

- Framework **p5.js** para renderizado de gráficos
- **Web Audio API** para síntesis de audio en tiempo real
- **HTML5 Canvas** para efectos visuales avanzados
- **CSS3** con animaciones y efectos modernos
- **Vanilla JavaScript** para máximo rendimiento
- **Responsive design** para múltiples dispositivos

#### 📚 Documentación

- README completo con instrucciones detalladas
- Guía de resolución de problemas de audio
- Documentación de integración con YouTube
- Guía de contribución para desarrolladores
- Templates de GitHub Issues
- Configuración de GitHub Pages

#### 🔧 Compatibilidad

- **Chrome** 66+
- **Firefox** 60+
- **Edge** 79+
- **Safari** 14+
- Soporte para dispositivos móviles modernos

#### 📦 Estructura del Proyecto

```
mandala-meditativo/
├── index.html              # Página principal
├── style.css               # Estilos y animaciones
├── sketch_fixed.js         # Lógica principal p5.js
├── meditation-music.js     # Generador de música sintética
├── youtube-audio.js        # Integración con YouTube
├── docs/                   # Documentación técnica
│   ├── AUDIO_TROUBLESHOOTING.md
│   ├── YOUTUBE_INTEGRATION.md
│   └── API_DOCUMENTATION.md
├── .github/                # Configuración de GitHub
│   └── ISSUE_TEMPLATE/     # Templates para issues
└── LICENSE                 # Licencia MIT
```

---

### 🚀 Próximas Versiones Planeadas

#### [1.1.0] - Mejoras de Experiencia

- [ ] Modo de pantalla completa
- [ ] Más patrones de mandala
- [ ] Configuración de colores personalizable
- [ ] Temporizador de meditación
- [ ] Sonidos de la naturaleza grabados

#### [1.2.0] - Funcionalidades Avanzadas

- [ ] Progressive Web App (PWA)
- [ ] Modo offline
- [ ] Guardado de configuraciones
- [ ] Integración con Spotify Web API
- [ ] Efectos 3D con WebGL

#### [2.0.0] - Expansión Major

- [ ] Múltiples temas visuales
- [ ] Sesiones guiadas de meditación
- [ ] Comunidad y compartición
- [ ] Análisis de patrones de uso
- [ ] Integración con dispositivos VR

---

**Formato de Versiones:**

- **Major** (X.0.0): Cambios grandes, posibles breaking changes
- **Minor** (x.Y.0): Nuevas características, compatible hacia atrás
- **Patch** (x.y.Z): Bug fixes y mejoras menores

**Tipos de Cambios:**

- `✨ Agregado` para nuevas características
- `🔄 Cambiado` para cambios en funcionalidad existente
- `❌ Removido` para características removidas
- `🐛 Corregido` para bug fixes
- `🔒 Seguridad` para vulnerabilidades
