# 🔧 Solución de Problemas de Audio - Mandala Meditativo

## 🎯 Pasos para activar el audio:

### 1. **Verificar permisos del navegador**

- Asegúrate de que el navegador permita la reproducción de audio
- En Chrome/Edge: Busca el ícono de sonido 🔊 en la barra de direcciones
- Haz clic y permite el audio para este sitio

### 2. **Activar contexto de audio**

- Los navegadores modernos requieren interacción del usuario antes de reproducir audio
- **Haz clic en cualquier parte de la página** para activar el contexto de audio
- Usa el botón "🔊 Test Audio" para verificar que funciona

### 3. **Probar el sistema paso a paso**

1. **Recargar la página** (F5 o Ctrl+R)
2. **Hacer clic** en el botón "🔊 Test Audio"
3. **Escuchar** el tono de prueba de 1 segundo
4. Si no escuchas nada, continúa con los pasos siguientes

### 4. **Verificar configuración del navegador**

- **Chrome/Edge**: chrome://settings/content/sound
- **Firefox**: about:preferences#privacy → Permisos → Reproducción automática
- Asegúrate de que la reproducción de audio esté permitida

### 5. **Verificar volumen del sistema**

- Volume del sistema no esté en silencio
- Volumen del navegador no esté silenciado
- El slider de volumen en la aplicación esté al 70% o más

### 6. **Verificar en la consola del navegador**

- Presiona **F12** para abrir las herramientas de desarrollo
- Ve a la pestaña **Console**
- Busca errores relacionados con audio o Web Audio API

## 🔍 Mensajes de estado comunes:

- **"Estado: Listo"** → Sistema preparado
- **"Estado: Iniciando..."** → Cargando música
- **"Estado: Reproduciendo"** → Música activa
- **"Estado: Test OK"** → Audio funciona correctamente
- **"Estado: Error"** → Problema detectado

## 🌐 Compatibilidad de navegadores:

### ✅ **Totalmente compatible:**

- Chrome 66+
- Firefox 60+
- Edge 79+
- Safari 14+

### ⚠️ **Limitado:**

- Safari versiones anteriores
- Navegadores móviles antiguos

## 🔧 Soluciones alternativas:

### Si el audio sintético no funciona:

1. Usa auriculares para mejor detección
2. Prueba en modo incógnito/privado
3. Prueba un navegador diferente
4. Verifica que no haya extensiones bloqueando audio

### Para dispositivos móviles:

1. Toca la pantalla antes de reproducir música
2. Asegúrate de que el modo silencioso esté desactivado
3. Verifica el volumen de medios (no solo el de llamadas)

## 📞 Debugging avanzado:

### En la consola del navegador, ejecuta:

```javascript
// Verificar soporte de Web Audio API
console.log(
  "AudioContext support:",
  !!(window.AudioContext || window.webkitAudioContext)
);

// Probar contexto básico
const ctx = new (window.AudioContext || window.webkitAudioContext)();
console.log("Audio context state:", ctx.state);

// Si está suspendido, intentar reanudar
if (ctx.state === "suspended") {
  ctx.resume().then(() => console.log("Context resumed"));
}
```

## 💡 Tips adicionales:

- **Mejor experiencia**: Usa auriculares de buena calidad
- **Volumen recomendado**: Entre 50-70% para meditación
- **Ambiente**: Lugar silencioso para mejor efecto
- **Duración**: Los tonos están diseñados para sesiones largas
