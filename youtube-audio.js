// YouTube Audio Integration para Mandala
class YouTubeAudioPlayer {
  constructor() {
    this.iframe = null;
    this.isPlaying = false;
    this.audioAnalyzer = null;
    this.audioContext = null;
    this.sourceNode = null;
    this.currentVideoId = null;
    this.volumeLevel = 0.7;
    this.updateInterval = null;
  }

  // Extraer ID del video de YouTube desde URL
  extractVideoId(url) {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
      /music\.youtube\.com\/watch\?v=([^&\n?#]+)/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  }

  // Cargar video de YouTube
  async loadVideo(url) {
    console.log('Loading YouTube video:', url);
    
    const videoId = this.extractVideoId(url);
    if (!videoId) {
      throw new Error('URL de YouTube inválida');
    }

    this.currentVideoId = videoId;
    
    // Crear o actualizar iframe
    if (!this.iframe) {
      this.createIframe();
    }
    
    // Cargar el video
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=0&controls=1&enablejsapi=1&origin=${window.location.origin}&rel=0&modestbranding=1`;
    this.iframe.src = embedUrl;
    
    // Esperar a que cargue
    await new Promise((resolve) => {
      this.iframe.onload = resolve;
    });
    
    return videoId;
  }

  // Crear iframe oculto para YouTube
  createIframe() {
    this.iframe = document.createElement('iframe');
    this.iframe.style.position = 'absolute';
    this.iframe.style.left = '-9999px';
    this.iframe.style.width = '560px';
    this.iframe.style.height = '315px';
    this.iframe.style.border = 'none';
    this.iframe.allow = 'autoplay; encrypted-media';
    
    document.body.appendChild(this.iframe);
  }

  // Alternativa: Usar elemento audio con stream de YouTube (limitado por CORS)
  async loadWithAudioElement(url) {
    console.log('Attempting audio-only YouTube load:', url);
    
    const videoId = this.extractVideoId(url);
    if (!videoId) {
      throw new Error('URL de YouTube inválida');
    }

    // Nota: Esta aproximación está limitada por políticas CORS de YouTube
    // Funcionará solo con algunos videos y en ciertos contextos
    try {
      const audio = document.getElementById('backgroundMusic');
      
      // Intentar con diferentes formatos de URL
      const possibleUrls = [
        `https://www.youtube.com/watch?v=${videoId}`,
        `https://youtu.be/${videoId}`
      ];
      
      // Esta es una implementación limitada - YouTube previene acceso directo al audio
      // En una implementación real, necesitarías un servidor proxy o API key
      console.warn('Direct YouTube audio access is limited by CORS policy');
      
      return videoId;
    } catch (error) {
      console.error('Audio element approach failed:', error);
      throw error;
    }
  }

  // Simulación de análisis de audio para integración visual
  simulateAudioAnalysis() {
    if (!this.isPlaying) return 0;
    
    // Generar datos simulados de análisis de audio
    const time = Date.now() * 0.001;
    const baseBeat = Math.sin(time * 2) * 0.5 + 0.5;
    const variation = Math.sin(time * 0.5) * 0.3;
    const noise = Math.random() * 0.2;
    
    return Math.max(0, Math.min(1, baseBeat + variation + noise)) * this.volumeLevel;
  }

  // Inicializar análisis de audio simulado
  startAudioAnalysis() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
    
    // Actualizar cada 50ms para efectos visuales suaves
    this.updateInterval = setInterval(() => {
      if (typeof window.setYouTubeAudioLevel === 'function') {
        const level = this.simulateAudioAnalysis();
        window.setYouTubeAudioLevel(level);
      }
    }, 50);
  }

  // Detener análisis
  stopAudioAnalysis() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
    
    if (typeof window.setYouTubeAudioLevel === 'function') {
      window.setYouTubeAudioLevel(0);
    }
  }

  // Reproducir
  play() {
    this.isPlaying = true;
    this.startAudioAnalysis();
    
    // Si hay iframe, intentar reproducir (limitado por políticas del navegador)
    if (this.iframe && this.iframe.contentWindow) {
      try {
        // YouTube iframe API commands (requiere que el iframe esté configurado correctamente)
        this.iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
      } catch (error) {
        console.log('Iframe play command may not work due to security restrictions');
      }
    }
    
    console.log('YouTube audio playback started (simulated)');
  }

  // Pausar
  pause() {
    this.isPlaying = false;
    this.stopAudioAnalysis();
    
    if (this.iframe && this.iframe.contentWindow) {
      try {
        this.iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
      } catch (error) {
        console.log('Iframe pause command may not work due to security restrictions');
      }
    }
    
    console.log('YouTube audio playback paused');
  }

  // Detener
  stop() {
    this.isPlaying = false;
    this.stopAudioAnalysis();
    
    if (this.iframe && this.iframe.contentWindow) {
      try {
        this.iframe.contentWindow.postMessage('{"event":"command","func":"stopVideo","args":""}', '*');
      } catch (error) {
        console.log('Iframe stop command may not work due to security restrictions');
      }
    }
    
    console.log('YouTube audio playback stopped');
  }

  // Cambiar volumen
  setVolume(volume) {
    this.volumeLevel = Math.max(0, Math.min(1, volume));
    
    if (this.iframe && this.iframe.contentWindow) {
      try {
        const youtubeVolume = Math.round(this.volumeLevel * 100);
        this.iframe.contentWindow.postMessage(`{"event":"command","func":"setVolume","args":"${youtubeVolume}"}`, '*');
      } catch (error) {
        console.log('Volume control may not work due to security restrictions');
      }
    }
    
    console.log(`YouTube volume set to: ${this.volumeLevel}`);
  }

  // Limpiar recursos
  destroy() {
    this.stop();
    
    if (this.iframe) {
      document.body.removeChild(this.iframe);
      this.iframe = null;
    }
    
    this.currentVideoId = null;
  }
}

// Instancia global
window.youTubePlayer = new YouTubeAudioPlayer();

// Función global para que el sketch de p5.js pueda acceder al nivel de audio
window.setYouTubeAudioLevel = function(level) {
  window.currentYouTubeAudioLevel = level;
};

// Inicializar nivel
window.currentYouTubeAudioLevel = 0;