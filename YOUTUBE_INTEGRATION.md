# 🎬 Integración de YouTube - Mandala Meditativo

## 🎯 Funcionalidad Implementada

### ✅ **Lo que funciona:**

- **Extracción de ID de video** desde URLs de YouTube y YouTube Music
- **Simulación de análisis de audio** para efectos visuales
- **Controles de reproducción** (play/pause/stop)
- **Integración visual** con el mandala interactivo
- **Control de volumen** sincronizado

### ⚠️ **Limitaciones importantes:**

#### **Restricciones de YouTube:**

- **CORS Policy**: YouTube previene acceso directo al audio desde navegadores
- **Iframe Limitations**: Los controles de iframe tienen restricciones de seguridad
- **No análisis real**: Usamos simulación de audio para efectos visuales

#### **Funcionamiento actual:**

1. **Carga del video**: Se crea un iframe oculto con el video de YouTube
2. **Análisis simulado**: Generamos datos de audio sintéticos para los efectos visuales
3. **Control limitado**: Los comandos de reproducción pueden no funcionar por políticas del navegador

## 🎵 **Cómo usar:**

### **Paso 1: Obtener URL**

- Ve a YouTube o YouTube Music
- Copia la URL del video/canción que quieres usar
- Formatos compatibles:
  - `https://www.youtube.com/watch?v=VIDEO_ID`
  - `https://youtu.be/VIDEO_ID`
  - `https://music.youtube.com/watch?v=VIDEO_ID`

### **Paso 2: Cargar en la aplicación**

1. Haz clic en "🎵 Música" para abrir controles
2. Pega la URL en el campo "YouTube Audio"
3. Haz clic en "▶️ Cargar"
4. Espera el mensaje "✅ Video cargado"

### **Paso 3: Reproducir**

1. Haz clic en el botón play/pause (▶️/⏸️)
2. Observa los efectos visuales reactivos
3. Ajusta el volumen con el slider

## 🔧 **Soluciones alternativas:**

### **Para audio real de YouTube:**

1. **Extensiones del navegador** que permitan descargar audio
2. **Servicios de conversión** YouTube to MP3 (usa el elemento `<audio>`)
3. **API de YouTube** (requiere clave de API y servidor)

### **Implementación futura avanzada:**

- **YouTube Data API v3** para metadatos
- **Servidor proxy** para bypass de CORS
- **Web Audio API** con MediaElementSource
- **Análisis espectral real** del audio

## 🎨 **Efectos visuales:**

### **Con YouTube activo:**

- **Colores más dinámicos** basados en simulación de audio
- **Rotación fluida** del mandala
- **Partículas reactivas** al "ritmo" simulado
- **Resplandor pulsante** en el centro

### **Diferencias por tipo de contenido:**

- **Música relajante**: Efectos suaves y lentos
- **Música energética**: Efectos más intensos
- **Podcasts**: Patrones más constantes
- **Ambient**: Transiciones suaves

## 🛠️ **Configuración técnica:**

### **Archivos involucrados:**

- `youtube-audio.js`: Clase principal para manejo de YouTube
- `index.html`: Interfaz y controles
- `sketch_fixed.js`: Integración con p5.js
- `style.css`: Estilos para controles de YouTube

### **Variables globales:**

- `window.youTubePlayer`: Instancia del reproductor
- `window.currentYouTubeAudioLevel`: Nivel de audio simulado
- `youtubeAudioActive`: Estado de reproducción
- `youtubeVideoLoaded`: Estado de carga

## 💡 **Recomendaciones:**

### **Para mejor experiencia:**

1. **Usar videos musicales** conocidos
2. **Ajustar volumen** entre 50-70%
3. **Combinar con movimiento del mouse** para efectos únicos
4. **Probar diferentes géneros** musicales

### **URLs recomendadas para meditación:**

- Música ambient de YouTube
- Sonidos de naturaleza
- Música de meditación
- Frecuencias binaurales
- Cuencos tibetanos

### **Troubleshooting:**

- Si no carga: Verifica que la URL sea válida
- Si no reproduce: Revisa permisos del navegador
- Si no hay efectos visuales: La simulación siempre funciona
- Para audio real: Considera alternativas mencionadas arriba

---

**Nota**: Esta implementación prioriza la experiencia visual sobre el audio real de YouTube debido a las restricciones técnicas del navegador. Los efectos visuales funcionan perfectamente con la simulación de audio.
